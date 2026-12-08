"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/brand/Logo";
import { navItems } from "./nav-items";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** The profile remains accessible from the header; keep five mobile destinations. */
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Navegación principal" className="fixed inset-x-0 bottom-0 z-30 border-t border-acero bg-negro/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {navItems.filter(({ href }) => href !== "/perfil").map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`mx-1 my-1.5 flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-[12px] text-[11px] font-medium ${active ? "bg-bosque text-verde" : "text-niebla hover:text-blanco"}`}
              >
                <Icon aria-hidden className="size-5" strokeWidth={1.75} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Desktop: 240px sidebar. */
export function Sidebar({ name, initials }: { name: string; initials: string }) {
  const pathname = usePathname();
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col justify-between border-r border-acero bg-negro p-4 md:flex">
      <div className="flex flex-col gap-6">
        <Link href="/inicio" className="px-2 pt-2">
          <Logo />
        </Link>
        <nav aria-label="Navegación principal">
          <ul className="flex flex-col gap-1">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = isActive(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-11 items-center gap-3 rounded-[12px] px-3 text-[15px] font-medium ${active ? "bg-bosque text-blanco" : "text-niebla hover:bg-grafito hover:text-blanco"}`}
                  >
                    <Icon aria-hidden className={`size-5 ${active ? "text-verde" : ""}`} strokeWidth={1.75} />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      <Link href="/perfil" className="flex items-center gap-3 rounded-[12px] border-t border-acero px-3 pt-4 text-sm text-niebla hover:text-blanco">
        <span className="grid size-8 place-items-center rounded-full bg-bosque text-xs font-semibold text-cristal">{initials}</span>
        <span className="truncate">{name} · Mi cuenta</span>
      </Link>
    </aside>
  );
}
