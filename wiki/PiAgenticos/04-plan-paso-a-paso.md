# 04 · Plan paso a paso: de inventario a primer resultado

[Índice](README.md) · [Roles](03-playground-y-roles.md) · [Gates Muse](05-muse-seguridad-operacion.md)

## Principios de ejecución

- **Un hito entrega un comportamiento observable, no solo una pantalla.** Si el hito dice «guardar», una prueba debe reabrir y comparar la misma cuenta y negar otra.
- **Separar discovery de delivery.** El primer caso se decide con usuario/objetivo y se congela para un ensayo; no se construyen los 25 conectores en paralelo.
- **Fail closed en efectos externos.** Ante timeout o confirmación ambigua, mostrar «incierto», conservar borrador y no reintentar automáticamente.
- **Gates antes de flags.** Feature flag apagado y secretos separados hasta pasar aislamiento, consentimiento, revocación y rollback.
- **No tocar producción como primer test.** Base temporal, dos identidades sintéticas, pruebas de build y luego staging; login real únicamente por el dueño de la cuenta.

## Hito 0 · Paquete de mapa (esta rama)

**Paso 0.1.** Publicar esta wiki, [informe](../../App/entregables/Mapa_AgenticOS_2026-12-09/INFORME.md) y [dashboard local](../../App/entregables/Mapa_AgenticOS_2026-12-09/dashboard.html) en una rama `PiAgenticos`, sin desplegar la app. Verificar enlaces, 25 IDs/apps, JS inline y ausencia de tráfico de red. **Hecho localmente; Git remoto solo después de push confirmado.**

**Paso 0.2.** Roger elige un primer problema y el público: miembro privado o equipo interno. Registrar decisión D-01/D-02 en [06](06-decisiones-y-trazabilidad.md). Si no hay elección, avanzar únicamente con inventario de lectura; no decidir el primer conector por intuición del desarrollador.

## Hito 1 · Inventario vivo y Mapa privado

**1.1 Contrato de capacidades.** Crear un registro tipado de `capability_id`, `source_ref`, `source_version`, `status`, `status_evidence`, `owner`, `requires_consent`, `required_connector`, `manual_fallback`; estado de ficha editorial separado del runtime. Fuente de nombres/apps = `catalogo.json` → snapshot generado; estado de runtime = registro explícito mantenido con pruebas, jamás inferido del prefijo `wf` o de los mockups. Definir política de expiración para evidencia de estado.

**1.2 Generador y pruebas.** Añadir test que compara IDs, nombres, nivel y apps del snapshot con el catálogo, y test de estado que rechaza `connected` sin evidencia. Usar `node scripts/sync-workflow-catalog.mjs --check` desde `App/web`; build Next según la versión instalada y su documentación local. No meter datos privados en el catálogo público.

**1.3 Ruta privada.** Crear una página protegida por `requireSession()` o integrar inventario a `/playground`, según decisión D-01. Datos de catálogo pueden ser compartidos; borradores/contexto, siempre filtrados por sesión. Filtros por rol y nivel son solo preferencias visuales. Para móvil, lista en orden lógico y botones con foco visible; no depender de arrastrar en canvas.

**1.4 Estados y copy.** Mostrar «Ficha publicada en catálogo», «Borrador guardado», «Conector no disponible», «Requiere permiso» y «Resultado no comprobado». Marketplace/Mi ruta con `sample-data` deben seguir rotulados «Ejemplo» o migrar a fuentes reales con test; no mezclar números demo con la nueva página.

**Aceptación H1:** anónimo no ve datos privados; cuenta A no lee B; 25 fichas conservan ID y apps; filtros y teclado funcionan a 390 y 1440 px; una ficha sin conector no ofrece Ejecutar; prueba de build y drift pasan. **Rollback:** desactivar enlace al Mapa, conservar tablas y Playground existentes.

## Hito 2 · Composición segura → borrador existente

**2.1 Especificar conversión.** El JSON conceptual del HTML (`estado=concepto_no_ejecutable`) no se manda directamente a `/api/workflows`: validar IDs seleccionados en servidor, escoger una sola ficha para la primera iteración y convertirla mediante `getWorkflowTemplate()` / `templateToDraft()` o adaptador mínimo con tests. Dejar explícito qué campos quedan sin configuración.

**2.2 UX de revisión.** Mostrar secuencia, datos que se usarían, permisos aún ausentes, alternativas manuales y botón **Crear borrador**. No ofrecer «Activar». El usuario confirma antes de guardar, con indicador de que no hay efectos externos.

**2.3 Guardar y reabrir.** Reutilizar `memberWorkflows.create()` y parser; propiedad siempre de sesión, límite y versión optimista actuales. Verificar ciclo de vida crear → volver → editar → exportar JSON → otra sesión no puede leer. Si el usuario cambia de cuenta en otra pestaña, no sobrescribir.

**Aceptación H2:** la selección de una ficha N2 crea un borrador válido solo tras confirmación; export conceptual nunca ejecuta; tipos/nodos compatibles con `parseWorkflowDraft`; pruebas de API y UI con cuentas sintéticas; foco/errores conservan cambios. **Rollback:** ocultar CTA nuevo; no migración destructiva.

