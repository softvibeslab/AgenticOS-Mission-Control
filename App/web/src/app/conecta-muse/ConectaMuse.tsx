"use client";
import { useCallback, useState } from "react";
import { Copy, Check, RefreshCw, AlertTriangle, ShieldCheck, Info, Unlink } from "lucide-react";
import { Button, Card, Chip } from "@/components/ui";

type LinkStatus = { linked: boolean; connected: boolean; createdAt: string | null; lastCallAt: string | null; lastTool: string | null };

/** Token for read-only MCP access; Muse login and per-member Hermes worker are not available yet. */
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
    ? <Chip tone="neutro" dot>Sin acceso MCP</Chip>
    : status.connected
      ? <Chip tone="verde" dot>MCP consultado</Chip>
      : <Chip tone="aviso" dot>Acceso MCP creado, sin llamadas</Chip>;

  return (
    <div className="flex flex-col gap-5">
      {!status?.linked && !token && (
        <Card highlight>
          <p className="flex items-start gap-2 text-sm text-niebla">
            <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-verde" strokeWidth={1.75} />
            Este acceso personal permite leer tu contexto confirmado y tus workflows mediante MCP. No inicia sesión en Muse ni habilita el envío de mensajes; nunca compartas el token en un chat.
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
            Acceso MCP de lectura creado
          </p>
          <p className="mt-3 text-sm text-niebla">Solo úsalo como credencial Bearer en un cliente MCP de confianza. Muse-Chat-MCP todavía no está vinculado a tu cuenta; el login remoto aislado y el envío de mensajes están pendientes.</p>
          <code className="mt-4 block break-all rounded-[12px] border border-acero bg-negro px-4 py-3 font-mono text-xs text-niebla">{token}</code>
          <Button onClick={() => copy(token, "token")} className="mt-3 w-full">
            {copied === "token" ? <Check aria-hidden className="size-5" /> : <Copy aria-hidden className="size-5" />}
            {copied === "token" ? "Token copiado" : "Copiar token de lectura"}
          </Button>
          <p className="mt-3 flex items-start gap-2 text-xs text-aviso">
            <AlertTriangle aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
            No pegues este token en Muse, WhatsApp ni en otro chat. Si se filtra, revócalo y genera uno nuevo.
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
          <p className="mt-3 text-xs text-niebla">Tu token no se puede volver a mostrar. Si lo perdiste, genera uno nuevo: el anterior deja de funcionar al instante. Este acceso no inicia sesión en Muse ni envía mensajes.</p>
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
              : "Una llamada MCP autenticada confirmará el uso de este acceso; todavía no verifica una sesión de Muse."}
          </p>
        </div>
        <Button variant="secondary" onClick={refresh} disabled={busy} className="shrink-0">Comprobar conexión</Button>
      </Card>
    </div>
  );
}
