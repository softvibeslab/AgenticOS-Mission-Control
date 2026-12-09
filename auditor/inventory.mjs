#!/usr/bin/env node
// Auditor de AgenticOS: inventario solo-lectura de todos los codebases/assets del repo.
// Uso: node auditor/inventory.mjs [--check]
//   --check  regenera en memoria y falla (exit 1) si difiere de lo publicado en generated/.
// Nunca lee valores de .env*: solo cuenta archivos y tamaños. Escribe solo en auditor/generated/.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, lstatSync, existsSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = dirname(scriptDir);
const outDir = join(scriptDir, "generated");
const checkOnly = process.argv.includes("--check");

const config = JSON.parse(readFileSync(join(scriptDir, "candidates.json"), "utf8"));
const SKIP_DIRS = new Set([".git", "node_modules", ".next"]);
const GENERATED_REL = "auditor/generated";

const toPosix = (p) => p.split(sep).join("/");
const relOf = (abs) => toPosix(relative(repoRoot, abs));
const isSkippedFile = (name) => name === ".env" || name.startsWith(".env.");

function walk(dirAbs, acc = []) {
  for (const entry of readdirSync(dirAbs)) {
    const abs = join(dirAbs, entry);
    const st = lstatSync(abs);
    const rel = relOf(abs);
    if (st.isDirectory()) {
      if (SKIP_DIRS.has(entry)) continue;
      if (rel === GENERATED_REL) continue;
      walk(abs, acc);
    } else if (st.isFile()) {
      if (isSkippedFile(entry)) continue;
      acc.push({ rel, size: st.size });
    }
  }
  return acc;
}

const MARKERS = [
  { kind: "package.json", test: (n) => n === "package.json" },
  { kind: "compose", test: (n) => /^(docker-)?compose\..*\.ya?ml$/.test(n) },
  { kind: "requirements.txt", test: (n) => n === "requirements.txt" },
  { kind: "index.html", test: (n) => n === "index.html" },
];

function extOf(rel) {
  const base = rel.split("/").pop();
  const i = base.lastIndexOf(".");
  return i > 0 ? base.slice(i).toLowerCase() : "(sin extensión)";
}

function humanBytes(n) {
  if (n < 1024) return `${n} B`;
  const units = ["KB", "MB", "GB"];
  let v = n / 1024;
  let u = 0;
  while (v >= 1024 && u < units.length - 1) { v /= 1024; u++; }
  return `${v.toFixed(1)} ${units[u]}`;
}

function under(rel, candPath) {
  if (candPath === ".") return !rel.includes("/");
  return rel === candPath || rel.startsWith(`${candPath}/`);
}

function packageScripts(rel) {
  try {
    const j = JSON.parse(readFileSync(join(repoRoot, rel), "utf8"));
    return Object.keys(j.scripts ?? {}).sort();
  } catch {
    return ["(package.json ilegible)"];
  }
}

const allFiles = walk(repoRoot).sort((a, b) => a.rel.localeCompare(b.rel));
const markers = [];
for (const f of allFiles) {
  const name = f.rel.split("/").pop();
  for (const m of MARKERS) if (m.test(name)) markers.push({ kind: m.kind, path: f.rel });
}
markers.sort((a, b) => a.path.localeCompare(b.path));

function isCovered(markerPath) {
  return config.candidatos.some((c) => under(markerPath, c.path));
}
const uncovered = markers.filter((m) => !isCovered(m.path));

const TEST_RE = /(^|\/)(tests?|__tests__)(\/|$)|\.(test|spec)\./;

const candidates = config.candidatos.map((c) => {
  const files = allFiles.filter((f) => under(f.rel, c.path));
  const extCounts = {};
  for (const f of files) extCounts[extOf(f.rel)] = (extCounts[extOf(f.rel)] ?? 0) + 1;
  const topExt = Object.entries(extCounts).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const entrypoints = files.filter((f) => f.rel.endsWith("index.html")).map((f) => f.rel);
  const packages = files
    .filter((f) => f.rel.endsWith("package.json"))
    .map((f) => ({ path: f.rel, scripts: packageScripts(f.rel) }));
  const composes = files.filter((f) => /^(docker-)?compose\..*\.ya?ml$/.test(f.rel.split("/").pop())).map((f) => f.rel);
  const requirements = files.filter((f) => f.rel.endsWith("requirements.txt")).map((f) => f.rel);
  return {
    id: c.id,
    path: c.path,
    tipo: c.tipo,
    parent: c.parent ?? null,
    recomendacion: c.recomendacion,
    nota: c.nota,
    existe: c.path === "." ? true : existsSync(join(repoRoot, c.path)),
    archivos: files.length,
    bytes: files.reduce((s, f) => s + f.size, 0),
    html: files.filter((f) => f.rel.endsWith(".html")).length,
    markdown: files.filter((f) => f.rel.endsWith(".md")).length,
    tests: files.filter((f) => TEST_RE.test(f.rel)).length,
    extensionesTop: Object.fromEntries(topExt),
    entrypointsIndexHtml: entrypoints.slice(0, 20),
    entrypointsIndexHtmlTotal: entrypoints.length,
    paquetesNode: packages,
    compose: composes,
    requirementsTxt: requirements,
  };
}).sort((a, b) => a.path.localeCompare(b.path));

const byTipo = {};
for (const c of candidates) byTipo[c.tipo] = (byTipo[c.tipo] ?? 0) + 1;

