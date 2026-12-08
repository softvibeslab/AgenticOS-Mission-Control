import { notFound } from "next/navigation";
import { requireSession } from "@/lib/session";
import { memberWorkflows } from "@/lib/member-workflows";
import { WorkflowEditor } from "@/components/playground/WorkflowEditor";

export default async function WorkflowPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await requireSession();
  const { id } = await params;
  const workflow = memberWorkflows.read(session.user.id, id);
  if (!workflow) notFound();
  const { nombre, descripcion, origen_ficha, trigger, nodes, edges } = workflow;
  return <WorkflowEditor key={id} accountId={session.user.id} initialDraft={{ nombre, descripcion, origen_ficha, trigger, nodes, edges }} initialWorkflow={workflow} />;
}
