import type { Metadata } from "next";
import { PublicHeader, PublicFooter } from "@/components/site/PublicChrome";
import { InstallHelp } from "./InstallHelp";
export const metadata: Metadata = { title: "Instalar AgenticOS" };
export default function InstallPage() {
  return <><PublicHeader /><main className="mx-auto min-h-[70vh] max-w-4xl px-4 py-10 sm:px-6"><InstallHelp /></main><PublicFooter /></>;
}
