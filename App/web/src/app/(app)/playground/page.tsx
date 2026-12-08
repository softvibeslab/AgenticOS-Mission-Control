import type { Metadata } from "next";
import { WorkflowHome } from "@/components/playground/WorkflowHome";
import { requireSession } from "@/lib/session";
import { memberWorkflows } from "@/lib/member-workflows";
import { getWorkflowTemplates } from "@/lib/workflow-templates";
import type { Workflow } from "@/lib/workflow-schema";

export const metadata: Metadata = { title: "Playground · AgenticOS" };

export default async function PlaygroundPage() {
  const session = await requireSession();
  let workflows: Workflow[] = [];
  let loadError = false;
  try {
    workflows = memberWorkflows.list(session.user.id);
  } catch {
    loadError = true;
  }
  return <WorkflowHome workflows={workflows} templates={getWorkflowTemplates()} loadError={loadError} />;
}
