# Auditor de AgenticOS

Proyecto separado que inventaría **todos** los codebases y assets del repo — no solo tres rutas — y clasifica cada uno para decidir qué se mantiene, qué se consolida y qué se archiva.

La recomendación por candidato es una **hipótesis del auditor**, no una decisión: las decisiones se registran aparte (ver `wiki/PiAgenticos/06-decisiones-y-trazabilidad.md`).

## Uso

```bash
node auditor/inventory.mjs            # regenera auditor/generated/
node auditor/inventory.mjs --check    # falla si generated/ quedó stale vs el repo
# o, desde esta carpeta:
npm run inventory
npm run check
```

Sin dependencias: solo Node ≥ 18 (stdlib).

## Qué hace

1. Recorre el repo excluyendo `.git`, `node_modules`, `.next`, `auditor/generated/` y **cualquier `.env*` (nunca se lee su contenido; ni siquiera se cuentan)**.
2. Calcula por candidato: archivos, tamaño, HTML/Markdown, heurística de tests, extensiones top, `index.html` entrypoints, `package.json` (solo nombres de scripts), compose y `requirements.txt`.
3. Cruza la taxonomía curada ([`candidates.json`](./candidates.json)) contra los marcadores reales (`package.json`, `compose*`, `requirements.txt`, `index.html`) y reporta cualquier marcador **fuera de todo candidato**. Si esa lista deja de estar vacía, falta un candidato: el auditor no inventa rutas, las exige.
4. Escribe `generated/inventory.json` (máquina) y `generated/INVENTARIO.md` (humano). Solo escribe dentro de `auditor/generated/`.

## Estructura

- `inventory.mjs` — motor del inventario (solo lectura fuera de `generated/`).
- `candidates.json` — taxonomía curada (hipótesis, no decisiones).
- `generated/` — salida regenerable (`inventory.json`, `INVENTARIO.md`).
- [`audits/AUDIT.md`](./audits/AUDIT.md) — auditoría profunda: duplicados medidos, dashboards, seguridad (hallazgos S-1…S-4) y decisiones con evidencia.

## Alcance (todo, clasificado)

| Grupo | Candidatos |
|---|---|
| Producto | `App/web` (canónica), `App/muse-bridge` (prototipo bloqueado P0) |
| Datos | `catalogo/` (fuente de verdad, 41 fichas) |
| Dashboards | `catalogo/dashboard`, `dashboard/`, `marketing/dashboard` — solapamiento a resolver |
| Sitio | `agenticos-club/site` + propuestas/respaldo en `agenticos-club/` |
| Marca | `brand-kit` + duplicados `brand-kit 2/3/4`, `brandbook`, `branding-hub`, `assets` |
| Diseño/entregables | `App/design`, `App/.archify`, `App/entregables`, `entregables/` |
| Contenido | `marketing/`, `content/` |
| Docs/investigación | `wiki/`, `research/`, `App/manuales`, archivos de raíz |
| Sueltos a revisar | `agentlab/`, `muse/`, `scripts/` |

## Qué NO hace

- No modifica, mueve ni borra nada fuera de `auditor/generated/`.
- No lee secretos ni valores de entorno; de cada `package.json` solo toma los nombres de scripts.
- No declara nada “publicado” o “vivo” sin verificar despliegue: el estado de publicación se afirma en la nota curada con su fuente, y las dudas quedan como decisiones pendientes.

## Mantener el inventario al día

Cuando nazca una carpeta nueva con `package.json`/`compose`/`index.html`, correr el auditor: o aparece clasificada en `candidates.json`, o salta en “Marcadores fuera de candidato”. Nunca al revés: ningún marcador real puede quedar invisible.
