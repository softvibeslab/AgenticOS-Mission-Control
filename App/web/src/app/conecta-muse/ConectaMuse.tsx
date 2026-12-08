"use client";
import { useCallback, useState } from "react";
import { Copy, Check, Send, MessageCircle, RefreshCw, AlertTriangle, ShieldCheck, Info, Unlink } from "lucide-react";
import { Button, Card, Chip } from "@/components/ui";

type LinkStatus = { linked: boolean; connected: boolean; createdAt: string | null; lastCallAt: string | null; lastTool: string | null };

/**
 * Single secure option: a per-member token (hashed server-side, shown once, revocable).
 * The Hermes master credential never reaches the browser; Muse talks to our own
 * /api/mcp endpoint, which proxies to Hermes server-side.
 */
export function ConectaMuse({ mcpUrl, notice, noticeVersion, initialStatus }: { mcpUrl: string; notice: string; noticeVersion: string; initialStatus: LinkStatus }) {
  const [status, setStatus] = useState<LinkStatus>(initialStatus);
  const [token, setToken] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/muse/link", { cache: "no-store" });
      if (res.ok) setStatus(await res.json());
    } catch { /* keep previous status */ }
  }, []);

  const message = token
    ? `Quiero conectar mi cuenta de AgenticOS como integración. Crea un conector MCP llamado "AgenticOS" hacia ${mcpUrl} usando el encabezado HTTP "Authorization: Bearer ${token}". Después llama la herramienta mi_contexto para conocerme y confirma que la integración AgenticOS quedó activa.`
    : "";

  async function copy(text: string, key: string) {
    await navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  }

  async function createLink() {
    setBusy(true); setError(null);
    try {
      const res = await fetch("/api/muse/link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consent: true, noticeVersion }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error ?? "No pudimos crear el vínculo."); return; }
      setToken(data.token);
      setStatus(data.status);
    } catch {
      setError("Sin conexión. Intenta de nuevo.");
    } finally {
      setBusy(false);
    }
  }

  async function revoke() {
    if (!window.confirm("¿Revocar el acceso de Muse? El conector dejará de funcionar hasta que generes un vínculo nuevo.")) return;
    setBusy(true); setError(null);
    try {
      const res = await fetch("/api/muse/link", { method: "DELETE" });
      if (res.ok) { setStatus(await res.json()); setToken(null); setConsent(false); }
    } finally {
      setBusy(false);
    }
  }

  const chip = !status?.linked
    ? <Chip tone="neutro" dot>Desconectado</Chip>
    : status.connected
      ? <Chip tone="verde" dot>Conectado</Chip>
      : <Chip tone="aviso" dot>Autorizado, sin primera llamada</Chip>;

  return (
    <div className="flex flex-col gap-5">
      {!status?.linked && !token && (
        <Card highlight>
          <p className="flex items-start gap-2 text-sm text-niebla">
            <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-verde" strokeWidth={1.75} />
            Única opción de conexión: un vínculo personal cifrado. Generamos un token exclusivo de tu cuenta, se muestra una sola vez y puedes revocarlo cuando quieras. Nunca compartimos credenciales del sistema.
          </p>
          <label className="mt-4 flex items-start gap-3 rounded-[12px] border border-acero bg-negro px-4 py-3 text-sm">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-4 accent-[var(--color-verde,#22c55e)]" />
            <span className="text-niebla">{notice}</span>
          </label>
          <Button onClick={createLink} disabled={!consent || busy} className="mt-4 w-full">
            {busy ? <RefreshCw aria-hidden className="size-5 animate-spin" strokeWidth={1.75} /> : <ShieldCheck aria-hidden className="size-5" strokeWidth={1.75} />}
            Generar vínculo seguro
          </Button>
          {error && <p className="mt-3 text-sm text-aviso">{error}</p>}
        </Card>
      )}

      {token && (
        <Card highlight>
          <p className="flex items-start gap-2 text-sm font-semibold text-blanco">
            <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-verde" strokeWidth={2} />
            Vínculo creado. Sigue estos pasos:
          </p>
          <ol className="mt-3 flex flex-col gap-3">
            {["Copia el mensaje y pégalo en tu chat de Muse", "Muse crea el conector «AgenticOS» con tu token personal", "Muse llamará mi_contexto y aquí verás «Conectado»"].map((s, i) => (
              <li key={s} className="flex items-center gap-3"><span className="grid size-7 shrink-0 place-items-center rounded-full border border-acero text-sm text-verde">{i + 1}</span><span className="text-sm text-niebla">{s}</span></li>
            ))}
          </ol>
          <div className="mt-4 rounded-[12px] border border-acero bg-negro px-4 py-3">
            <p className="break-all font-mono text-xs text-niebla">{message}</p>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <Button onClick={() => copy(message, "msg")}>
              {copied === "msg" ? <Check aria-hidden className="size-5" strokeWidth={2} /> : <Send aria-hidden className="size-5" strokeWidth={1.75} />}
              {copied === "msg" ? "Mensaje copiado: pégalo en Muse" : "Copiar mensaje para Muse"}
            </Button>
            <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-semibold text-verde hover:text-menta">
              <MessageCircle aria-hidden className="size-4" strokeWidth={1.75} /> Abrir en WhatsApp
            </a>
          </div>
          <p className="mt-3 flex items-start gap-2 text-xs text-aviso">
            <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
            Este mensaje contiene tu token personal y se muestra una sola vez. Compártelo únicamente en tu propio chat de Muse. Si se filtra, revoca el vínculo y genera otro.
          </p>
        </Card>
      )}

      {status?.linked && !token && (
        <Card>
          <p className="text-sm font-semibold text-niebla">URL del servidor MCP</p>
          <div className="mt-2 flex items-center gap-2 rounded-[12px] border border-acero bg-negro px-4 py-3">
            <code className="min-w-0 flex-1 truncate font-mono text-sm">{mcpUrl}</code>
            <button onClick={() => copy(mcpUrl, "url")} aria-label="Copiar URL del servidor" className="text-niebla hover:text-verde">
              {copied === "url" ? <Check aria-hidden className="size-5 text-verde" strokeWidth={2} /> : <Copy aria-hidden className="size-5" strokeWidth={1.75} />}
            </button>
          </div>
          <p className="mt-3 text-xs text-niebla">Tu token no se puede volver a mostrar. Si lo perdiste, genera un vínculo nuevo: el anterior deja de funcionar al instante.</p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button variant="secondary" onClick={createLink} disabled={busy} className="flex-1">
              <RefreshCw aria-hidden className="size-4" strokeWidth={1.75} /> Regenerar vínculo
            </Button>
            <Button variant="secondary" onClick={revoke} disabled={busy} className="flex-1">
              <Unlink aria-hidden className="size-4" strokeWidth={1.75} /> Revocar acceso
            </Button>
          </div>
        </Card>
      )}

      <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {chip}
          <p className="mt-2 flex items-start gap-2 text-sm text-niebla">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
            {status?.connected
              ? `Última llamada real: ${status.lastCallAt ? new Date(status.lastCallAt).toLocaleString("es-MX") : ""} (${status.lastTool ?? ""}).`
              : "Solo diremos «Conectado» después de una llamada real de tu Muse."}
          </p>
        </div>
        <Button variant="secondary" onClick={refresh} disabled={busy} className="shrink-0">Comprobar conexión</Button>
      </Card>
    </div>
  );
}
