# Playground — primera entrega funcional

Publicado el 5 de diciembre de 2026 en https://agenticapp.softvibes.cloud/playground (requiere sesión). Release `playground-v1-20261205`; operación y rollback en [DEPLOYMENT.md](DEPLOYMENT.md).

## Lo que funciona

- `/playground`: flujos de la cuenta, búsqueda y 25 plantillas publicadas `wf-*` / `ec-*` del catálogo.
- `/playground/nuevo` y `/playground/nuevo?plantilla=ID`: nuevo borrador; se crea en el servidor al pulsar Guardar.
- `/playground/[id]`: editor React Flow con disparador, diez tipos de paso, configuración, conexiones, zoom y deshacer/rehacer. Los selectores y la lista de conexiones permiten editar sin arrastrar.
- Persistencia SQLite por usuario, lectura protegida, guardado con versión optimista y exportación del borrador JSON. Un conflicto o error de red conserva los cambios de la pantalla.
- Aviso al salir con cambios sin guardar, incluidos Atrás/Adelante en navegadores que soportan Navigation API. En navegadores anteriores, la protección cubre enlaces y salida de documento; conviene guardar antes de usar el historial.
- El archivo exportado es un borrador de diseño. No es un contrato de ejecución aprobado por Hermes.

## Límites de esta entrega

P1 completo y editor manual de P2. El Copiloto, diff de propuestas, runner Hermes, auditoría de ejecuciones, aprobaciones efectivas, Composio por usuario, Flow Scout y Skills están pendientes. La interfaz explica el estado y mantiene Ejecutar deshabilitado. Los nodos de aprobación son instrucciones del borrador; no se presentan como permisos concedidos ni como una barrera de ejecución ya implementada.

Cada plantilla conserva el objetivo y las instrucciones originales del catálogo y propone preparar/revisar un resultado. No convierte automáticamente una receta completa en acciones de apps. Los horarios sugeridos requieren zona horaria y configuración del usuario.

## Catálogo y build portable

La fuente canónica sigue siendo `../../catalogo/catalogo.json`. `scripts/sync-workflow-catalog.mjs` genera `src/generated/workflow-catalog.json` antes de `pnpm dev` y `pnpm build`; se incluye este artefacto derivado en el paquete de la app para que Docker pueda compilar con `App/web` como contexto, sin copiar todo el repositorio. No editar el JSON generado a mano.

Cuando la fuente canónica no existe en una distribución independiente, el build usa el artefacto validado incluido. Para actualizar plantillas, regenerarlo desde el repositorio completo. `node scripts/sync-workflow-catalog.mjs --check` comprueba la correspondencia sin modificar archivos.

## Datos y API

La migración aditiva `member_workflows` guarda ID, propietario, JSON del borrador, versión y fechas. La identidad procede de Better Auth; el cliente no puede establecer propietario ni activar un flujo. Las consultas filtran por usuario e ID, y devuelven 404 si el flujo pertenece a otra cuenta.

| Endpoint | Entrada | Respuesta |
|---|---|---|
| `GET /api/workflows` | Sesión | `{workflows}` |
| `POST /api/workflows` | `{draft}` | `{workflow}`, 201 |
| `GET /api/workflows/[id]` | Sesión | `{workflow}` |
| `PUT /api/workflows/[id]` | `{draft,version}` | `{workflow}`, 200 |

Escrituras: origen igual a `BETTER_AUTH_URL`, JSON, header `X-Workflow-Account` igual a la cuenta de la sesión. Este header detecta pestañas de otra cuenta; nunca autoriza por sí mismo. Respuestas `private, no-store`; cuerpo acotado a 256 KB. Validación de tipos, límites, referencias, IDs únicos y ciclos en todo el grafo. Hasta 80 pasos y 160 conexiones. Los borradores incompletos pueden guardarse. No se evalúan código, URLs, condiciones ni parámetros de apps.

## Verificación reproducible

```sh
pnpm lint
pnpm typecheck
pnpm test:workflows
pnpm build
pnpm test:workflows:http
```

Las pruebas HTTP crean una base temporal con dos usuarios sintéticos y arrancan el build en `127.0.0.1:3092`. Verifican sesión, CSRF, cambio de cuenta, acceso cruzado, versiones, persistencia y límites de petición; no usan datos de producción.

Smoke de navegador: arrancar la prueba HTTP con `WORKFLOWS_UI_FIXTURE` apuntando a un archivo temporal, después ejecutar `pnpm test:workflows:browser` con la misma variable. Requiere Chrome con CDP (por defecto `http://127.0.0.1:9333`). El script crea y elimina su propio contexto aislado. `WORKFLOWS_UI_OUTPUT` indica la carpeta temporal de capturas. No publicar el fixture: contiene únicamente una sesión sintética temporal y se elimina al terminar.

## Resultado verificado — 5 dic 2026

- Lint, TypeScript y build de producción aprobados.
- 14 pruebas de datos y validación aprobadas (8 de workflows, 4 de contexto y 2 de PWA).
- Ambas suites HTTP aprobadas: workflows y regresión de contexto.
- Chrome, 390 y 1440 px: sin overflow horizontal; crear, guardar, reabrir, deshacer/rehacer, Atrás cancelado, error de red/reintento y conflicto de versiones comprobados. Exportación JSON contrastada con los cambios locales y el borrador persistido; plantilla guardada y ejecución deshabilitada verificadas.
- Snapshot consistente con el catálogo canónico; distribución independiente, corrupción y origen malformado comprobados por separado.
- Capturas de la validación local con usuario sintético en `../entregables/Playground_2026-12-05/`.
- Publicación: build Linux/Docker y 16 pruebas aprobadas en la imagen. Respaldo/restauración y ensayo de migración verificados. Smoke HTTPS de producción aprobó catálogo, editor, guardado, persistencia, aislamiento y conflictos usando dos identidades temporales eliminadas al terminar.
