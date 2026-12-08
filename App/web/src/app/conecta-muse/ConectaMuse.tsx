"use client";
import { useState } from "react";
import { Copy, Check, Send, MessageCircle, RefreshCw, AlertTriangle, KeyRound, Info } from "lucide-react";
import { Button, Card, Chip } from "@/components/ui";

/**
 * UI only. Pairing codes, personal tokens (PAT) and connection status are NOT implemented yet:
 * they require MCP-01/MCP-02 on the authorization server (see SPEC §4–§5). Nothing here
 * creates credentials, and the status never claims "Conectado" without a real first call.
 */
export function ConectaMuse({ mcpUrl }: { mcpUrl: string }) {
  const [mode, setMode] = useState<"auto" | "token">("auto");
  const [copied, setCopied] = useState<string | null>(null);

  const message = `Conecta AgenticOS a mi Muse: crea un conector MCP hacia ${mcpUrl} con OAuth y pídeme autorizar con mi cuenta de AgenticOS.`;

  async function copy(text: string, key: string) {
    await navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div className="flex flex-col gap-5">
      <div role="tablist" aria-label="Forma de conexión" className="grid grid-cols-2 gap-1 rounded-[16px] border border-acero bg-grafito p-1">
        {([["auto", "Automática (recomendada)"], ["token", "Token personal"]] as const).map(([k, label]) => (
          <button key={k} role="tab" aria-selected={mode === k} onClick={() => setMode(k)} className={`min-h-11 rounded-[12px] text-sm font-semibold ${mode === k ? "border border-acero-fuerte/60 bg-grafito-alto text-blanco" : "text-niebla hover:text-blanco"}`}>
            {label}
          </button>
        ))}
      </div>

      {mode === "auto" ? (
        <Card highlight>
          <ol className="flex flex-col gap-3">
            {["Toca «Enviar a Muse»: te damos el mensaje listo", "Muse crea el conector y te pide autorizar", "Inicia sesión en AgenticOS y acepta"].map((s, i) => (
              <li key={s} className="flex items-center gap-3"><span className="grid size-7 place-items-center rounded-full border border-acero text-sm text-verde">{i + 1}</span>{s}</li>
            ))}
          </ol>
          <div className="mt-5 flex flex-col gap-2">
            <Button onClick={() => copy(message, "msg")}>
              {copied === "msg" ? <Check aria-hidden className="size-5" strokeWidth={2} /> : <Send aria-hidden className="size-5" strokeWidth={1.75} />}
              {copied === "msg" ? "Mensaje copiado: pégalo en Muse" : "Enviar a Muse"}
            </Button>
            <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-verde hover:text-menta">
              <MessageCircle aria-hidden className="size-4" strokeWidth={1.75} /> Abrir en WhatsApp
            </a>
          </div>
          <p className="mt-2 text-xs text-niebla">Nunca enviamos tu token por chat. El código de vinculación de un solo uso estará disponible cuando se habilite en el servidor.</p>
          <div className="mt-5 border-t border-acero pt-4">
            <p className="text-sm font-semibold text-niebla">URL del servidor MCP</p>
            <div className="mt-2 flex items-center gap-2 rounded-[12px] border border-acero bg-negro px-4 py-3">
              <code className="min-w-0 flex-1 truncate font-mono text-sm">{mcpUrl}</code>
              <button onClick={() => copy(mcpUrl, "url")} aria-label="Copiar URL del servidor" className="text-niebla hover:text-verde">
                {copied === "url" ? <Check aria-hidden className="size-5 text-verde" strokeWidth={2} /> : <Copy aria-hidden className="size-5" strokeWidth={1.75} />}
              </button>
            </div>
          </div>
        </Card>
      ) : (
        <Card>
          <div className="flex items-center gap-3 rounded-[12px] border border-acero bg-negro px-4 py-3">
            <KeyRound aria-hidden className="size-5 text-niebla" strokeWidth={1.75} />
            <span className="font-mono text-sm text-niebla">agos_pat_•••• (sin crear)</span>
          </div>
          <p className="mt-3 flex items-start gap-2 text-sm text-aviso"><AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />El token se muestra completo solo una vez y se puede regenerar. Úsalo en Claude, ChatGPT, Cursor o n8n; no lo pegues en el chat de Muse.</p>
          <Button variant="secondary" className="mt-4 w-full" disabled><RefreshCw aria-hidden className="size-4" strokeWidth={1.75} />Generar token · disponible en una próxima fase</Button>
        </Card>
      )}

      <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Chip tone="neutro" dot>Desconectado</Chip>
          <p className="mt-2 flex items-start gap-2 text-sm text-niebla"><Info aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />Cuando autorices, verás «Autorizado, sin primera llamada». Solo diremos «Conectado» después de una llamada real de tu Muse.</p>
        </div>
        <Button variant="secondary" disabled className="shrink-0">Comprobar conexión</Button>
      </Card>
    </div>
  );
}
