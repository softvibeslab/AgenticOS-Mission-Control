import "server-only";
import { db } from "./db";
import { migrateMuseLinks, museLinkStore } from "./muse-link-store";

migrateMuseLinks(db);
export const museLinks = museLinkStore(db);
