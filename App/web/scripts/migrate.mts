/**
 * Creates/updates the Better Auth tables in the local SQLite database.
 * Usage: pnpm db:migrate
 */
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { betterAuth } from "better-auth";
import { magicLink } from "better-auth/plugins/magic-link";
import { getMigrations } from "better-auth/db/migration";
import { migrateContext } from "../src/lib/context-store.ts";
import { migrateWorkflows } from "../src/lib/workflow-store.ts";
import { migrateMuseLinks } from "../src/lib/muse-link-store.ts";
import { migrateMusePilotConsent } from "../src/lib/muse-pilot-consent-store.ts";
import { migrateMusePilotUsage } from "../src/lib/muse-pilot-usage-store.ts";

const file = process.env.DATABASE_FILE ?? path.join(process.cwd(), ".data", "agenticos.db");
fs.mkdirSync(path.dirname(file), { recursive: true });

// Must mirror the schema-affecting options of src/lib/auth.ts (plugins that add tables/fields).
const database = new Database(file);
database.pragma("foreign_keys = ON");
const auth = betterAuth({
  database,
  secret: process.env.BETTER_AUTH_SECRET ?? "migration-only-secret-not-used-at-runtime",
  plugins: [magicLink({ sendMagicLink: async () => {} })],
});

const { toBeCreated, toBeAdded, runMigrations } = await getMigrations(auth.options);
console.log(
  "Tablas por crear:",
  toBeCreated.map((t) => t.table),
  "| Campos por agregar:",
  toBeAdded.map((t) => t.table),
);
await runMigrations();
migrateContext(database);
migrateWorkflows(database);
migrateMuseLinks(database);
migrateMusePilotConsent(database);
migrateMusePilotUsage(database);
database.close();
console.log(`Migración aplicada en ${file}`);
