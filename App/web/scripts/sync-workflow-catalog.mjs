import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("../../../catalogo/catalogo.json", import.meta.url));
const destination = fileURLToPath(new URL("../src/generated/workflow-catalog.json", import.meta.url));
const sourceLabel = "../../catalogo/catalogo.json";
const generator = "scripts/sync-workflow-catalog.mjs";
const check = process.argv.slice(2).includes("--check");
const sha256 = (value) => createHash("sha256").update(value).digest("hex");

function fail(message) { throw new Error(message); }
function object(value) { return !!value && typeof value === "object" && !Array.isArray(value); }
function text(value, field, max = 8000) {
  if (typeof value !== "string" || !value.trim() || value.length > max || value.includes("\u0000")) fail(`Campo inválido: ${field}.`);
  return value;
}
function parseJson(raw, label) {
  try { return JSON.parse(raw); }
  catch { fail(`${label} no contiene JSON válido.`); }
}

function projectFicha(value) {
  if (!object(value) || !/^(wf|ec)-[A-Za-z0-9_-]+$/.test(value.id) || value.estado !== "publicado") fail("Ficha de workflow inválida.");
  if (!Number.isInteger(value.nivel) || value.nivel < 1 || value.nivel > 4) fail(`Nivel inválido en ${value.id}.`);
  if (!Array.isArray(value.apps) || !value.apps.every((app) => typeof app === "string" && app.length > 0 && app.length <= 100)) fail(`Apps inválidas en ${value.id}.`);
  return {
    id: text(value.id, "id", 160),
    nombre: text(value.nombre, `${value.id}.nombre`, 160),
    resultado: text(value.resultado, `${value.id}.resultado`, 4000),
    nivel: value.nivel,
    apps: [...value.apps],
    estado: "publicado",
    cuerpo_md: text(value.cuerpo_md, `${value.id}.cuerpo_md`),
  };
}
function uniqueFichas(values) {
  const ids = new Set();
  return values.map((value) => {
    const ficha = projectFicha(value);
    if (ids.has(ficha.id)) fail(`Ficha duplicada: ${ficha.id}.`);
    ids.add(ficha.id);
    return ficha;
  });
}
function payloadFromCanonical(data) {
  if (!object(data) || !Array.isArray(data.fichas)) fail("El catálogo canónico no tiene una lista de fichas válida.");
  for (const ficha of data.fichas) {
    if (!object(ficha) || typeof ficha.id !== "string" || typeof ficha.estado !== "string") fail("El catálogo canónico contiene una ficha inválida.");
  }
  return {
    version_catalogo: text(data.version_catalogo, "version_catalogo", 100),
    fichas: uniqueFichas(data.fichas.filter((ficha) => /^(wf|ec)-/.test(ficha.id) && ficha.estado === "publicado")),
  };
}
function snapshotFromCanonical(raw) {
  const payload = payloadFromCanonical(parseJson(raw, "El catálogo canónico"));
  return {
    schemaVersion: 1,
    generatedBy: generator,
    source: sourceLabel,
    sourceSha256: sha256(raw),
    snapshotSha256: sha256(JSON.stringify(payload)),
    ...payload,
  };
}
function validateSnapshot(raw) {
  const data = parseJson(raw, "El snapshot de workflows");
  if (!object(data) || data.schemaVersion !== 1 || data.generatedBy !== generator || data.source !== sourceLabel ||
    typeof data.sourceSha256 !== "string" || !/^[a-f0-9]{64}$/.test(data.sourceSha256) ||
    typeof data.snapshotSha256 !== "string" || !/^[a-f0-9]{64}$/.test(data.snapshotSha256) || !Array.isArray(data.fichas)) {
    fail("El snapshot de workflows tiene estructura o procedencia inválida. Regénéralo desde el catálogo canónico.");
  }
  const payload = { version_catalogo: text(data.version_catalogo, "version_catalogo", 100), fichas: uniqueFichas(data.fichas) };
  if (data.snapshotSha256 !== sha256(JSON.stringify(payload))) fail("El snapshot de workflows no coincide con su checksum. Regénéralo desde el catálogo canónico.");
  return data;
}

async function main() {
  if (process.argv.slice(2).some((argument) => argument !== "--check")) fail("Uso: node scripts/sync-workflow-catalog.mjs [--check]");
  let canonical;
  try { canonical = await readFile(source, "utf8"); }
  catch (error) { if (error.code !== "ENOENT") throw error; }

  if (canonical === undefined) {
    // Standalone Docker contexts deliberately contain only App/web. A generated,
    // checked snapshot is required; never substitute an empty or mock catalog.
    let snapshot;
    try { snapshot = validateSnapshot(await readFile(destination, "utf8")); }
    catch (error) {
      if (error.code === "ENOENT") fail("Faltan el catálogo canónico y su snapshot. Ejecuta este script desde el repositorio completo antes de empaquetar App/web.");
      throw error;
    }
    console.log(`Catálogo canónico no incluido en este paquete: snapshot portable validado (${snapshot.fichas.length} plantillas, v${snapshot.version_catalogo}). SHA de origen: ${snapshot.sourceSha256.slice(0, 12)}. No se pudo comparar con el origen ausente.`);
    return;
  }

  // A present but malformed source must fail; stale snapshots cannot hide it.
  const snapshot = snapshotFromCanonical(canonical);
  const serialized = `${JSON.stringify(snapshot, null, 2)}\n`;
  if (check) {
    let current;
    try { current = await readFile(destination, "utf8"); }
    catch (error) { if (error.code === "ENOENT") fail("Falta el snapshot de workflows. Ejecuta node scripts/sync-workflow-catalog.mjs."); throw error; }
    validateSnapshot(current);
    if (current !== serialized) fail("El snapshot de workflows está desactualizado. Ejecuta node scripts/sync-workflow-catalog.mjs.");
    console.log(`Snapshot de workflows consistente con el catálogo canónico (${snapshot.fichas.length} plantillas, v${snapshot.version_catalogo}).`);
    return;
  }
  await mkdir(path.dirname(destination), { recursive: true });
  const temporary = `${destination}.${process.pid}.tmp`;
  await writeFile(temporary, serialized);
  await rename(temporary, destination);
  console.log(`Snapshot de workflows generado desde el catálogo canónico (${snapshot.fichas.length} plantillas, v${snapshot.version_catalogo}).`);
}

main().catch((error) => { console.error(`Catálogo de workflows: ${error.message}`); process.exitCode = 1; });
