Documentación de producto de AgenticOS. Índice: [Home](Home).

# Requerimientos · estado real contra el código

Los 18 REQ salen del inventario de descubrimiento. El estado de esta página se contrastó con el código de `App/web` (páginas, APIs y almacenes). Cada REQ conserva su ficha larga del descubrimiento.

**Criterio de estado**

- **Listo:** la función existe, persiste datos reales de la cuenta y se puede usar con sesión.
- **Demo o stub:** la pantalla existe y muestra datos de ejemplo o fichas fijas.
- **Pendiente:** está nombrado y no hay motor, carga ni migración.

Hay un reporte QA interno. Esta tabla corrige dos lecturas del inventario cuando el código ya no coincide: Mi ruta y Marketplace **sí** pintan la insignia «Datos de ejemplo» porque `PageHeader` la muestra por defecto.

## Tabla de los 18 REQ

| ID | Título | Estado | Qué hay hoy | Ficha |
| --- | --- | --- | --- | --- |
| REQ-001 | Autenticación con Google y enlace mágico | Listo | `/login`: Google (identidad) y enlace de un solo uso. Sesión de 14 días. | [REQ-001](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-001-autenticacion-google-y-enlace-magico.md) |
| REQ-002 | Sesión y rutas protegidas | Listo | El proxy redirige si no hay cookie; cada página privada llama `requireSession()`. | [REQ-002](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-002-sesion-y-rutas-protegidas.md) |
| REQ-003 | Entrevista y contexto por cuenta | Listo | `/onboarding` en cinco pasos. Borrador y confirmado en `member_context`. | [REQ-003](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-003-entrevista-y-contexto-por-cuenta.md) |
| REQ-004 | Inicio del miembro | Listo | `/inicio` lee el contexto confirmado. El estado de Muse sigue escrito fijo. | [REQ-004](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-004-inicio-del-miembro.md) |
| REQ-005 | Mi ruta | Demo o stub | `/ruta` usa `sample-data.ts` (Curioso → Ecosistema) y muestra «Datos de ejemplo». | [REQ-005](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-005-mi-ruta-de-demostracion.md) |
| REQ-006 | Bóveda de contexto confirmado | Listo (parcial) | `/boveda` muestra los 8 pilares. Archivos: «próximamente» (eso es REQ-017). | [REQ-006](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-006-boveda-de-contexto-confirmado.md) |
| REQ-007 | Playground de borradores | Listo | Crear, editar y guardar flujos. **Ejecutar** está deshabilitado. | [REQ-007](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-007-playground-de-borradores.md) |
| REQ-008 | Marketplace | Demo o stub | Cuatro fichas fijas, búsqueda y filtros. Sin cobro. Insignia visible. | [REQ-008](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-008-marketplace-de-demostracion.md) |
| REQ-009 | Perfil y cierre de sesión | Listo | Cuenta real y cierre de sesión. El chip de Muse dice «Desconectado» fijo. | [REQ-009](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-009-perfil-y-cierre-de-sesion.md) |
| REQ-010 | Vínculo Muse y MCP | Listo | Token de solo lectura, revocable. MCP: `mi_contexto` y `mis_workflows`. | [REQ-010](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-010-vinculo-muse-y-mcp.md) |
| REQ-011 | PWA e intro | Listo | Manifiesto, service worker que no cachea lo privado, `/instalar`, `/intro`. | [REQ-011](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-011-pwa-e-intro.md) |
| REQ-012 | Portada y páginas públicas | Listo | `/`, `/privacidad`, `/terminos`, `/eliminar-datos`. | [REQ-012](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-012-portada-y-paginas-legales.md) |
| REQ-013 | Salud, SQLite y despliegue | Listo | `/api/health`, SQLite, contenedor. Health no publica versión. | [REQ-013](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-013-salud-sqlite-y-despliegue.md) |
| REQ-014 | Shell, navegación y marca | Listo | Seis destinos. El chip «Sincronización pendiente» está fijo. | [REQ-014](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-014-shell-navegacion-y-marca.md) |
| REQ-015 | Diagnóstico y ruta real | Pendiente | Perfil dice «sin diagnóstico». No hay motor ni rúbrica versionada. | [REQ-015](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-015-diagnostico-y-ruta-real.md) |
| REQ-016 | Ejecución de flujos y copiloto | Pendiente | El Playground guarda; no ejecuta. | [REQ-016](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-016-ejecucion-de-flujos.md) |
| REQ-017 | Carga de fuentes en la bóveda | Pendiente | No hay subida de archivos ni texto pegado como fuente. | [REQ-017](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-017-carga-de-fuentes.md) |
| REQ-018 | PostgreSQL y aislamiento | Pendiente | El runtime es SQLite. No hay políticas de fila. | [REQ-018](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/requerimientos/REQ-018-postgresql-y-aislamiento.md) |

## Matices que el estado «Listo» no esconde

Estos puntos no cambian el estado a pendiente; sí cambian lo que un miembro ve:

1. **Inicio, Perfil y el shell** no leen `muse_link`. Un miembro con token vigente puede ver «pendiente» o «Desconectado».
2. **`/conecta-muse`** es una función real y todavía muestra la insignia «Datos de ejemplo».
3. **Mi ruta y Marketplace** son demo y sí marcan «Datos de ejemplo».
4. **La bóveda** guarda el contexto de la entrevista, no un archivo de documentos.
5. **El MCP de miembros** es de solo lectura. No ejecuta flujos ni envía tareas.

## Relación con casos de uso y pruebas

- Casos por actor: [casos de uso](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/casos-de-uso/README.md)
- Matriz QA: [plan de pruebas](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/plan-de-pruebas.md)
- Pantallas: [wireframes](https://github.com/softvibeslab/AgenticOS-Mission-Control/blob/cursor/wiki-documentacion-completa-efd1/wiki/wireframes.md)
