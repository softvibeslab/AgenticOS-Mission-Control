import { museLinks } from "@/lib/muse-link";
import { memberContext } from "@/lib/member-context";
import { memberWorkflows } from "@/lib/member-workflows";
import { fields } from "@/lib/context-schema";

/**
 * MCP server (streamable HTTP, stateless JSON responses) for member assistants (Muse).
 * Auth: per-member bearer token issued in /conecta-muse. The Hermes gateway master
 * token lives only in server env (HERMES_MCP_URL / HERMES_MCP_TOKEN) and is never exposed.
 */
export const dynamic = "force-dynamic";

const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];

const TOOLS = [
  {
    name: "mi_contexto",
    description: "Devuelve el contexto confirmado del miembro de AgenticOS vinculado: quién es, su proyecto, metas, fricciones, herramientas y preferencias. Úsalo para personalizar cualquier ayuda.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "mis_workflows",
    description: "Lista los workflows (flujos de automatización) que el miembro tiene guardados en su Playground de AgenticOS, con nombre y descripción.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
  },
  {
    name: "enviar_a_hermes",
    description: "Envía una tarea u objetivo al agente Hermes de AgenticOS en nombre del miembro vinculado. Devuelve el identificador de la tarea encolada.",
    inputSchema: {
      type: "object",
      properties: { objetivo: { type: "string", description: "La tarea u objetivo a ejecutar, en lenguaje natural.", maxLength: 20000 } },
      required: ["objetivo"],
      additionalProperties: false,
    },
  },
];

type RpcRequest = { jsonrpc?: string; id?: number | string | null; method?: string; params?: Record<string, unknown> };

function rpcResult(id: number | string | null, result: unknown) {
  return Response.json({ jsonrpc: "2.0", id, result }, { headers: { "Cache-Control": "no-store" } });
}
function rpcError(id: number | string | null, code: number, message: string, status = 200) {
  return Response.json({ jsonrpc: "2.0", id, error: { code, message } }, { status, headers: { "Cache-Control": "no-store" } });
}
function unauthorized() {
  return Response.json(
    { jsonrpc: "2.0", id: null, error: { code: -32001, message: "Token inválido o revocado. Genera un nuevo vínculo en AgenticOS → Conecta tu Muse." } },
    { status: 401, headers: { "WWW-Authenticate": 'Bearer realm="AgenticOS MCP"', "Cache-Control": "no-store" } },
  );
}

function toolText(text: string) {
  return { content: [{ type: "text", text }], isError: false };
}
function toolError(text: string) {
  return { content: [{ type: "text", text }], isError: true };
}

function runMiContexto(userId: string) {
  const state = memberContext.read(userId);
  if (!state.confirmed) {
    return toolText("El miembro aún no confirma su contexto en AgenticOS. Pídele que complete su entrevista en la app (sección Onboarding) y vuelve a intentar.");
  }
  const lines = fields
    .map((f) => ({ label: f.label, value: state.confirmed![f.key]?.trim() }))
    .filter((e) => e.value)
    .map((e) => `- ${e.label}: ${e.value}`);
  return toolText(`Contexto confirmado del miembro (versión ${state.confirmedVersion}, ${state.confirmedAt ?? "s/f"}):\n${lines.join("\n")}`);
}

function runMisWorkflows(userId: string) {
  const list = memberWorkflows.list(userId);
  if (list.length === 0) return toolText("El miembro todavía no guarda workflows en su Playground de AgenticOS.");
  const lines = list.map((w) => `- ${w.nombre} (${w.nodes.length} pasos, actualizado ${w.updated_at})${w.descripcion ? `: ${w.descripcion}` : ""}`);
  return toolText(`Workflows del miembro (${list.length}):\n${lines.join("\n")}`);
}

