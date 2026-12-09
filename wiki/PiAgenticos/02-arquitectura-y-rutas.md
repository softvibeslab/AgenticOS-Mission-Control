# 02 · Arquitectura de conexión y rutas críticas

[Índice](README.md) · [Estado](01-estado-y-fuentes.md) · [Plan](04-plan-paso-a-paso.md)

## Dos mapas distintos: actual y propuesto

### Camino implementado en código

```mermaid
flowchart LR
  U[Miembro] --> BA[Better Auth session.user.id]
  BA --> O[Onboarding consentido]
  O --> C[(member_context: borrador y confirmado)]
  C --> I[Inicio y Bóveda]
  BA --> W[Playground: editor manual]
  CAT[(catalogo.json: 41 fichas)] --> SNAP[snapshot 25 wf/ec]
  SNAP --> W
  W --> D[(member_workflows: borradores)]
  C --> M1[MCP mi_contexto: lectura]
  D --> M2[MCP mis_workflows: lectura]
  M1 --> TOK[Token individual revocable]
  M2 --> TOK
  W -. sin runner .-> NR[Ejecutar deshabilitado]
```

**Evidencia:** [`context-store.ts`](../../App/web/src/lib/context-store.ts), [`workflow-store.ts`](../../App/web/src/lib/workflow-store.ts), [`workflow-templates.ts`](../../App/web/src/lib/workflow-templates.ts), [`/api/mcp`](../../App/web/src/app/api/mcp/route.ts). No hay «agente que lo hace todo» entre estas flechas. El esquema de editor permite nodos HTTP/código, pero guardarlos **no los evalúa**.

### Camino objetivo sujeto a gates

```mermaid
flowchart LR
  INT[Intención y rol editorial] --> SOURCE[Ficha con fuente y nivel]
  SOURCE --> CHECK{¿Datos y permiso?}
  CHECK -- no --> MAN[Alternativa manual / pedir consentimiento]
  CHECK -- sí --> DRAFT[Borrador versionado del miembro]
  DRAFT --> VALID[Validador y simulación sin efectos]
  VALID --> APPROVE[Aprobación por acción sensible]
  APPROVE --> RUN[Runner separado por identidad]
  RUN --> EVID[Evento verificable y resultado]
  EVID --> CONF[Confirmación humana]
  CONF --> VAULT[Registro versionado en la bóveda]
  RUN -- incierto --> HOLD[Revisar, no reintentar automáticamente]
```

**Regla de integración:** toda flecha propuesta necesita (a) dueño de datos; (b) contrato de entrada/salida; (c) permiso; (d) estado de error y recuperación; (e) evidencia de prueba. Sin esos cinco, la flecha solo vive en un diagrama.

## Contratos mínimos propuestos

### Identidad y autorización

- Clave interna vigente: `session.user.id` de Better Auth; verificar pertenencia del recurso **en servidor**, no por email, parámetro o filtro visual. El `account` del proveedor puede contener su propio identificador: no migrar al `sub` de Google sin mapeo reversible, reconciliación y tests.
- Roles **editoriales** (fundador, creador, operaciones, comercial, facilitador) sirven para ordenar la UI. Si facilitador debe ver información de otros miembros, se requiere RBAC real: tabla de asignaciones, scopes, expiración, auditoría y pruebas de negación. No reutilizar el selector de roles del HTML como permiso.
- Cada autorización debe indicar usuario, proveedor, scopes, propósito, versión de aviso, fecha, estado y revocación. Guardar solo lo mínimo; nunca copiar tokens al JSON del borrador.

### Ficha / capacidad

```text
FichaCatalogo: id, nombre, resultado, nivel, apps_sugeridas, fuente, version
CapabilityRuntime: id, tipo, estado, dueño, permisos, límites, evidencia_de_prueba
WorkflowDraft: esquema existente, owner derivado de sesión, version, estado=borrador
```

