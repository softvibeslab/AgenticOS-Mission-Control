"use client";
import Image from "next/image";
import Link from "next/link";
import { Download, X } from "lucide-react";
import { useInstall } from "./InstallProvider";

/** Original Nodo SVG matches brand-kit/logos/svg/agenticos-isotipo-color-sobre-oscuro.svg. */
function InstallBrand() {
  return <div className="flex min-w-0 items-center gap-2.5">
    <Image src="/brand/favicon.svg" width={36} height={36} alt="" unoptimized className="shrink-0" />
    <div className="min-w-0 leading-none">
      <p className="font-display text-[18px] font-extrabold tracking-[-0.035em]">Agentic<span className="text-verde">OS</span></p>
      <p className="mt-1.5 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.22em] text-niebla">by Softvibes</p>
    </div>
  </div>;
}

function InstallAction() {
  const { canInstall, busy, install } = useInstall();
  const label = <><Download aria-hidden className="size-3.5" /><span>{busy ? "Abriendo…" : "Instalar"}</span></>;
  return canInstall
    ? <button type="button" disabled={busy} onClick={() => void install()} className="install-cta" aria-label="Instalar AgenticOS">{label}</button>
    : <Link href="/instalar" className="install-cta" aria-label="Ver cómo instalar AgenticOS">{label}</Link>;
}

/** Compact branded welcome in document flow. Never overlays the page. */
export function InstallInvite() {
  const { ready, standalone, installed, showWelcome, message, dismiss } = useInstall();
  const visible = ready && !standalone && !installed && showWelcome;

  if (!visible) return null;
  return <aside aria-label="Instalar AgenticOS" data-install-invite className="install-banner border-y border-acero px-3 sm:px-5">
    <div className="mx-auto flex min-h-16 max-w-6xl items-center gap-2 py-2">
      <div className="flex-1"><InstallBrand /></div>
      <InstallAction />
      <button type="button" onClick={dismiss} aria-label="Cerrar invitación de instalación" className="grid size-11 shrink-0 place-items-center rounded-full text-niebla hover:bg-acero hover:text-blanco"><X aria-hidden className="size-4" /></button>
    </div>
    {message && <p role="status" className="mx-auto max-w-6xl pb-2 text-xs text-aviso">{message}</p>}
  </aside>;
}

export function ProfileInstall() {
  const { ready, standalone, installed, canInstall, message } = useInstall();
  if (!ready || standalone || installed) return null;
  return <section data-profile-install aria-label="Instalar AgenticOS en este dispositivo" className="install-banner rounded-[20px] border border-acero p-4 sm:p-5">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <InstallBrand /><InstallAction />
    </div>
    <p className="mt-4 text-sm text-niebla">Personas + IA, creando juntas</p>
    <p className="mt-1 text-xs text-niebla">Tu app a un toque, desde el inicio de tu dispositivo.</p>
    {canInstall && <Link href="/instalar" className="mt-1 inline-flex min-h-11 items-center text-xs text-cristal underline underline-offset-4">Ayuda para instalar</Link>}
    {message && <p role="status" className="mt-2 text-xs text-aviso">{message}</p>}
  </section>;
}