## Hito 3 · Primer resultado sin acción externa

**3.1 Escoger caso.** Propuesta: `wf-n2-009` investigación antes de llamada, pero el dueño de producto debe confirmar. Definir entrada mínima que el usuario puede aportar manualmente, salida (brief con fuente y «sin dato»), duración y revisión humana. No afirmar análisis automático de web si no hay conector autorizado.

**3.2 Prototipo de resultado.** Puede ser un formulario/checklist que usa contexto confirmado y texto aportado, sin modelo ni terceros, y guarda **borrador** revisable. Si se evalúa IA después, un consentimiento distinto debe cubrir transmisión de datos, y la respuesta se marca propuesta, no dato confirmado.

**3.3 Medición honesta.** Métricas candidatas: tasa de borrador completado, tiempo a primer artefacto revisado, proporción de usuarios que entienden límites, recuperación tras error. No fabricar resultados ni extraer datos sensibles para analítica sin política.

**Aceptación H3:** persona nueva obtiene un artefacto revisable sin credenciales externas; origen y fecha visibles; el usuario puede corregirlo; ninguna acción sale a terceros. **Parada:** si usuarios no entienden diferencia entre propuesta y acción, rediseñar copy antes de conectar servicios.

## Hito 4 · Primer conector con efectos acotados

**4.1 Threat model.** Enumerar activos, límites de confianza, scopes, revocación, SSRF, prompt injection, cambios de cuenta y datos en logs/backups. Elegir un proveedor/acción de **bajo riesgo**; no empezar con publicación, cobro, envío masivo ni permisos amplios de Gmail.

**4.2 Credenciales por usuario.** Implementar almacenamiento/obtención/revocación sin exponer tokens al cliente ni compartir cuenta operador. Registro de consentimiento específico por acción/canal, prueba A/B de aislamiento y verificación de scopes.

**4.3 Contrato de job.** Especificar `idempotency_key`, snapshot de versión, aprobación vinculada a la acción y destinatario, timeout, estado incierto y correlación de tool-result. Las aprobaciones deben ser efectivas en servidor, no solo nodos del canvas.

**4.4 Staging y rollout.** Prueba con datos sintéticos; invocación real de bajo riesgo únicamente con cuenta propia y autorización; inspección de logs sanitizados, rollback y cuota. Activar mediante flag de una cuenta. No reutilizar secreto Hermes operador.

**Aceptación H4:** prueba de acción autorizada y respuesta verificada; acción sin aprobación denegada; usuario B denegado; revocación impide nueva acción; fallo ambiguo no se declara éxito ni se reintenta; rollback sin perder borradores.

## Hito 5 · Muse: pista independiente, no prerrequisito de N3/N4

Seguir [05](05-muse-seguridad-operacion.md). Prioridad P0: eliminación confirmada de ambos volúmenes y política de backups; cercado/cancelación de tarea activa; egreso privado revisado; imagen final; consentimiento y login real hecho por el propio usuario; una llamada `muse_chat` confirmada y respuesta visible. **No** poner `MUSE_REMOTE_LOGIN_ENABLED=true` por el solo hecho de completar H1–H4.

## Hito 6 · Copiloto, recomendaciones y roles de seguridad

Solo con evaluación: Copiloto propone diff de `WorkflowDraft` y usuario acepta; Flow Scout cita hechos y no inventa permisos; recomendaciones separan fuentes y conjeturas; facilitador/admin con RBAC auditable si se aprueba acceso a terceros. Cada nueva herramienta entra al inventario con `status_evidence` antes de aparecer como disponible.

## Orden sugerido de PRs, siempre pequeños

1. `inventory-schema`: tipos, generador/check, tests sin UI.
2. `inventory-view`: lista privada, filtros, estados y responsive sin escritura.
3. `compose-draft`: una ficha → borrador y tests de ownership.
4. `first-result-manual`: artefacto revisable sin terceros.
5. `execution-contract`: solo después de elegir proveedor, aprobación y threat model.
6. `muse-safety`: correcciones y pruebas aisladas, no flag activo.

Cada PR debe adjuntar alcance, pruebas ejecutadas, migración si aplica, captura de estados, riesgos y plan de reversión. **No usar un PR gigante que mezcle UX, credenciales y despliegue.**

## Comandos de control local (según scripts actuales)

```sh
cd App/web
node scripts/sync-workflow-catalog.mjs --check
npm run typecheck
npm run lint
npm run test:context
npm run test:workflows
npm run test:muse
npm run test:muse:consent
npm run test:muse:usage
npm run build
cd ../muse-bridge
npm test
node --test broker/*.test.mjs hermes/*.test.mjs
```

Las suites HTTP del Playground requieren build/fixtures/puerto propios según [`PLAYGROUND.md`](../../App/web/PLAYGROUND.md). Los builds Docker, pruebas de red y login real se hacen en entorno controlado con secretos externos al repo. Ejecutar los comandos apropiados en el PR correspondiente y reportar fallos; esta wiki **no** afirma haberlos vuelto a ejecutar al escribir el plan.
