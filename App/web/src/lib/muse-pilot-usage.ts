import "server-only";
import { db } from "./db";
import { migrateMusePilotUsage, musePilotUsageStore } from "./muse-pilot-usage-store";

migrateMusePilotUsage(db);
export const musePilotUsage = musePilotUsageStore(db);
