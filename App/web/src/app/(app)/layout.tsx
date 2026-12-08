import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { BottomNav, Sidebar } from "@/components/shell/AppNav";
import { Chip } from "@/components/ui";
import { requireSession } from "@/lib/session";
import { displayName, firstName, initials } from "@/lib/display-name";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await requireSession();
  const name = displayName(session.user);
  const ini = initials(session.user);

  return (
    <div className="min-h-dvh">
      <Sidebar name={name} initials={ini} />
      <div className="md:pl-60">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-acero bg-negro/90 px-4 backdrop-blur md:h-[72px] md:px-8">
          <Link href="/inicio" className="md:hidden" aria-label="Ir a Inicio">
            <Logo size="sm" />
          </Link>
          <span className="hidden font-display text-lg font-bold md:block">Hola, {firstName(session.user)}</span>
          <div className="flex items-center gap-2">
            {/* Honest state: there is no server vault yet, so nothing is "synchronized". */}
            <Chip tone="aviso" dot className="whitespace-nowrap"><span className="sm:hidden">Sin sincronizar</span><span className="hidden sm:inline">Sincronización pendiente</span></Chip>
            <Link href="/perfil" className="grid size-9 place-items-center rounded-full bg-bosque text-xs font-semibold text-cristal" aria-label="Mi perfil">
              {ini}
            </Link>
          </div>
        </header>
        <main className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 pb-28 pt-6 md:px-8 md:pb-12">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}