async function runEnviarAHermes(userId: string, args: Record<string, unknown>) {
  const objetivo = typeof args.objetivo === "string" ? args.objetivo.trim() : "";
  if (!objetivo) return toolError("Falta el objetivo. Indica en 'objetivo' la tarea que Hermes debe ejecutar.");
  if (objetivo.length > 20000) return toolError("El objetivo supera los 20000 caracteres permitidos.");
  const url = process.env.HERMES_MCP_URL;
  const token = process.env.HERMES_MCP_TOKEN;
  if (!url || !token) return toolError("El puente con Hermes no está configurado en este servidor todavía. Avisa al operador de AgenticOS.");
  const body = {
    jsonrpc: "2.0",
    id: 1,
    method: "tools/call",
    params: {
      name: "enviar_tarea",
      arguments: {
        objetivo: `[Miembro AgenticOS ${userId} vía Muse] ${objetivo}`,
        request_id: crypto.randomUUID(),
      },
    },
  };
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream", Authorization: `Bearer ${token}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return toolError(`Hermes respondió ${res.status}. Intenta de nuevo en unos minutos.`);
    const contentType = res.headers.get("content-type") ?? "";
    let payload: { result?: { content?: { type: string; text?: string }[]; isError?: boolean }; error?: { message?: string } };
    if (contentType.includes("text/event-stream")) {
      const raw = await res.text();
      const dataLine = raw.split("\n").reverse().find((l) => l.startsWith("data:"));
      if (!dataLine) return toolError("Hermes no devolvió una respuesta legible.");
      payload = JSON.parse(dataLine.slice(5));
    } else {
      payload = await res.json();
    }
    if (payload.error) return toolError(`Hermes rechazó la tarea: ${payload.error.message ?? "error desconocido"}.`);
    const text = payload.result?.content?.filter((c) => c.type === "text").map((c) => c.text).join("\n") ?? "Tarea enviada.";
    if (payload.result?.isError) return toolError(text);
    return toolText(`Tarea enviada a Hermes.\n${text}`);
  } catch {
    return toolError("No pudimos contactar a Hermes (tiempo de espera o red). Intenta de nuevo.");
  }
}

export async function POST(request: Request) {
  const authHeader = request.headers.get("authorization") ?? "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const userId = token ? museLinks.verifyToken(token) : null;
  if (!userId) return unauthorized();

  let rpc: RpcRequest;
  try {
    const raw = await request.text();
    if (raw.length > 65536) return rpcError(null, -32600, "Solicitud demasiado grande.", 413);
    rpc = JSON.parse(raw);
  } catch {
    return rpcError(null, -32700, "JSON inválido.", 400);
  }
  if (Array.isArray(rpc) || typeof rpc !== "object" || rpc === null || typeof rpc.method !== "string") {
    return rpcError(null, -32600, "Solicitud JSON-RPC no válida (no se admiten lotes).", 400);
  }
  const id = rpc.id ?? null;

  // Notifications get an empty 202 per streamable HTTP spec.
  if (rpc.method.startsWith("notifications/")) return new Response(null, { status: 202 });

  switch (rpc.method) {
    case "initialize": {
      const requested = typeof rpc.params?.protocolVersion === "string" ? rpc.params.protocolVersion : "";
      const protocolVersion = PROTOCOL_VERSIONS.includes(requested) ? requested : PROTOCOL_VERSIONS[0];
      return rpcResult(id, {
        protocolVersion,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "agenticos", title: "AgenticOS", version: "1.0.0" },
        instructions: "Conector personal de AgenticOS: lee el contexto y los workflows del miembro vinculado y envía tareas a Hermes en su nombre.",
      });
    }
    case "ping":
      return rpcResult(id, {});
    case "tools/list":
      return rpcResult(id, { tools: TOOLS });
    case "tools/call": {
      const name = typeof rpc.params?.name === "string" ? rpc.params.name : "";
      const args = (rpc.params?.arguments ?? {}) as Record<string, unknown>;
      if (!TOOLS.some((t) => t.name === name)) return rpcError(id, -32602, `Herramienta desconocida: ${name || "(sin nombre)"}.`);
      museLinks.recordCall(userId, name);
      if (name === "mi_contexto") return rpcResult(id, runMiContexto(userId));
      if (name === "mis_workflows") return rpcResult(id, runMisWorkflows(userId));
      return rpcResult(id, await runEnviarAHermes(userId, args));
    }
    default:
      return rpcError(id, -32601, `Método no soportado: ${rpc.method}.`);
  }
}

// Stateless server: no SSE stream to resume and no session to delete.
export async function GET() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
export async function DELETE() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } });
}
