#!/usr/bin/env python3
"""Build del catálogo AgenticOS.

Lee las fichas markdown (frontmatter YAML simple), valida campos mínimos y genera:
  - CATALOGO.md  (índice legible)
  - catalogo.json (contrato de datos para app / Hermes / dashboard)

Sin dependencias externas: parser de frontmatter propio (subconjunto de YAML:
escalares, listas inline [a, b], listas con guiones y bloques > / |).
Uso:  python3 scripts/build_catalogo.py
"""
import json
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FICHA_DIRS = ["fichas", "gaps", "casos-exito", "activos", "integraciones"]
REQUIRED = ["id", "tipo", "nombre", "nivel", "mundo", "problema", "resultado",
            "tiempo_valor", "apps", "requisitos", "canal", "plan",
            "metricas_exito", "version", "estado"]
NIVELES = {1: "Curioso", 2: "Con contexto", 3: "Autónomo", 4: "Ecosistema"}
TIPOS = ["plantilla", "workflow", "integracion", "gap", "caso_exito", "activo"]


def parse_scalar(v: str):
    v = v.strip()
    if v.startswith('"') and v.endswith('"') or v.startswith("'") and v.endswith("'"):
        return v[1:-1]
    if re.fullmatch(r"-?\d+", v):
        return int(v)
    return v


def parse_inline_list(v: str):
    inner = v.strip()[1:-1].strip()
    if not inner:
        return []
    return [parse_scalar(x) for x in inner.split(",")]


def parse_frontmatter(text: str):
    m = re.match(r"^---\n(.*?)\n---\n?", text, re.S)
    if not m:
        return None, text
    fm, body = m.group(1), text[m.end():]
    data, lines, i = {}, fm.split("\n"), 0
    while i < len(lines):
        line = lines[i]
        i += 1
        if not line.strip() or line.strip().startswith("#"):
            continue
        key, _, rest = line.partition(":")
        key, rest = key.strip(), rest.strip()
        if rest in (">", "|", ">-", "|-"):
            block = []
            while i < len(lines) and (lines[i].startswith("  ") or not lines[i].strip()):
                block.append(lines[i].strip())
                i += 1
            data[key] = " ".join(b for b in block if b)
        elif rest.startswith("["):
            data[key] = parse_inline_list(rest)
        elif rest == "":
            items = []
            while i < len(lines) and lines[i].strip().startswith("- "):
                items.append(parse_scalar(lines[i].strip()[2:]))
                i += 1
            data[key] = items
        else:
            data[key] = parse_scalar(rest)
    return data, body


def collect():
    fichas, errors = [], []
    for d in FICHA_DIRS:
        base = ROOT / d
        if not base.exists():
            continue
        for p in sorted(base.rglob("*.md")):
            text = p.read_text(encoding="utf-8")
            data, body = parse_frontmatter(text)
            rel = str(p.relative_to(ROOT))
            if data is None:
                errors.append(f"{rel}: sin frontmatter")
                continue
            missing = [k for k in REQUIRED if k not in data]
            if missing:
                errors.append(f"{rel}: faltan campos {missing}")
            if data.get("tipo") not in TIPOS:
                errors.append(f"{rel}: tipo inválido {data.get('tipo')!r}")
            if data.get("apps") and not data.get("alternativa_sin_conexion"):
                errors.append(f"{rel}: tiene apps pero falta alternativa_sin_conexion (regla SPEC-09)")
            data["_archivo"] = rel
            data["_cuerpo_md"] = body.strip()
            fichas.append(data)
    ids = [f.get("id") for f in fichas]
    for dup in {x for x in ids if ids.count(x) > 1}:
        errors.append(f"id duplicado: {dup}")
    return fichas, errors


def build_index(fichas):
    out = ["# Catálogo AgenticOS — índice generado",
           "",
           f"Generado: {date.today().isoformat()} · Fichas: {len(fichas)} · No editar a mano (`python3 scripts/build_catalogo.py`)",
           ""]
    for nivel in (1, 2, 3, 4):
        grupo = [f for f in fichas if f.get("nivel") == nivel and f.get("tipo") != "gap"]
        if not grupo:
            continue
        out.append(f"## Nivel {nivel} — {NIVELES[nivel]}")
        out.append("")
        out.append("| id | tipo | ficha | mundo | apps | plan | estado |")
        out.append("|---|---|---|---|---|---|---|")
        for f in sorted(grupo, key=lambda x: x.get("id", "")):
            apps = ", ".join(f.get("apps") or []) or "—"
            out.append(f"| {f['id']} | {f['tipo']} | [{f['nombre']}]({f['_archivo']}) | {f.get('mundo','')} | {apps} | {f.get('plan','')} | {f.get('estado','')} |")
        out.append("")
    gaps = [f for f in fichas if f.get("tipo") == "gap"]
    if gaps:
        out.append("## Gaps")
        out.append("")
        out.append("| id | gap | cierra con |")
        out.append("|---|---|---|")
        for f in sorted(gaps, key=lambda x: x.get("id", "")):
            out.append(f"| {f['id']} | [{f['nombre']}]({f['_archivo']}) | {', '.join(f.get('cierra_con') or [])} |")
        out.append("")
    return "\n".join(out) + "\n"


def main():
    fichas, errors = collect()
    if errors:
        print("ERRORES DE VALIDACIÓN:", file=sys.stderr)
        for e in errors:
            print(f"  - {e}", file=sys.stderr)
        sys.exit(1)
    (ROOT / "CATALOGO.md").write_text(build_index(fichas), encoding="utf-8")
    export = {
        "generado": date.today().isoformat(),
        "version_catalogo": "1.0.0",
        "niveles": NIVELES,
        "fichas": [{k: v for k, v in f.items() if k != "_cuerpo_md"} | {"cuerpo_md": f["_cuerpo_md"]} for f in fichas],
    }
    (ROOT / "catalogo.json").write_text(json.dumps(export, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"OK · {len(fichas)} fichas → CATALOGO.md + catalogo.json")


if __name__ == "__main__":
    main()