No mezclar `FichaCatalogo` con `CapabilityRuntime`: que la ficha sea `publicado` en el JSON solo indica publicación editorial. `apps_sugeridas` no son conexiones. El HTML exploratorio exporta `{schemaVersion, estado:'concepto_no_ejecutable', rol, fichas, secuencia, preRequisitos, nota}`. **Ese JSON no cumple `WorkflowDraft` ni se envía a `/api/workflows`.** La versión futura puede añadir objetivo, alternativas y fuentes; requiere un adaptador explícito, tests y confirmación humana.

### Job futuro, no implementado

Proponer `job_id`, `user_id`, `workflow_id`, `workflow_version`, `requested_at`, `approval_id`, `idempotency_key`, `state`, `attempts`, `result_ref`, `cost`, `trace_refs`. Estados: `preparado → espera_aprobación → en_cola → ejecutando → confirmado | falló | incierto | cancelado`. Nunca derivar éxito de texto libre del modelo; correlacionar el resultado de la herramienta real y el job. **No crear esta tabla solo por el diseño**: especificar primero el primer caso concreto.

## Rutas críticas y responsables

| Ruta | Fuente → destino | Gate principal | Responsable propuesto |
|---|---|---|---|
| Contexto | Onboarding → `member_context` → Inicio/Bóveda | Consentimiento, edición y versión | App/backend |
| Catálogo | `catalogo.json` → generador → 25 plantillas → borrador | Sin drift ni prometer integraciones | Contenido + producto |
| Borrador | React Flow → parser → `member_workflows` | Validación, ownership, conflicto de versión | App/backend |
| Lectura MCP | Token personal → dos tools → contexto/flows | Revocación, alcance, no escritura | Seguridad + backend |
| Primer conector | Borrador aprobado → job aislado → app externa | Credenciales por usuario, idempotencia, resultado | Integraciones + seguridad |
| Muse privado | Sesión → allowlist → consentimiento → broker → Chrome + Hermes aislados | Egreso, borrado de volúmenes, cancelación en vuelo y login real | Seguridad + infraestructura |
| Feedback | Resultado → revisión humana → fuente versionada | No confundir borrador/resultado con dato confirmado | Producto + privacidad |

## Recorrido de datos recomendado (un ejemplo)

1. La persona completa `/onboarding`, revisa su resumen y confirma; la app guarda `confirmed_json` para su `user.id`.
2. En el inventario elige `wf-n2-009` y ve que investigar cliente requiere información y fuentes; si no hay datos, ofrecer checklist manual sin llamar a ningún tercero.
3. «Crear borrador» usa `templateToDraft()` o un adaptador explícito, `parseWorkflowDraft()`, y la API de workflows con la identidad de la sesión. Mostrar exactamente qué se guardará.
4. El usuario edita y guarda. `estado=borrador`; no se programa nada. La exportación conceptual no se transforma a un job.
5. En una fase posterior, una ejecución de prueba solo podría usar fuentes autorizadas, un conector de alcance mínimo, aprobación efectiva y resultado correlacionado. Hasta entonces, la tarjeta dice «Configuración pendiente».
6. Un error no borra el borrador ni se reintenta de forma automática si pudo haber enviado a un tercero.

## Qué NO conectar

- No conectar el token MCP personal con el gateway Hermes del operador.
- No cargar cookies del navegador personal, OAuth del operador o un perfil Hermes global en un worker de miembro.
- No leer datos de otro usuario mediante `role=facilitador` sin un permiso backend independiente.
- No enviar los ocho pilares de Bóveda a modelos externos bajo el consentimiento que solo autorizó **guardar** contexto.
- No presentar un nodo «Aprobación» dibujado como aprobación efectiva.
- No combinar Radio, podcast personal y contenido de marketing como si compartieran un pipeline de producción.

## Decisión técnica recomendada

Primero reutilizar tablas y validador existentes para el primer resultado **sin efectos externos**; luego especificar el contrato de job más pequeño que permita una acción autorizada. Cada etapa agrega evidencia, no solo botones. Si un diagrama contradice código actual, prevalece el código para describir el estado; el diagrama se convierte en propuesta de cambio.
