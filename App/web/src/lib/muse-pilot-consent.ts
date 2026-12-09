import "server-only";
import { db } from "./db";
import { migrateMusePilotConsent, musePilotConsentStore } from "./muse-pilot-consent-store";

migrateMusePilotConsent(db);
export const musePilotConsent = musePilotConsentStore(db);
