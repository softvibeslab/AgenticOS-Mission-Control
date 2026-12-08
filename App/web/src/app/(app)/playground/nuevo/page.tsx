import { notFound } from "next/navigation";
import { requireSession } from "@/lib/session";
import { blankWorkflow } from "@/lib/workflow-schema";
import { getWorkflowTemplate, templateToDraft } from "@/lib/workflow-templates";
import { WorkflowEditor } from "@/components/playground/WorkflowEditor";

export default async function NewWorkflowPage({ searchParams }: { searchParams: Promise<{ plantilla?: string }> }) {
  const session = await requireSession();
  const { plantilla } = await searchParams;
  const template = plantilla ? getWorkflowTemplate(plantilla) : undefined;
  if (plantilla && !template) notFound();
  return <WorkflowEditor key={plantilla ?? "new"} accountId={session.user.id} initialDraft={template ? templateToDraft(template) : blankWorkflow()} />;
}
