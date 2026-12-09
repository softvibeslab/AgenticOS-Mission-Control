# 05 · Muse/Hermes por miembro: seguridad, operación y no-go

[Índice](README.md) · [Arquitectura](02-arquitectura-y-rutas.md) · [Plan](04-plan-paso-a-paso.md)

## Estado de partida

El código del piloto vive en [`App/muse-bridge`](../../App/muse-bridge/README.md), [`broker/index.mjs`](../../App/muse-bridge/broker/index.mjs), [`worker-runner.mjs`](../../App/muse-bridge/hermes/worker-runner.mjs) y rutas `App/web/src/app/api/muse`. Hay allowlist de una cuenta desde `session.user.id`, consentimiento separado, broker autenticado, Chrome por digest, Hermes por miembro, tool `muse_chat` y límite diario de cinco intentos antes del despacho. Son pruebas sintéticas/prototipo; **no hay evidencia de login Meta real ni de un envío exitoso a Muse**. `muse_chat` con `is_error:true` no es entrega.

La regla de cuenta es doble: la app verifica flag/`MUSE_PILOT_USER_ID` en [`muse-pilot.ts`](../../App/web/src/lib/muse-pilot.ts), y el broker limita `pilotMemberId`. El cliente no puede elegir otro `userId`. La app no recibe la clave de inferencia del worker. El MCP de lectura personal no autoriza el Hermes privilegiado del operador.

## Diagrama de confianza

```mermaid
flowchart LR
  CLIENT[Teléfono miembro] --> WEB[App HTTPS / sesión]
  WEB --> CONS[(Consentimiento SQLite)]
  WEB --> LIMIT[(Intentos diarios SQLite)]
  WEB --> B[Broker privado con firma y token]
  B --> CH[Chrome por miembro y volumen propio]
  B --> H[Hermes por miembro y volumen propio]
  H --> TOOL[MCP Muse único]
  TOOL --> CH
  CH --> META[Meta Muse]
  H -. nunca .-> ROOT[Hermes operador: prohibido]
  CH -. sin egress revisado .-> STOP[No activar]
```

No almacenar contraseñas Meta en chat, issue, informe, repo o soporte. El usuario inicia sesión **personalmente** en el navegador aislado solo cuando exista un piloto seguro. Evitar copiar el Chrome personal del operador, tokens OAuth o `.hermes` root.

## Gates P0, con prueba y criterio de salida

| Gate | Situación actual | Prueba exigida antes de flag | Si falla |
|---|---|---|---|
| M-01: identidad | Allowlist app+broker en código | Dos sesiones reales/sintéticas separadas: solo cuenta autorizada abre Chrome; otra recibe 403 y no crea volumen/worker | Flag apagado. |
| M-02: consentimiento | Aviso versionado y revocación local | Sin consentimiento, browser y task denegados; cambio de versión exige nueva aceptación; revocación funciona con broker caído | Flag apagado. |
| M-03: borrado | Bridge borra subdirectorio; `muse-profile-<digest>` y `hermes-data-<digest>` persisten | Borrar **ambos** volúmenes propios tras detener contenedores; verificar ausencia, respaldo/retención y reintento idempotente tras fallos/reinicio; no borrar recursos sin etiqueta/propiedad | `cleanupPending` y no reconsentir. |
| M-04: tarea en vuelo | Broker evita nuevas tareas en cola al recibir disconnect; tarea activa puede continuar | Cercar/cancelar antes de envío; correlacionar generación de consentimiento con worker; prueba con revocación mientras trabaja, no reportar éxito posterior no autorizado | Flag apagado. |
| M-05: red y socket | Filtro de URL del navegador es defensa en profundidad; broker tiene acceso a Docker | Política de egreso de browser/worker que niegue IP privadas, metadata, aliases y socket, con prueba desde contenedores; minimizar acceso Docker del broker y documentar amenaza | No desplegar. |
| M-06: build | Imágenes separadas definidas | Construir imágenes finales por ID inmutable, revisar dependencias/base, límites y puertos; arrancar/terminar en staging privado | No desplegar. |
| M-07: envío | Worker exige tool_use/tool_result exitosos | Login Meta personal, un prompt inocuo, `muse_chat` confirmado y respuesta en app; verificar que timeout/error no se declara entrega ni se reintenta | No invitar al usuario a enviar. |
| M-08: rollback | Plantillas y rollback histórico, no ensayo final | Apagar flag, detener broker/workers, preservar evidencias mínimas y ejecutar limpieza de perfiles conforme a solicitud sin borrar otros datos | No ampliar piloto. |

