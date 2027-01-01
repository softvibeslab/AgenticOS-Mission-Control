Documentación de producto de AgenticOS. Índice: [Home](Home).

# Casos de uso · Admin / operador

Hoy **no hay panel de administración** dentro de la app. El actor admin es quien opera el piloto: publica la app, cuida la base y revisa que el servicio responda. La pantalla de diseño OP02 (clientes OAuth) no tiene REQ ni código.

## CU-A01 · Comprobar que la app está viva

**REQ:** REQ-013  
**Actor:** Admin

El operador consulta `/api/health`.

**Criterios de aceptación**

- Si la base responde, health devuelve ok y no se cachea.
- Si la base no responde, health devuelve no disponible.
- Health no expone secretos ni datos de miembros.

## CU-A02 · Publicar una versión del piloto

**REQ:** REQ-013  
**Actor:** Admin

El operador construye la imagen, aplica migraciones aditivas y levanta el contenedor detrás de HTTPS.

**Criterios de aceptación**

- El proceso de la app no corre como administrador del sistema.
- Los secretos viven fuera del repositorio.
- Un rollback de código no restaura una base vieja encima de datos nuevos.
- Esta documentación de producto no describe rutas de servidor, puertos ni hosts internos.

## CU-A03 · Conservar el aislamiento por cuenta

**REQ:** REQ-002, REQ-003, REQ-007, REQ-010, REQ-018  
**Actor:** Admin

Mientras el motor sea SQLite, el aislamiento depende de filtrar siempre por el `user.id` de la sesión o del token.

**Criterios de aceptación**

- Las APIs toman el usuario de la sesión, nunca de un id enviado por el cliente.
- Borrar un usuario arrastra su contexto, flujos y vínculo MCP.
- PostgreSQL con políticas de fila sigue pendiente (REQ-018) y es una decisión abierta.

## CU-A04 · No operar miembros desde un panel inexistente

**REQ:** ninguno todavía  
**Actor:** Admin

No hay alta masiva, ni vista de otras cuentas, ni consola de clientes OAuth en la app.

**Criterios de aceptación**

- Un miembro no ve datos de otra cuenta.
- Cualquier pantalla de operación futura necesita REQ, control de acceso y diseño propios.
- OP02 queda fuera del corte hasta esa decisión.

## CU-A05 · Dejar el MCP de miembros en solo lectura

**REQ:** REQ-010, REQ-016  
**Actor:** Admin

El operador no habilita envío de tareas ni ejecución de flujos en el MCP de miembros.

**Criterios de aceptación**

- El contrato público del MCP de miembros son dos lecturas.
- La ejecución de flujos se diseña en REQ-016, con aislamiento, y no se enciende desde esta wiki.
