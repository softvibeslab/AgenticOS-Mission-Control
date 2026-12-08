import type { Metadata } from "next";
import { requireSession } from "@/lib/session";
import { memberContext } from "@/lib/member-context";
import { OnboardingForm } from "./OnboardingForm";

export const metadata: Metadata = { title: "Cuéntame tu proyecto" };
export default async function OnboardingPage() {
  const { user } = await requireSession();
  return <OnboardingForm key={user.id} accountId={user.id} initial={memberContext.read(user.id)} />;
}
