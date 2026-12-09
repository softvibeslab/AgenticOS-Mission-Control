"use client";

import { useState } from "react";
import Image from "next/image";
import { Button, Card, Chip } from "@/components/ui";

type PilotConsent = { granted: boolean; consentAt: string | null; cleanupPending: boolean };
export function MuseRemoteLogin({ initialConsent, notice, noticeVersion }: { initialConsent: PilotConsent; notice: string; noticeVersion: string }) {
  const [image, setImage] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [privateEntry, setPrivateEntry] = useState(true);
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [consentState, setConsentState] = useState(initialConsent);
  const [accepted, setAccepted] = useState(false);

  async function grantConsent() {
    if (!accepted || busy) return;
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/muse/pilot-consent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ consent: true, noticeVersion }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "No pudimos guardar tu autorización.");
      setConsentState(data);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "No pudimos guardar tu autorización."); }
    finally { setBusy(false); }
  }

  async function act(body: Record<string, unknown>) {
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/muse/remote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "No se pudo comunicar con el navegador.");
      return data;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "No pudimos comunicar con Muse.");
      return null;
    } finally { setBusy(false); }
  }

  async function refresh() {
    const status = await act({ action: "status" });
    if (!status) return;
    setLoggedIn(status.loggedIn === true);
    const shot = await act({ action: "screenshot" });
    if (shot?.image) setImage(`data:image/png;base64,${shot.image}`);
  }

  async function click(event: React.MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1366, Math.round(((event.clientX - rect.left) / rect.width) * 1366)));
    const y = Math.max(0, Math.min(900, Math.round(((event.clientY - rect.top) / rect.height) * 900)));
    if (await act({ action: "pointer", x, y })) await refresh();
  }

  async function enterText() {
    if (!typed) return;
    const text = typed;
    setTyped("");
    if (await act({ action: "key", text })) await refresh();
  }

  async function press(key: string) {
    if (await act({ action: "press", key })) await refresh();
  }
  async function sendToMuse() {
    if (!message.trim() || busy) return;
    setBusy(true); setError(""); setReply("");
    try {
      const res = await fetch("/api/muse/message", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: message }), cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        if (res.status === 403) setLoggedIn(false);
        throw new Error(data.error || "No pudimos confirmar el envío. Revisa Muse antes de intentar otra vez.");
      }
      setReply(data.reply);
      setMessage("");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "No pudimos confirmar la respuesta. Revisa Muse antes de intentar otra vez.");
    } finally { setBusy(false); }
  }
  async function disconnect() {
    if (!consentState.cleanupPending && !window.confirm("¿Revocar el permiso y solicitar borrar la sesión local de Muse? Si Meta mantiene la sesión, revócala también desde Meta.")) return;
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/muse/pilot-consent", { method: "DELETE" });
      const data = await res.json();
      if (typeof data.granted === "boolean") setConsentState(data);
      setImage(null); setTyped(""); setMessage(""); setReply(""); setLoggedIn(false);
      if (!res.ok) throw new Error(data.error || "Acceso revocado; borrado del perfil pendiente.");
      setAccepted(false);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "No pudimos confirmar el borrado. Reintenta."); }
    finally { setBusy(false); }
  }

  if (!consentState.granted) return (
    <Card highlight>
      <h2 className="font-display text-xl font-bold">Tu Muse, en un navegador privado</h2>
      {consentState.cleanupPending ? (
        <>
          <p className="mt-3 text-sm text-aviso">Tu permiso está revocado; falta confirmar el borrado del perfil local antes de volver a conectar.</p>
          <Button type="button" variant="secondary" className="mt-4" onClick={disconnect} disabled={busy}>Reintentar borrado del perfil</Button>
        </>
      ) : (
        <>
          <label className="mt-4 flex items-start gap-3 rounded-lg border border-acero bg-negro p-4 text-sm text-niebla">
            <input type="checkbox" className="mt-1 size-4 shrink-0" checked={accepted} onChange={event => setAccepted(event.target.checked)} />
            <span>{notice}</span>
          </label>
          <Button type="button" className="mt-4" onClick={grantConsent} disabled={!accepted || busy}>Autorizar y continuar</Button>
        </>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-aviso">{error}</p>}
    </Card>
  );

  return (
    <Card highlight>
      <h2 className="font-display text-xl font-bold">Tu navegador privado de Muse</h2>
      <p className="mt-2 text-sm text-niebla">Tu sesión de Meta se inicia dentro de este Chrome aislado en el servidor, no en la pestaña habitual del celular. El texto del login pasa por la infraestructura de AgenticOS. No compartas contraseñas con soporte.</p>
      <div className="mt-4 flex items-center justify-between gap-3">
        <Chip tone={loggedIn ? "verde" : "aviso"} dot>{loggedIn ? "Sesión Muse verificada" : "Sesión Muse sin verificar"}</Chip>
        <Button type="button" variant="secondary" onClick={refresh} disabled={busy}>{image ? "Actualizar pantalla" : "Abrir navegador"}</Button>
      </div>
      {error && <p role="alert" className="mt-3 text-sm text-aviso">{error}</p>}
      {image && (
        <>
          <p className="mt-4 text-xs text-niebla">Toca la imagen para interactuar. El texto se transmite por HTTPS al servidor de AgenticOS y luego a tu navegador remoto; no lo envíes a soporte ni por chat.</p>
          <button type="button" aria-label="Tocar pantalla de Muse" onClick={click} disabled={busy} className="mt-2 block w-full overflow-hidden rounded-lg border border-acero focus-visible:outline-2 focus-visible:outline-verde">
            <Image src={image} unoptimized alt="Vista actual de tu navegador remoto de Muse" width={1366} height={900} className="h-auto w-full" />
          </button>
          <div className="mt-4 flex flex-wrap gap-2">
            <label className="flex min-w-[180px] flex-1 flex-col gap-1 text-sm text-niebla">
              Texto para el campo seleccionado
              <input type={privateEntry ? "password" : "text"} value={typed} onChange={(e) => setTyped(e.target.value)} autoComplete="off" maxLength={200} className="min-h-11 rounded-lg border border-acero bg-negro px-3 text-blanco" />
            </label>
            <Button type="button" onClick={enterText} disabled={busy || !typed}>Escribir</Button>
          </div>
          <label className="mt-2 flex items-center gap-2 text-xs text-niebla"><input type="checkbox" checked={privateEntry} onChange={(e) => setPrivateEntry(e.target.checked)} /> Ocultar texto mientras escribo</label>
          <div className="mt-4 flex flex-wrap gap-2">
            {(["Tab", "Enter", "Backspace", "Escape"] as const).map(key => <Button key={key} type="button" variant="secondary" onClick={() => press(key)} disabled={busy}>{key}</Button>)}
          </div>
        </>
      )}
      {loggedIn && (
        <section aria-label="Enviar mensaje a Muse" className="mt-6 border-t border-acero pt-5">
          <label className="flex flex-col gap-2 text-sm text-niebla">Mensaje para tu Muse
            <textarea value={message} onChange={event => setMessage(event.target.value)} maxLength={2000} rows={3} className="rounded-lg border border-acero bg-negro px-3 py-2 text-blanco" />
          </label>
          <Button type="button" className="mt-3" onClick={sendToMuse} disabled={busy || !message.trim()}>Enviar a mi Muse mediante Hermes</Button>
          {reply && <div role="status" className="mt-4 whitespace-pre-wrap rounded-lg border border-verde/40 bg-negro p-4 text-sm text-blanco"><p className="mb-2 font-semibold">Hermes tras consultar Muse</p>{reply}</div>}
        </section>
      )}
      <Button type="button" variant="danger" className="mt-5" onClick={disconnect} disabled={busy}>Revocar permiso y solicitar borrado del perfil</Button>
    </Card>
  );
}
