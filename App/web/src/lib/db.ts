import "server-only";
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

/**
 * Local development database (SQLite). Production target per spec: PostgreSQL with
 * forced Row-Level Security and tenant_id on every table. Keep this file out of Git.
 */
const file = process.env.DATABASE_FILE ?? path.join(process.cwd(), ".data", "agenticos.db");
fs.mkdirSync(path.dirname(file), { recursive: true });

const globalForDb = globalThis as unknown as { __agenticosDb?: Database.Database };

export const db = globalForDb.__agenticosDb ?? new Database(file);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

if (process.env.NODE_ENV !== "production") globalForDb.__agenticosDb = db;