**Precisión importante:** [`pilot-consent/route.ts`](../../App/web/src/app/api/muse/pilot-consent/route.ts) marca `cleanupComplete` cuando el broker confirma `disconnect`, pero eso **no prueba la eliminación de ambos volúmenes**. Antes del piloto, cambiar la semántica para que «limpieza completa» exija todas las comprobaciones o mantener el estado pendiente. No prometer «perfil borrado para siempre» sin política de backups. La retirada del contenedor no borra el volumen.

## Procedimiento de ensayo (no ejecutar automáticamente)

1. Revisar host, redes y secretos con operador autorizado. `muse-broker` solo accesible desde la red interna de la app; navegador/worker sin puertos publicados. Registrar IDs de imágenes, no tags mutables.
2. Preparar dos identidades **sintéticas** y volúmenes etiquetados de prueba; no usar cookies/credenciales reales. Prueba de cruce y de no escape de red, incluida una solicitud a metadata/local. Limpiar recursos sintéticos tras verificar.
3. Aplicar migraciones aditivas en copia de base y probar rollback de código sin restaurar base vieja sobre datos posteriores. Verificar tablas de consentimiento/uso y foreign keys.
4. Probar revocación en cuatro momentos: antes de abrir Chrome, tras login sintético, con broker reiniciado y durante tarea en curso. Observar estados `granted`, `cleanupPending`, contenedores y ambos volúmenes; no marcar listo por un HTTP 200 aislado.
5. Obtener revisión adversarial de diffs finales, incluidas llamadas a Docker y red. Registrar hallazgos concretos con dueño y cierre verificable.
6. Activar flag **solo para cuenta registrada acordada**, con secreto distinto de inferencia y sin compartir credenciales por chat. El usuario acepta aviso y hace su login Meta; nadie lo hace por él.
7. Hacer una única consulta inocua; correlacionar respuesta en app con evento exitoso `mcp__muse__muse_chat`. Si la salida es incierta, no repetir automáticamente y revisar el chat de Muse.
8. Revocar, comprobar borrado y rollback; documentar fecha, SHA, logs sanitizados, limpieza de backups/retención y resultado. Mantener flag apagado si cualquier paso falla.

## Estados operativos que debe mostrar la UI

`No autorizado` → `Autorizado sin navegador` → `Navegador abierto, login no verificado` → `Login verificado` → `Envío en curso` → `Confirmado` / `Incierto` / `Error` → `Revocado, limpieza pendiente` → `Limpieza confirmada`. Cada transición necesita evento y hora. **«Confirmado»** solo si la tool de Muse tuvo resultado exitoso y existe respuesta válida; «Incierto» no habilita reenvío automático. La app debe dejar visible «Reintentar limpieza» sin requerir reconsentir.

## Datos y retención que deben decidirse

- Cookies y almacenamiento Chrome; volúmenes Docker y posibles snapshots/backups del host.
- Salidas de Hermes, prompts y logs: qué se guarda, por cuánto tiempo, qué se trunca, quién accede.
- Contador diario de intentos: zona horaria UTC actual, tratamiento de errores y política de purga histórica. El contador se reserva antes de fetch y no se reembolsa un envío incierto.
- Procedimiento de solicitud de acceso/borrado y revocación adicional en Meta. No asumir que borrar el perfil local revoca la sesión del proveedor.

## Señales de parada

Cualquier exposición cruzada, token de operador en contenedor de miembro, capacidad de alcanzar red privada, borrado no verificable, revocación que permite envío tardío, respuesta sin `tool_result` exitoso o UI que afirma éxito ante incertidumbre ⇒ **apagar flag, conservar evidencia mínima sanitizada y no ampliar el piloto**. No usar el dashboard local como test de seguridad.
