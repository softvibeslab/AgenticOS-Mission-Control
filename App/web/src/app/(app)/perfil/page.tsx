import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Store, ChevronRight, Waypoints, Bell, Globe, Download, ShieldCheck, Pencil, FileText, Trash2 } from "lucide-react";
import { Card, Chip, PageHeader, SectionTitle } from "@/components/ui";
import { memberContext } from "@/lib/member-context";
import { requireSession } from "@/lib/session";
import { displayName, initials } from "@/lib/display-name";
import { SignOutButton } from "./SignOutButton";
import { ProfileInstall } from "@/components/pwa/InstallInvite";

export const metadata: Metadata = { title: "Mi perfil" };

export default async function PerfilPage() {
  const { user } = await requireSession();
  const name = displayName(user);
  const context = memberContext.read(user.id).confirmed;

  const rows = [
    { href: "/conecta-muse", icon: Waypoints, label: "Conexiones y accesos MCP", chip: <Chip tone="aviso" dot>Desconectado</Chip> },
    { href: "#", icon: Bell, label: "Preferencias de notificaciones" },
    { href: "#", icon: Globe, label: "Idioma (Español · es-MX)" },
  ];
  const privacy = [
    { href: "/privacidad#arco", icon: Download, label: "Pedir una copia de mis datos" },
    { href: "/privacidad#limitar", icon: ShieldCheck, label: "Gestionar consentimientos" },
    { href: "/privacidad", icon: FileText, label: "Aviso de privacidad y términos" },
    { href: "/eliminar-datos", icon: Trash2, label: "Eliminar mi cuenta" },
  ];

  return (
    <>
      <PageHeader title="Mi perfil" subtitle="Tu cuenta, preferencias y control de tus datos" sample={false} />
      <ProfileInstall />

      <Card>
        <div className="flex items-center gap-4">
          {user.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.image} alt="" className="size-16 rounded-full border-2 border-verde object-cover" referrerPolicy="no-referrer" />
          ) : (
            <span className="grid size-16 place-items-center rounded-full border-2 border-verde bg-bosque font-display text-xl font-bold text-cristal">{initials(user)}</span>
          )}
          <div className="min-w-0">
            <h2 className="truncate font-display text-xl font-bold">{name}</h2>
            <p className="truncate text-niebla">{user.email}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-niebla">
              {user.emailVerified ? <><BadgeCheck aria-hidden className="size-3.5 text-verde" strokeWidth={1.75} /> Correo verificado</> : "Correo sin verificar"}
            </p>
          </div>
        </div>
        <div className="mt-5 border-t border-acero pt-5">
          <p className="flex items-center gap-2 text-sm text-niebla"><Store aria-hidden className="size-4" strokeWidth={1.75} />Proyecto confirmado</p>
          <p className="mt-1 font-semibold">{context?.projectName || "Sin proyecto confirmado"}</p>
          <div className="mt-3"><Chip tone="neutro">Nivel: sin diagnóstico</Chip></div>
        </div>
      </Card>

      <section className="flex flex-col gap-3">
        <SectionTitle size="sm">Mi proyecto</SectionTitle>
        <Card>
          <p className="text-sm text-niebla">Prioridad actual</p>
          <p className="mt-1 whitespace-pre-wrap break-words">{context?.goal || "Sin objetivo confirmado"}</p>
          <Link href="/onboarding" className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-[12px] border border-acero-fuerte/60 font-semibold hover:border-niebla">
            <Pencil aria-hidden className="size-4 text-verde" strokeWidth={1.75} /> Editar proyecto
          </Link>
        </Card>
      </section>

      <RowGroup title="Cuenta y conexiones" rows={rows} />
      <RowGroup title="Privacidad y datos" rows={privacy} />

      <SignOutButton />
    </>
  );
}

function RowGroup({ title, rows }: { title: string; rows: { href: string; icon: typeof Bell; label: string; chip?: React.ReactNode }[] }) {
  return (
    <section className="flex flex-col gap-3">
      <SectionTitle size="sm">{title}</SectionTitle>
      <ul className="divide-y divide-acero overflow-hidden rounded-[24px] border border-acero bg-grafito">
        {rows.map(({ href, icon: Icon, label, chip }) => (
          <li key={label}>
            <Link href={href} className="flex min-h-14 items-center gap-3 px-5 hover:bg-grafito-alto">
              <Icon aria-hidden className="size-5 text-verde" strokeWidth={1.75} />
              <span className="flex-1">{label}</span>
              {chip}
              <ChevronRight aria-hidden className="size-5 text-niebla" strokeWidth={1.75} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
