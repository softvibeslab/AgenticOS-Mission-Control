import "server-only";
import { db } from "./db";
import { contextStore } from "./context-store";

export const memberContext = contextStore(db);
