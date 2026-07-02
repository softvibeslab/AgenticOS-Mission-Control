# AgenticOS Mission Control — Launch Checklist

## 1. Repo y configuración
- Fuente AgenticOS clonada en `/root/source-repos/AgenticOS-Mission-Control`.
- Workspace unificado en `/root/softvibeslab-agentic-community`.
- Dashboard deployable: `dashboard/agenticos_mission_control.html`.
- Seed exportable: `dashboard/agenticos-dashboard.seed.json`.

## 2. Runtime / secretos
- App estática: no requiere backend ni API keys.
- No publicar `.env`, tokens de Telegram ni credenciales.
- Persistencia de usuario: `localStorage` + export/import JSON.

## 3. Dependencias
- Validar JSON con `python3 -m json.tool`.
- Validar JS embebido extraído con `node --check`.
- Validar assets en `assets/agenticos/`.

## 4. Startup smoke check
- Local: `cd dashboard && python3 -m http.server 8787`.
- VPS/nginx: abrir `/agenticos/` y `/agenticos/agenticos_mission_control.html`.
- Confirmar tabs: Kanban, Plan, Equipo, Contenido, Hermes + Skills, Recursos/Wiki, Rituales.

## 5. Demo end-to-end
- Crear tarea de prueba.
- Marcar una subtarea.
- Mover estado.
- Exportar JSON.
- Recargar y confirmar persistencia local.

GO si: dashboard carga por HTTP 200, assets responden, JS sin error sintáctico y no hay secretos en deploy.


## Resultado de launch 2026-07-02

- Deploy VPS: OK.
- URL pública: http://76.13.231.12/agenticos/
- Nginx `nginx -t`: OK.
- HTTP local `/agenticos/`: 200 OK.
- HTTP público `/agenticos/`: 200 OK.
- Bloqueo restante: no hay HTTPS/dominio dedicado todavía.
