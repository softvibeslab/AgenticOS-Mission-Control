Documentación de producto de AgenticOS. Índice: [Home](Home).

# Casos de uso · Visitante

Persona sin sesión. Ve lo público y puede crear una cuenta.

## CU-V01 · Ver la portada

**REQ:** REQ-012, REQ-014  
**Actor:** Visitante

El visitante abre `/` y entiende qué es AgenticOS: bóveda de contexto, ruta y conexión con un asistente.

**Criterios de aceptación**

- La portada responde sin pedir sesión.
- El encabezado y el pie públicos enlazan a acceso, privacidad y términos.
- El texto no afirma que el diagnóstico, la ejecución de flujos o el cobro ya existan como producto terminado. Si la portada promete de más, queda como decisión abierta.

## CU-V02 · Entrar con Google

**REQ:** REQ-001, REQ-002  
**Actor:** Visitante → Miembro

El visitante elige Google en `/login`. Google pide solo identidad. Al volver, entra a `/inicio` o a la ruta `next` interna.

**Criterios de aceptación**

- Sin cliente OAuth configurado, el botón de Google aparece deshabilitado con aviso.
- Un `next` externo se ignora; solo se aceptan rutas internas.
- Tras el callback, las rutas del shell dejan de redirigir a login.

## CU-V03 · Entrar con enlace al correo

**REQ:** REQ-001  
**Actor:** Visitante → Miembro

El visitante pide un enlace de un solo uso. El enlace vence a los 15 minutos y se guarda con hash.

**Criterios de aceptación**

- Un enlace vigente abre sesión.
- Un enlace vencido o ya usado se rechaza.
- En producción, si el correo transaccional no está configurado, el envío no cae a un registro de desarrollo.

## CU-V04 · Leer privacidad, términos y eliminación de datos

**REQ:** REQ-012, REQ-009  
**Actor:** Visitante

El visitante abre `/privacidad`, `/terminos` y `/eliminar-datos` sin sesión.

**Criterios de aceptación**

- Las tres rutas responden sin login.
- Desde Perfil, un miembro llega a las anclas de copia de datos y consentimientos.
- El proceso de borrado del piloto se explica en la página pública; no hay un botón que borre la cuenta al instante.

## CU-V05 · Instalar la app y ver la intro

**REQ:** REQ-011  
**Actor:** Visitante o miembro

El visitante abre `/instalar` y `/intro`. El manifiesto permite instalar en modo aplicación y abrir `/inicio`.

**Criterios de aceptación**

- `/instalar` e `/intro` son públicas.
- El service worker no guarda páginas privadas ni respuestas de `/api`.
- La invitación a instalar no se repite en cada carga una vez descartada o instalada.

## CU-V06 · Leer la guía pública de Muse

**REQ:** REQ-002, REQ-010  
**Actor:** Visitante

`/probar-muse` explica cómo probar Muse. No lee la bóveda ni crea tokens.

**Criterios de aceptación**

- La guía responde sin sesión.
- No muestra contexto, flujos ni tokens de ninguna cuenta.

## CU-V07 · Intentar una ruta privada

**REQ:** REQ-002  
**Actor:** Visitante

Sin cookie de sesión, `/inicio`, `/ruta`, `/boveda`, `/marketplace`, `/perfil`, `/playground`, `/onboarding` y `/conecta-muse` redirigen a `/login?next=…`.

**Criterios de aceptación**

- La redirección ocurre antes de pintar datos de miembro.
- Las APIs privadas responden 401 sin sesión.
