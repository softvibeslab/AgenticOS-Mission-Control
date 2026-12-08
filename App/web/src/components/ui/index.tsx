import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { FlaskConical } from "lucide-react";

type Tone = "verde" | "aviso" | "error" | "neutro";

const chipTone: Record<Tone, string> = {
  verde: "bg-bosque text-cristal",
  aviso: "bg-aviso/10 text-aviso border border-aviso/30",
  error: "bg-error/10 text-error border border-error/30",
  neutro: "bg-grafito-alto text-niebla border border-acero",
};

export function Chip({ tone = "verde", dot, children, className = "" }: { tone?: Tone; dot?: boolean; children: ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${chipTone[tone]} ${className}`}>
      {dot && <span aria-hidden className={`size-1.5 rounded-full ${tone === "verde" ? "bg-verde" : tone === "aviso" ? "bg-aviso" : tone === "error" ? "bg-error" : "bg-niebla"}`} />}
      {children}
    </span>
  );
}

export function SampleBadge() {
  return (
    <Chip tone="neutro">
      <FlaskConical aria-hidden className="size-3.5" strokeWidth={1.75} /> Datos de ejemplo
    </Chip>
  );
}

export function Card({ children, className = "", highlight = false, as: As = "section" }: { children: ReactNode; className?: string; highlight?: boolean; as?: "section" | "article" | "div" }) {
  return (
    <As className={`rounded-[24px] border bg-grafito p-5 sm:p-6 ${highlight ? "border-verde/40 shadow-[0_0_0_1px_rgba(46,245,155,.08),0_16px_40px_rgba(46,245,155,.06)]" : "border-acero"} ${className}`}>
      {children}
    </As>
  );
}

const btnBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-[12px] px-4 font-display text-[15px] font-semibold tracking-normal transition-colors disabled:cursor-not-allowed disabled:opacity-50";
const btnVariant = {
  primary: "bg-verde text-negro hover:bg-menta",
  secondary: "border border-acero-fuerte/60 bg-grafito-alto text-blanco hover:border-niebla",
  outline: "border border-verde text-blanco hover:bg-bosque",
  ghost: "text-niebla hover:text-blanco",
  danger: "border border-error/40 text-error hover:bg-error/10",
};

export function Button({ variant = "primary", className = "", ...props }: ComponentProps<"button"> & { variant?: keyof typeof btnVariant }) {
  return <button className={`${btnBase} ${btnVariant[variant]} ${className}`} {...props} />;
}

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<typeof Link> & { variant?: keyof typeof btnVariant }) {
  return <Link className={`${btnBase} ${btnVariant[variant]} ${className}`} {...props} />;
}

export function PageHeader({ title, subtitle, sample = true }: { title: string; subtitle?: string; sample?: boolean }) {
  return (
    <header className="flex flex-col gap-2">
      {sample && <div><SampleBadge /></div>}
      <h1 className="font-display text-[28px] font-extrabold leading-tight sm:text-4xl">{title}</h1>
      {subtitle && <p className="text-niebla">{subtitle}</p>}
    </header>
  );
}

export function SectionTitle({ children, aside, size = "md" }: { children: ReactNode; aside?: ReactNode; size?: "sm" | "md" }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <h2 className={size === "sm" ? "px-1 text-lg font-semibold" : "font-display text-xl font-bold"}>{children}</h2>
      {aside && <span className="text-sm text-niebla">{aside}</span>}
    </div>
  );
}

/** Icon inside a small glass plate (brand iconography rule). */
export function IconPlate({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  return (
    <span className={`grid size-10 shrink-0 place-items-center rounded-[12px] border bg-grafito-alto ${muted ? "border-acero text-niebla" : "border-cristal/15 text-verde"}`}>
      {children}
    </span>
  );
}
