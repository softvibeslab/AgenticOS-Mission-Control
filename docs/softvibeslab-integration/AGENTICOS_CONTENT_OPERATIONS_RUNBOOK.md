# AgenticOS Content Operations Runbook

Fecha: 2026-07-02
Estado: operativo
Producto: SoftvibesLab × AgenticOS Mission Control
URL pública: https://agenticos.salesmastersminds.com/

## Propósito

Este runbook documenta cómo operar el sistema de staging de contenido de AgenticOS antes de publicar en Skool, redes sociales, email o landing pages.

La regla central es:

Idea → Brief → Producción → Review → Aprobado → Publicado/Exportado

Ninguna pieza debería salir a producción sin owner, asset, copy, CTA, revisión de riesgo y evidencia final.

## Fuente de verdad

Workspace operativo:

`/root/softvibeslab-agentic-community`

Repo versionado:

`/root/source-repos/AgenticOS-Mission-Control`

Deploy público nginx:

`/var/www/html/agenticos/`

Dashboard público:

`https://agenticos.salesmastersminds.com/`

## Archivos principales

En el repo:

- `dashboard/agenticos_mission_control.html` — dashboard principal.
- `dashboard/index.html` — alias del dashboard para deploy estático.
- `dashboard/agenticos-dashboard.seed.json` — seed/data operativa.
- `docs/deployment/AGENTICOS_MISSION_CONTROL_DEPLOYMENT.md` — despliegue nginx/HTTPS.
- `docs/softvibeslab-integration/AGENTICOS_CONTENT_STAGING_SYSTEM.md` — arquitectura del sistema de staging.
- `docs/softvibeslab-integration/AGENTICOS_CONTENT_OPERATIONS_RUNBOOK.md` — este runbook.

## Módulos operativos

### 1. Parrilla

Usar para planificar piezas por fecha, canal, formato, pilar, owner, hook, CTA, asset vinculado y copy vinculado.

Estados editoriales:

- Idea
- Brief
- Producción
- Review
- Aprobado
- Programado
- Publicado
- Blocked

### 2. Multimedia

Usar como biblioteca de assets:

- video
- imagen
- thumbnail
- screen recording
- PDF/documento
- demo
- recurso de curso

Cada asset debe tener owner, estado, uso previsto, fuente/link y notas de derechos.

### 3. Copys

Usar como banco de textos aprobables:

- hooks
- captions
- posts de Skool
- emails
- CTAs
- disclaimers
- respuestas a objeciones

### 4. Skool Staging

Usar como clon editorial antes de publicar en Skool.

Contenido permitido:

- cursos
- módulos
- lecciones
- posts
- prompts de comunidad
- recursos de classroom

Primero se aprueba en Mission Control. Después se pasa a Skool manualmente o por MCP cuando esté validado.

### 5. Aprobación

Checklist mínimo antes de publicar:

- Owner asignado.
- Canal definido.
- Copy revisado.
- Asset vinculado.
- CTA claro.
- Riesgo/promesa revisados.
- Evidencia final agregada tras publicar.

## Flujo diario recomendado

1. Revisar la sección `Parrilla`.
2. Mover ideas listas a `Brief`.
3. Asignar owner y asset en `Multimedia`.
4. Crear o vincular copy en `Copys`.
5. Pasar a `Review`.
6. Aprobar solo cuando pase checklist.
7. Publicar manualmente.
8. Registrar link/evidencia final.

## Flujo semanal recomendado

1. Revisar contenido publicado y bloqueado.
2. Auditar piezas en `Review` por más de 48 horas.
3. Priorizar contenido P0 del curso AgenticOS.
4. Repurpose: convertir lives/demos/posts largos en piezas cortas.
5. Actualizar Skool Staging con módulos o posts aprobados.

## Deploy estático

Desde el workspace fuente:

```bash
cd /root/softvibeslab-agentic-community
cp dashboard/agenticos_mission_control.html /var/www/html/agenticos/index.html
cp dashboard/agenticos_mission_control.html /var/www/html/agenticos/agenticos_mission_control.html
cp dashboard/agenticos-dashboard.seed.json /var/www/html/agenticos/agenticos-dashboard.seed.json
nginx -t
systemctl reload nginx
```

Smoke test:

```bash
curl -sI https://agenticos.salesmastersminds.com/ | head
curl -s https://agenticos.salesmastersminds.com/ | grep -E 'Parrilla|Multimedia|Copys|Skool Staging|Aprobación'
```

## Validación antes de commit

```bash
cd /root/source-repos/AgenticOS-Mission-Control
python3 -m json.tool dashboard/agenticos-dashboard.seed.json >/tmp/agenticos-seed.valid.json
python3 - <<'PY'
from pathlib import Path
import re
html = Path('dashboard/agenticos_mission_control.html').read_text()
blocks = re.findall(r'<script>(.*?)</script>', html, re.S)
Path('/tmp/agenticos-dashboard.inline.js').write_text('\n'.join(blocks))
PY
node --check /tmp/agenticos-dashboard.inline.js
git status --short
```

## Git workflow

Crear una rama nueva:

```bash
cd /root/source-repos/AgenticOS-Mission-Control
git switch -c docs/softvibeslab-agenticos-staging-YYYYMMDD-HHMMSS
```

Commit recomendado:

```bash
git add README.md docs/ dashboard/
git commit -m "docs: document AgenticOS content operations"
```

Push:

```bash
git push -u origin HEAD
```

Si falla por autenticación, configurar GitHub auth en el VPS con `gh auth login`, `gh auth setup-git`, SSH o un personal access token con scope `repo`.

## Riesgos y límites

- Skool MCP sigue siendo experimental.
- No automatizar publicación en Skool hasta validar login, permisos, estabilidad y límites.
- No guardar tokens, cookies, `.env` ni credenciales dentro del repo.
- Mantener el dashboard como staging y fuente editorial; Skool/redes son destino final.

## Definición de done

Una pieza queda lista cuando:

- pasó por el flujo de aprobación,
- tiene asset y copy final,
- fue publicada o exportada,
- el link final quedó registrado,
- el aprendizaje de performance volvió al dashboard.
