import "server-only";
import { db } from "./db";
import { migrateWorkflows, workflowStore } from "./workflow-store";

// Idempotent initialization also covers existing installs before their next migration run.
migrateWorkflows(db);
export const memberWorkflows = workflowStore(db);
