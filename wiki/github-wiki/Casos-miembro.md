Documentación de producto de AgenticOS. Índice: [Home](Home).

# Casos de uso · Miembro

Persona con sesión. Cada fila de datos le pertenece por `user.id`.

## CU-M01 · Completar o retomar la entrevista

**REQ:** REQ-003, REQ-004  
**Actor:** Miembro

El miembro recorre cinco pasos en `/onboarding`, guarda borrador y confirma.

**Criterios de aceptación**

- Puede salir y retomar el paso guardado.
- Confirmar exige nombre, zona horaria, proyecto, objetivo y tarea, más el aviso de consentimiento vigente.
- Un guardado con revisión vieja se rechaza y pide recargar.
- Inicio muestra «Retoma tu entrevista» mientras haya borrador distinto del confirmado.

## CU-M02 · Ver Inicio con el contexto confirmado

**REQ:** REQ-004  
**Actor:** Miembro

Inicio saluda con el nombre preferido y muestra proyecto, objetivo y la tarea elegida.

**Criterios de aceptación**

- Sin contexto, invita a empezar la entrevista.
- Con contexto, el chip dice «Contexto guardado» si no hay borrador pendiente.
- Diagnóstico, casos personalizados y podcast se anuncian como todavía no generados.
- El estado de Muse en Inicio debería leer el vínculo real (hoy el texto está fijo; ver REQ-004).

## CU-M03 · Consultar Mi bóveda

**REQ:** REQ-006  
**Actor:** Miembro

`/boveda` muestra el contexto confirmado en ocho pilares.

**Criterios de aceptación**

- Sin confirmación, la bóveda está vacía y no inventa documentos.
- Un borrador nuevo no reemplaza la última versión confirmada.
- La carga de archivos se anuncia como próximamente (REQ-017).
- Otra cuenta no ve este contexto.

## CU-M04 · Recorrer Mi ruta de demostración

**REQ:** REQ-005  
**Actor:** Miembro

`/ruta` muestra niveles y misiones de ejemplo.

**Criterios de aceptación**

- La insignia «Datos de ejemplo» es visible.
- El avance no se presenta como diagnóstico verificado.
- Los nombres de nivel coinciden con el catálogo que el dueño de producto elija (hoy hay más de un catálogo en las fuentes).

## CU-M05 · Crear y editar un borrador en el Playground

**REQ:** REQ-007  
**Actor:** Miembro

El miembro crea un flujo desde plantilla o en blanco, lo edita y lo guarda.

**Criterios de aceptación**

- El borrador persiste por cuenta y se reabre.
- **Ejecutar** permanece deshabilitado.
- Un id ajeno o inexistente no filtra datos.
- Un guardado con versión vieja se rechaza.

## CU-M06 · Explorar el Marketplace de demostración

**REQ:** REQ-008  
**Actor:** Miembro

`/marketplace` lista fichas fijas con búsqueda y filtros.

**Criterios de aceptación**

- La insignia «Datos de ejemplo» es visible.
- No hay flujo de cobro.
- Una búsqueda sin resultados muestra un estado vacío útil.

## CU-M07 · Ver perfil y cerrar sesión

**REQ:** REQ-009, REQ-002  
**Actor:** Miembro

Perfil muestra la cuenta, enlaces de privacidad y el botón para salir.

**Criterios de aceptación**

- Cerrar sesión impide volver a las vistas privadas con el botón Atrás.
- Pedir copia y gestionar consentimientos llevan a las anclas de privacidad.
- El chip de conexión debería reflejar el vínculo MCP (hoy dice «Desconectado» fijo).
- Notificaciones e idioma no deberían quedar como enlaces muertos.

## CU-M08 · Crear o revocar el acceso MCP

**REQ:** REQ-010  
**Actor:** Miembro

En `/conecta-muse` el miembro acepta el aviso, crea un token y puede revocarlo.

**Criterios de aceptación**

- El token se muestra una sola vez y en la base solo queda el hash.
- Revocar invalida las llamadas siguientes.
- El aviso deja claro que el acceso es de solo lectura y no envía tareas.
- La pantalla no debería marcar una función real como «Datos de ejemplo».

## CU-M09 · Consumir el MCP con un cliente

**REQ:** REQ-010  
**Actor:** Miembro (a través de un cliente MCP)

El cliente llama `POST /api/mcp` con el token. Puede listar herramientas y pedir `mi_contexto` o `mis_workflows`.

**Criterios de aceptación**

- Sin token válido, la llamada se rechaza.
- `GET` y `DELETE` no abren un stream.
- `tools/list` publica solo las dos herramientas de lectura.
- `mi_contexto` devuelve únicamente el contexto confirmado de esa cuenta.
- Una herramienta desconocida se rechaza y no dispara acciones externas.

## CU-M10 · Usar el shell y la navegación

**REQ:** REQ-014  
**Actor:** Miembro

En móvil hay barra inferior; en escritorio, barra lateral. Los seis destinos son Inicio, Mi ruta, Mi bóveda, Playground, Marketplace y Perfil.

**Criterios de aceptación**

- La ruta activa se distingue.
- Perfil también se abre desde el encabezado.
- El chip de sincronización debería decir el estado real o no mostrarse como si ya hubiera sincronía.