const inventory = {
  generadoPor: "auditor/inventory.mjs",
  nota: "Inventario mecánico (conteos/tamaños/marcadores). La clasificación y recomendación vienen de candidates.json y son hipótesis a decidir, no hechos.",
  exclusiones: [...config.exclusiones, ".env* (nunca leídos)"],
  resumen: {
    candidatos: candidates.length,
    archivosTotalesRepo: allFiles.length,
    porTipo: Object.fromEntries(Object.entries(byTipo).sort()),
    marcadoresTotales: markers.length,
    marcadoresFueraDeCandidato: uncovered.length,
  },
  candidatos: candidates,
  marcadoresFueraDeCandidato: uncovered,
};

function mdTable(rows) {
  return rows.join("\n");
}

function renderMd(inv) {
  const lines = [];
  lines.push("# Inventario de codebases y assets — AgenticOS", "");
  lines.push("> Generado por `auditor/inventory.mjs` desde `auditor/candidates.json`. No editar a mano: correr `node auditor/inventory.mjs`.", "");
  lines.push("## Resumen", "");
  lines.push(`- Candidatos: **${inv.resumen.candidatos}**`);
  lines.push(`- Archivos en repo (sin .git/node_modules/.next/.env): **${inv.resumen.archivosTotalesRepo}**`);
  lines.push(`- Marcadores (package.json/compose/requirements/index.html): **${inv.resumen.marcadoresTotales}**`);
  lines.push(`- Marcadores fuera de todo candidato: **${inv.resumen.marcadoresFueraDeCandidato}**`);
  lines.push(`- Por tipo: ${Object.entries(inv.resumen.porTipo).map(([k, v]) => `${k}=${v}`).join(", ")}`, "");
  lines.push("## Tabla de candidatos", "");
  lines.push("| id | path | tipo | archivos | tamaño | html | tests | recomendación (hipótesis) |");
  lines.push("|---|---|---|---:|---:|---:|---:|---|");
  for (const c of inv.candidatos) {
    lines.push(`| ${c.id} | \`${c.path}\` | ${c.tipo} | ${c.archivos} | ${humanBytes(c.bytes)} | ${c.html} | ${c.tests} | ${c.recomendacion} |`);
  }
  lines.push("", "## Detalle por candidato", "");
  for (const c of inv.candidatos) {
    lines.push(`### ${c.id} — \`${c.path}\``, "");
    lines.push(`- Tipo: ${c.tipo}${c.parent ? ` (dentro de \`${c.parent}\`)` : ""} · Recomendación: **${c.recomendacion}**`);
    lines.push(`- Nota: ${c.nota}`);
    lines.push(`- Archivos: ${c.archivos} · Tamaño: ${humanBytes(c.bytes)} · HTML: ${c.html} · Markdown: ${c.markdown} · Tests (heurística): ${c.tests}`);
    lines.push(`- Extensiones top: ${Object.entries(c.extensionesTop).map(([k, v]) => `${k}×${v}`).join(", ")}`);
    if (c.entrypointsIndexHtmlTotal) lines.push(`- index.html: ${c.entrypointsIndexHtmlTotal} (${c.entrypointsIndexHtml.join(", ")})`);
    for (const p of c.paquetesNode) lines.push(`- Node \`${p.path}\` scripts: ${p.scripts.join(", ") || "(sin scripts)"}`);
    if (c.compose.length) lines.push(`- Compose: ${c.compose.join(", ")}`);
    if (c.requirementsTxt.length) lines.push(`- requirements.txt: ${c.requirementsTxt.join(", ")}`);
    lines.push("");
  }
  lines.push("## Marcadores fuera de candidato", "");
  if (inv.marcadoresFueraDeCandidato.length === 0) {
    lines.push("Ninguno: todo marcador real del repo cae dentro de la taxonomía curada. Si aparece algo aquí tras correr el auditor, falta un candidato en `candidates.json`.");
  } else {
    for (const m of inv.marcadoresFueraDeCandidato) lines.push(`- ${m.kind}: \`${m.path}\``);
  }
  lines.push("", "## Decisiones pendientes (no resueltas por este inventario)", "",
    "1. **Duplicados `brand-kit*`**: elegir copia canónica y consolidar las otras tres.",
    "2. **Solapamiento de dashboards**: `catalogo/dashboard`, `dashboard/` y `marketing/dashboard` — decidir cuál es el operativo.",
    "3. **Carpetas sueltas debiles**: `agentlab/`, `muse/`, `scripts/`, `content/` — absorber o archivar con inventario por archivo.",
    "4. **Sitio vivo**: ¿`agenticos-club/site` sigue publicado o lo reemplazó `App/web`?",
    "5. **Marca fragmentada**: `brandbook/` vs `branding-hub/` vs `assets/` vs kit canónico.",
    "");
  return lines.join("\n") + "\n";
}

const jsonText = JSON.stringify(inventory, null, 2) + "\n";
const mdText = renderMd(inventory);
const jsonPath = join(outDir, "inventory.json");
const mdPath = join(outDir, "INVENTARIO.md");

if (checkOnly) {
  const sameJson = existsSync(jsonPath) && readFileSync(jsonPath, "utf8") === jsonText;
  const sameMd = existsSync(mdPath) && readFileSync(mdPath, "utf8") === mdText;
  if (!sameJson || !sameMd) {
    console.error("CHECK FALLA: generated/ no coincide con el estado actual del repo. Correr: node auditor/inventory.mjs");
    process.exit(1);
  }
  console.log("CHECK OK: generated/ coincide con el repo actual.");
} else {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(jsonPath, jsonText);
  writeFileSync(mdPath, mdText);
  console.log(`Inventario: ${candidates.length} candidatos, ${allFiles.length} archivos, ${markers.length} marcadores, ${uncovered.length} fuera de candidato.`);
  console.log(`Escrito: ${relOf(jsonPath)} y ${relOf(mdPath)}`);
}
