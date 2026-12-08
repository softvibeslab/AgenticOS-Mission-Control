"use client";

import { useState } from "react";
import Image from "next/image";
import { Button, Card, Chip } from "@/components/ui";

/** Feature-gated: never render until the remote browser worker is separately deployed and audited. */
export function MuseRemoteLogin() {
  const [image, setImage] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [privateEntry, setPrivateEntry] = useState(true);
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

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

  return (
    <Card highlight>
      <h2 className="font-display text-xl font-bold">Tu navegador privado de Muse</h2>
      <p className="mt-2 text-sm text-niebla">La sesión de Meta se inicia dentro de este Chrome remoto, no en tu pestaña habitual de Muse. El texto del login pasaría por la infraestructura de AgenticOS; esta pantalla solo se habilitará después de revisar el aislamiento y la privacidad.</p>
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
    </Card>
  );
}
