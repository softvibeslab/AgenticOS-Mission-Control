import { getSession } from "@/lib/session";
import { memberWorkflows } from "@/lib/member-workflows";
import { checkWorkflowWrite, readWorkflowBody, workflowError, workflowJson } from "@/lib/workflow-http";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const session = await getSession();
  if (!session) return workflowJson({ error: "Inicia sesión para ver tus flujos." }, 401);
  try { return workflowJson({ workflows: memberWorkflows.list(session.user.id) }); }
  catch (error) { return workflowError(error); }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) return workflowJson({ error: "Tu sesión terminó. Inicia sesión de nuevo; conserva tus cambios." }, 401);
  try {
    checkWorkflowWrite(request, session.user.id, process.env.BETTER_AUTH_URL);
    const { draft } = await readWorkflowBody(request, "create");
    return workflowJson({ workflow: memberWorkflows.create(session.user.id, draft) }, 201);
  } catch (error) { return workflowError(error); }
}
