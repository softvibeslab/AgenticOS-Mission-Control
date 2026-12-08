import { Home, Route, FolderLock, Store, UserRound, Workflow, type LucideIcon } from "lucide-react";

/** Navigation adopted from the Stitch mobile layouts (Roger, 4-dic-2026). */
export const navItems: { href: string; label: string; icon: LucideIcon }[] = [
  { href: "/inicio", label: "Inicio", icon: Home },
  { href: "/ruta", label: "Mi ruta", icon: Route },
  { href: "/boveda", label: "Mi bóveda", icon: FolderLock },
  { href: "/playground", label: "Playground", icon: Workflow },
  { href: "/marketplace", label: "Marketplace", icon: Store },
  { href: "/perfil", label: "Perfil", icon: UserRound },
];
