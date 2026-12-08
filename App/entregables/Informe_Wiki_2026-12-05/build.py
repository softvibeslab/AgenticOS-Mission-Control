#!/usr/bin/env python3
"""Build a self-contained HTML dashboard and matching Markdown report (stdlib only)."""
from pathlib import Path
import base64
import json

ROOT = Path(__file__).resolve().parent
APP = ROOT.parent.parent / "web"

def report_markdown(data):
    out = ["# " + data["meta"]["title"], "", "Corte: " + data["meta"]["dateLabel"], "", data["meta"]["state"], "", data["meta"]["scope"], "", "> " + data["meta"]["snapshotNote"], "", "## Resumen ejecutivo", ""]
    labels = {"achieved": "Qué se logró", "gap": "Qué falta", "recommendation": "Qué sigue", "parallel": "En paralelo", "notMeasured": "Lo que no se ha medido"}
    for key, title in labels.items():
        out += ["### " + title, "", data["summary"][key], ""]
    out += ["## Hitos del desarrollo", ""]
    for item in data["milestones"]:
        out += ["### " + item["title"], "", item["text"], "", "Fuente: " + item["source"], ""]
    out += ["## Inventario de capacidades", "", "Los estados son por capacidad y tienen límites; no representan un porcentaje de avance global.", ""]
    for item in data["inventory"]:
        out += [f'### {item["id"]} · {item["name"]}', "", f'Estado: **{item["status"]}** · Área: {item["area"]}', "", item["detail"], "", "**Límite:** " + item["limit"], "", "Fuentes: " + ", ".join(item["sources"]), ""]
    out += ["## Próximos pasos", "", "Orden recomendado, no calendario comprometido. Solo la asignación de Chris está confirmada en ClickUp; los demás responsables son propuestas o están por confirmar.", ""]
    for item in data["roadmap"]:
        out += [f'### {item["id"]} · {item["title"]}', "", f'Fase: {item["phase"]} · Estado: {item["status"]}', "", "Responsable: " + item["owner"], "", "Dependencia: " + item["dependency"], "", "**Entrega:** " + item["deliverable"], "", "**Terminado cuando:** " + item["done"], ""]
        if item.get("url"):
            out += ["Tarea: " + item["url"], ""]
    out += ["## Wiki", ""]
    for item in data["wiki"]:
        out += [f'### {item["id"]} · {item["title"]}', "", "Categoría: " + item["category"], "", item["summary"], ""]
        for paragraph in item.get("paragraphs", []):
            out += [paragraph, ""]
        out += ["- " + bullet for bullet in item.get("bullets", [])]
        if item.get("code"):
            out += ["", "```sh", item["code"], "```"]
        out += ["", "Fuentes: " + ", ".join(item["sources"]), ""]
    out += ["## Evidencias y límites de verificación", ""]
    for item in data["checks"]:
        out += [f'- **{item["name"]}: {item["result"]}.** {item["detail"]} [{item["source"]}]']
    out += ["", "## Riesgos y decisiones", ""]
    for item in data["risks"]:
        out += ["### " + item["title"], "", item["text"], "", "**Acción:** " + item["action"], ""]
    out += ["## Fuentes", "", "Las rutas son referencias dentro del repositorio, no enlaces a archivos públicos. La especificación describe intención, no acredita implementación.", ""]
    for item in data["sources"]:
        out += [f'### {item["id"]} · {item["title"]}', "", "`" + item["path"] + "`", "", item["note"], ""]
        if item.get("url"):
            out += [item["url"], ""]
    return "\n".join(out)

def main():
    data = json.loads((ROOT / "contenido.json").read_text())
    source_ids = {s["id"] for s in data["sources"]}
    assert len(source_ids) == len(data["sources"]), "Duplicate sources"
    for collection in ["inventory", "wiki", "roadmap"]:
        ids = [item["id"] for item in data[collection]]
        assert len(set(ids)) == len(ids), f"Duplicate IDs: {collection}"
        for item in data[collection]:
            assert set(item.get("sources", [])) <= source_ids, f"Unknown source: {item['id']}"
    assert all(item["source"] in source_ids for item in data["checks"] + data["milestones"])
    markdown = report_markdown(data)
    template = (ROOT / "dashboard.template.html").read_text()
    replacements = {
        "__REPORT_DATA__": json.dumps(data, ensure_ascii=False).replace("<", "\\u003c"),
        "__REPORT_MARKDOWN__": json.dumps(markdown, ensure_ascii=False).replace("<", "\\u003c"),
        "__FONT_INTER__": base64.b64encode((APP / "src/fonts/Inter.ttf").read_bytes()).decode(),
        "__FONT_TIGHT__": base64.b64encode((APP / "src/fonts/InterTight.ttf").read_bytes()).decode(),
    }
    for marker, content in replacements.items():
        assert template.count(marker) == 1, f"Expected exactly one {marker}"
        template = template.replace(marker, content)
    assert "__REPORT_" not in template and "__FONT_" not in template
    (ROOT / "dashboard.html").write_text(template)
    (ROOT / "INFORME_Y_WIKI.md").write_text(markdown)
    print(f"Dashboard: {(ROOT / 'dashboard.html').stat().st_size:,} bytes · standalone")
    print(f"Informe: {len(markdown.splitlines())} líneas")
    print(f"Inventario: {len(data['inventory'])} · Próximos pasos: {len(data['roadmap'])} · Wiki: {len(data['wiki'])} · Fuentes: {len(data['sources'])}")

if __name__ == "__main__":
    main()
