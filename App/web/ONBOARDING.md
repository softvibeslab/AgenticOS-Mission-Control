# Onboarding y contexto por usuario

## Alcance

Entrevista guiada `/onboarding` (no conversación con LLM): perfil, proyecto, trabajo, aprendizaje y revisión. Guardado explícito con «Guardar borrador», «Guardar y continuar» y «Guardar y salir». No hay autosave: el texto sin guardar se mantiene en memoria de esa pantalla; se avisa al salir por enlaces o cerrar/recargar. Atrás del navegador y cierres forzados no garantizan conservar cambios sin guardar.

El usuario autoriza guardar su contexto mediante un aviso versionado antes de cualquier persistencia. No autoriza análisis de redes ni envío a asistentes externos. El aviso integral sigue como borrador pendiente de Chris.

## Datos y aislamiento

- Tabla aditiva `member_context`, PK/FK `user_id → user.id`, cascada al borrar la cuenta.
- Borrador y último resumen confirmado se almacenan separados; no se conservan transcripciones ni historial de versiones completas.
- `revision` controla escrituras concurrentes; `confirmed_version` numera confirmaciones. La edición del borrador no altera el contexto confirmado.
- `consent_version`, `consent_at`, `updated_at` y `confirmed_at` documentan autorización y procedencia.
- `GET/PUT /api/context`: obtiene propietario desde sesión validada, nunca desde payload. Consultas parametrizadas, JSON validado, límite 64 KiB y verificación de Origin en PUT. Respuestas `private, no-store`.
- El header `X-Context-Account` debe coincidir con el usuario de sesión para impedir que una pestaña antigua guarde en una cuenta distinta tras cambiar de login. No concede acceso a otro propietario.
- Errores: 401 sesión, 403 origen, 409 conflicto, 413 tamaño, 415 tipo, 422 validación. Una pérdida de red conserva el formulario y permite reintento.
- Obligatorios para confirmar: nombre preferido, zona horaria válida, nombre de proyecto, objetivo y tarea. Los otros campos son opcionales y muestran «Sin dato».
- Inicio, Mi bóveda y proyecto en Perfil leen solo el contexto confirmado. No se inventan nivel, recomendaciones, actividad o métricas.
- La unidad de aislamiento del piloto es la cuenta individual. No hay organizaciones compartidas ni RLS de PostgreSQL todavía.

## Migración y operación

`pnpm db:migrate` crea la tabla después de las migraciones Better Auth. No elimina ni modifica las tablas de cuentas. En Docker se ejecuta antes de iniciar Next. Respaldar SQLite antes de actualizar. Las copias existentes del archivo SQLite incluirán esta tabla.

Código: `context-schema.ts` (definiciones y validación), `context-store.ts` (SQL transaccional), `member-context.ts` (barrera server-only), `/api/context` (sesión/origen), formulario y resumen compartido.

## Pruebas

```sh
pnpm test:context
pnpm typecheck
pnpm lint
pnpm build
pnpm test:context:http
```

Las pruebas HTTP arrancan una compilación de producción en 127.0.0.1:3091 (configurable con CONTEXT_TEST_PORT), base temporal y usuarios sintéticos. No usan cuentas de Google ni la base local/producción.

Para navegador, con Chrome CDP accesible en 127.0.0.1:9333 y PI_SCRATCH_DIR definido:

```sh
# Terminal 1: mantiene el servidor aislado 5 minutos, luego limpia su base.
CONTEXT_UI_FIXTURE="$PI_SCRATCH_DIR/context-ui-fixture.json" pnpm test:context:http
# Terminal 2, cuando la terminal 1 indique API tests passed:
CONTEXT_UI_FIXTURE="$PI_SCRATCH_DIR/context-ui-fixture.json" node tests/context-browser.mjs
```

Se usa un contexto de navegador aislado que se elimina al terminar. Captura móvil en scratch, sin datos reales. Casos verificados: guardado/salida/reanudación, error de red y reintento, resumen y confirmación, 390 px sin overflow. Pruebas de datos/API: separación A/B, validación, autorización, CSRF, payload malicioso, conflicto, persistencia al reabrir DB, cascada y borrador no publicado hasta confirmar.

## Pendiente fuera del alcance

Diagnóstico, ruta personalizada, archivos, exportación/borrado automático de cuenta, integración Hermes/Muse y permisos de redes. Mi ruta y Marketplace conservan demostraciones identificadas. No se modificó el servidor OAuth MCP.

## Estado verificado

Publicado en https://agenticapp.softvibes.cloud/onboarding. Cinco pruebas de datos/API aprobadas tanto localmente como en Linux/Docker. Recorrido móvil con Chrome CDP aprobado; incluye reanudación, fallo de red con reintento y persistencia del aviso de conflicto al pulsar Atrás. Se verificó que el cambio de cuenta en otra pestaña rechaza escrituras antiguas sin modificar la otra cuenta. Producción saludable; cuentas existentes conservadas. No se introdujeron respuestas de prueba en cuentas reales.
