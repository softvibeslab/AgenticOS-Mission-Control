import Link from "next/link";
import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { formatDateEs, isDraft, legal, pendingFields, pendingLabels, type LegalField } from "@/lib/legal";

/** Header for public (signed-out) pages. */
export function PublicHeader({ signedIn = false }: { signedIn?: boolean }) {
  return (
    <header className="sticky top-0 z-30 border-b border-acero bg-negro/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" aria-label="AgenticOS — inicio">
          <Logo size="sm" />
        </Link>
        <Link
          href={signedIn ? "/inicio" : "/login"}
          className="inline-flex min-h-10 items-center rounded-[12px] border border-acero-fuerte/60 bg-grafito-alto px-4 font-display text-sm font-semibold hover:border-niebla"
        >
          {signedIn ? "Ir a mi centro de mando" : "Entrar"}
        </Link>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="border-t border-acero">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 text-sm text-niebla sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-2">
          <Logo size="sm" />
          <p>© {new Date().getFullYear()} Softvibes · AgenticOS</p>
        </div>
        <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
          <Link className="hover:text-blanco" href="/privacidad">Aviso de privacidad</Link>
          <Link className="hover:text-blanco" href="/terminos">Términos y condiciones</Link>
          <Link className="hover:text-blanco" href="/eliminar-datos">Eliminar mis datos</Link>
          {legal.supportEmail && (
            <a className="hover:text-blanco" href={`mailto:${legal.supportEmail}`}>Soporte</a>
          )}
        </nav>
      </div>
    </footer>
  );
}

/** Renders a confirmed legal fact, or an amber placeholder when it is not confirmed yet. */
export function Fact({ field }: { field: LegalField }) {
  const value = legal[field];
  if (value) {
    if (field === "privacyEmail" || field === "supportEmail") {
      return <a className="text-blanco underline underline-offset-2" href={`mailto:${value}`}>{value}</a>;
    }
    return <span className="text-blanco">{value}</span>;
  }
  return (
    <mark className="rounded-[6px] border border-aviso/30 bg-aviso/10 px-1.5 py-0.5 text-aviso">
      [Pendiente: {pendingLabels[field]}]
    </mark>
  );
}

/** Email for privacy requests: the dedicated inbox if set, otherwise the support inbox. */
export function PrivacyContact() {
  return legal.privacyEmail ? <Fact field="privacyEmail" /> : legal.supportEmail ? <Fact field="supportEmail" /> : <Fact field="privacyEmail" />;
}

export function DraftBanner() {
  if (!isDraft()) return null;
  const missing = pendingFields();
  return (
    <div role="note" className="flex gap-3 rounded-[16px] border border-aviso/30 bg-aviso/10 p-4 text-sm text-aviso">
      <AlertTriangle aria-hidden className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
      <div>
        <p className="font-semibold">Borrador pendiente de revisión legal</p>
        <p className="mt-1 text-aviso/90">
          Este documento aún no es definitivo.
          {missing.length > 0 && <> Faltan datos: {missing.map((f) => pendingLabels[f]).join(", ")}.</>}
        </p>
      </div>
    </div>
  );
}

export type TocItem = { id: string; title: string };

export function LegalDocument({
  title,
  intro,
  toc,
  children,
  signedIn,
}: {
  title: string;
  intro: ReactNode;
  toc: TocItem[];
  children: ReactNode;
  signedIn?: boolean;
}) {
  return (
    <div className="flex min-h-dvh flex-col">
      <PublicHeader signedIn={signedIn} />
      <main className="mx-auto grid w-full max-w-6xl flex-1 gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="Contenido" className="sticky top-24 flex flex-col gap-1 text-sm">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-niebla">Contenido</p>
            {toc.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="rounded-[8px] px-2 py-1.5 text-niebla hover:bg-grafito hover:text-blanco">
                {t.title}
              </a>
            ))}
          </nav>
        </aside>
        <article className="flex max-w-3xl flex-col gap-6">
          <header className="flex flex-col gap-3">
            <h1 className="font-display text-[32px] font-extrabold leading-tight sm:text-[40px]" style={{ letterSpacing: "-0.03em" }}>
              {title}
            </h1>
            <p className="text-sm text-niebla">Última actualización: {formatDateEs(legal.lastUpdated)}</p>
            <DraftBanner />
            <div className="text-niebla">{intro}</div>
          </header>
          <div className="legal-prose">{children}</div>
        </article>
      </main>
      <PublicFooter />
    </div>
  );
}

export function LegalSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
