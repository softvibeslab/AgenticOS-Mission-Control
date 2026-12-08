import { getSession } from "@/lib/session";
import { memberWorkflows } from "@/lib/member-workflows";
import { checkWorkflowWrite, readWorkflowBody, workflowError, workflowJson } from "@/lib/workflow-http";
import { WorkflowNotFoundError } from "@/lib/workflow-store";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const session = await getSession();
  if (!session) return workflowJson({ error: "Inicia sesión para ver tus flujos." }, 401);
  try {
    const { id } = await params;
    const workflow = memberWorkflows.read(session.user.id, id);
    if (!workflow) throw new WorkflowNotFoundError("No encontramos este flujo en tu cuenta.");
    return workflowJson({ workflow });
  } catch (error) { return workflowError(error); }
}

export async function PUT(request: Request, { params }: Context) {
  const session = await getSession();
  if (!session) return workflowJson({ error: "Tu sesión terminó. Inicia sesión de nuevo; conserva tus cambios." }, 401);
  try {
    checkWorkflowWrite(request, session.user.id, process.env.BETTER_AUTH_URL);
    const { id } = await params;
    if (!memberWorkflows.read(session.user.id, id)) throw new WorkflowNotFoundError("No encontramos este flujo en tu cuenta.");
    const { draft, version } = await readWorkflowBody(request, "update");
    return workflowJson({ workflow: memberWorkflows.update(session.user.id, id, version, draft) });
  } catch (error) { return workflowError(error); }
}
