"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Save } from "lucide-react";
import { Button, Card, Chip } from "@/components/ui";
import { ContextSummary } from "@/components/context/ContextSummary";
import { CONTEXT_NOTICE, CONTEXT_NOTICE_VERSION, fields, steps, type Answers, type ContextState } from "@/lib/context-schema";

const zones = ["America/Mexico_City", "America/Cancun", "America/Tijuana", "America/Hermosillo", "America/Chihuahua", "America/Mazatlan", "America/Bogota", "America/Lima", "America/Argentina/Buenos_Aires", "America/Santiago", "Europe/Madrid", "UTC"];
const inputClass = "min-h-12 w-full rounded-[12px] border border-acero-fuerte bg-negro px-3 py-3 text-blanco focus:border-verde focus:outline-none focus:ring-1 focus:ring-verde";

export function OnboardingForm({ initial, accountId }: { initial: ContextState; accountId: string }) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Answers>(initial.draft);
  const [step, setStep] = useState(initial.step);
  const [revision, setRevision] = useState(initial.revision);
  const [consent, setConsent] = useState(initial.consentVersion === CONTEXT_NOTICE_VERSION);
  const [savedJson, setSavedJson] = useState(JSON.stringify(initial.draft));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(initial.updatedAt ? "Recuperamos tu último borrador guardado." : "Todavía no has guardado respuestas.");
  const [conflict, setConflict] = useState(false);
  const [expired, setExpired] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const saving = useRef(false);
  const allowLeave = useRef(false);
  const dirty = JSON.stringify(answers) !== savedJson;
  const isReview = step === steps.length - 1;

  useEffect(() => {
    const beforeUnload = (e: BeforeUnloadEvent) => { if (dirty && !allowLeave.current) { e.preventDefault(); e.returnValue = ""; } };
    const followLink = (e: MouseEvent) => {
      const link = (e.target as Element)?.closest?.("a");
      if (dirty && !allowLeave.current && link && link.target !== "_blank" && !link.getAttribute("href")?.startsWith("#") && !window.confirm("Hay cambios sin guardar. ¿Quieres salir y descartarlos?")) {
        e.preventDefault(); e.stopPropagation();
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", followLink, true);
    return () => { window.removeEventListener("beforeunload", beforeUnload); document.removeEventListener("click", followLink, true); };
  }, [dirty]);

  async function save(targetStep: number, action: "draft" | "confirm" = "draft", exit = false) {
    if (saving.current || conflict) return;
    if (!consent) { setError("Autoriza el guardado de tus respuestas antes de continuar."); return; }
    saving.current = true; setBusy(true); setError(""); setMessage("");
    try {
      const response = await fetch("/api/context", {
        method: "PUT", headers: { "Content-Type": "application/json", "X-Context-Account": accountId },
        body: JSON.stringify({ action, answers, revision, step: targetStep, consent, noticeVersion: CONTEXT_NOTICE_VERSION }),
      });
      const data = await response.json();
      if (!response.ok) {
        setConflict(response.status === 409); setExpired(response.status === 401);
        throw new Error(data.error || "No se pudo guardar.");
      }
      const state = data as ContextState;
      setAnswers(state.draft); setSavedJson(JSON.stringify(state.draft)); setRevision(state.revision);
      setStep(state.step); setExpired(false);
      setMessage(action === "confirm" ? "Contexto confirmado y guardado en tu cuenta." : "Borrador guardado en tu cuenta. Puedes retomarlo después.");
      if (action === "confirm" || exit) {
        allowLeave.current = true;
        router.push(action === "confirm" ? "/boveda" : "/inicio"); router.refresh();
      } else { requestAnimationFrame(() => heading.current?.focus()); }
    } catch (e) {
      setError(e instanceof TypeError ? "No hay conexión con el servidor. Tus respuestas siguen aquí; intenta de nuevo." : e instanceof Error ? e.message : "No pudimos guardar. Tus respuestas siguen aquí; intenta de nuevo.");
    } finally { saving.current = false; setBusy(false); }
  }

  return <div className="flex flex-col gap-6">
    <header className="space-y-2">
      <Chip tone="neutro">Solo para tu cuenta</Chip>
      <h1 className="font-display text-3xl font-extrabold sm:text-4xl">Cuéntame tu proyecto</h1>
      <p className="max-w-2xl text-niebla">Vamos a ordenar tu contexto con tus propias palabras. No necesitas saber de tecnología ni conectar Muse para empezar.</p>
      <p className="text-sm text-aviso">No incluyas contraseñas, información sensible ni datos personales de otras personas.</p>
    </header>

    <nav aria-label="Pasos de la entrevista">
      <ol className="grid grid-cols-5 gap-2">
        {steps.map((label, index) => <li key={label} aria-current={index === step ? "step" : undefined} className={index === step ? "text-verde" : "text-niebla"}>
          <span className={`mb-2 block h-1 rounded-full ${index === step ? "bg-verde" : "bg-acero"}`} />
          <span className="text-xs">{index + 1}<span className="hidden sm:inline"> · {label}</span></span>
        </li>)}
      </ol>
    </nav>

    <form noValidate onSubmit={e => { e.preventDefault(); void save(isReview ? step : step + 1, isReview ? "confirm" : "draft"); }} className="space-y-5">
      <Card>
        <p className="text-xs text-niebla">Paso {step + 1} de {steps.length}</p>
        <h2 ref={heading} tabIndex={-1} className="mt-2 font-display text-2xl font-bold outline-none">{steps[step]}</h2>
        {!consent || step === 0 ? <div className="mt-5 rounded-[16px] border border-aviso/30 bg-aviso/10 p-4">
          <p className="text-sm text-aviso">Piloto: el aviso integral sigue pendiente de revisión legal. Esta autorización solo cubre guardar tu contexto dentro de la app.</p>
          <label className="mt-3 flex items-start gap-3 text-sm">
            <input type="checkbox" checked={consent} disabled={busy} onChange={e => setConsent(e.target.checked)} className="mt-1 size-5 shrink-0 accent-verde" />
            <span>{CONTEXT_NOTICE}</span>
          </label>
          <Link href="/privacidad" target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm underline underline-offset-4">Leer aviso de privacidad (otra pestaña)</Link>
          <p className="mt-2 text-xs text-niebla">Sin esta autorización no guardamos respuestas. Puedes volver a Inicio sin completar la entrevista.</p>
        </div> : null}
        {isReview ? <div className="mt-4 space-y-3 text-sm text-niebla">
          <p>Este resumen organiza tus respuestas: no fue generado ni verificado por IA. Revisa los ocho pilares antes de confirmar.</p>
          <p>Confirmar sustituye tu contexto vigente. Un borrador no lo sustituye. Puedes volver atrás para corregir cualquier respuesta.</p>
          <p>Código de taller: {answers.workshopCode || "Sin dato"}</p>
        </div> : <div className="mt-6 grid gap-6">
          {fields.filter(f => f.step === step).map(f => <div key={f.key}>
            <label htmlFor={f.key} className="mb-2 block text-sm font-semibold">{f.label} {"required" in f && <span className="text-aviso">*</span>}</label>
            {f.key === "timezone" ? <select id={f.key} value={answers[f.key]} disabled={busy} onChange={e => setAnswers({ ...answers, [f.key]: e.target.value })} className={inputClass}>
              {[...new Set([...zones, answers.timezone].filter(Boolean))].map(z => <option key={z} value={z}>{z}</option>)}
            </select> : f.max > 300 ? <textarea id={f.key} value={answers[f.key]} disabled={busy} maxLength={f.max} rows={4} onChange={e => setAnswers({ ...answers, [f.key]: e.target.value })} className={inputClass} aria-describedby={`${f.key}-help`} />
              : <input id={f.key} value={answers[f.key]} disabled={busy} maxLength={f.max} autoComplete={f.key === "preferredName" ? "nickname" : "off"} onChange={e => setAnswers({ ...answers, [f.key]: e.target.value })} className={inputClass} aria-describedby={`${f.key}-help`} />}
            <p id={`${f.key}-help`} className="mt-1 text-xs text-niebla">{"required" in f ? "Necesario para confirmar. " : "Opcional. "}{answers[f.key].length}/{f.max} caracteres</p>
          </div>)}
        </div>}
      </Card>
      {isReview && <ContextSummary answers={answers} />}
      <div aria-live="polite" role="status" className="text-sm text-niebla">{busy ? "Guardando…" : dirty ? "Tienes cambios sin guardar. Usa Guardar o Continuar antes de salir." : message}</div>
      {error && <div role="alert" className="rounded-[12px] border border-aviso/40 bg-aviso/10 p-4 text-sm text-aviso">
        <p>{error}</p>
        {conflict && <p className="mt-2">Copia los cambios que quieras conservar antes de recargar. <button type="button" onClick={() => window.location.reload()} className="underline">Recargar versión del servidor</button></p>}
        {expired && <Link href="/login?next=/onboarding" target="_blank" className="mt-2 inline-block underline">Iniciar sesión en otra pestaña y luego reintentar</Link>}
      </div>}
      <div className="flex flex-wrap gap-3">
        {step > 0 && <Button type="button" variant="secondary" disabled={busy} onClick={() => { setStep(step - 1); if (!conflict) setError(""); requestAnimationFrame(() => heading.current?.focus()); }}><ArrowLeft aria-hidden className="size-4" />Atrás</Button>}
        <Button type="button" variant="secondary" disabled={busy || !consent || conflict} onClick={() => void save(step)}><Save aria-hidden className="size-4" />Guardar borrador</Button>
        <Button type="submit" disabled={busy || !consent || conflict}>{isReview ? <><Check aria-hidden className="size-4" />Confirmar y guardar contexto</> : <>Guardar y continuar<ArrowRight aria-hidden className="size-4" /></>}</Button>
      </div>
      <div className="flex flex-wrap items-center gap-5 text-sm">
        <button type="button" disabled={busy || !consent || conflict} onClick={() => void save(step, "draft", true)} className="min-h-11 text-cristal underline disabled:opacity-50">Guardar y salir</button>
        <Link href="/inicio" className="min-h-11 content-center text-niebla underline">Volver a Inicio</Link>
      </div>
    </form>
  </div>;
}
