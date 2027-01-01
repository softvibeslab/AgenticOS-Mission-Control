# REQ-001 · Autenticación con Google y enlace mágico

> Reporte de descubrimiento. Todo el contenido es **Propuesto IA** y está sin aprobar hasta que el PO decida.

| Campo | Valor |
| --- | --- |
| Readiness | EN REVISION |
| Carril | Descubrimiento · propuesta sin aprobar |
| Solicitante | Equipo AgenticOS |
| PO | Pendiente de nombrar |
| Fecha | 2026-12-17 |
| Versión | v1 |
| Estado del diseño | Pantalla /login implementada en código |
| Estado en código | Listo en código |

## 1. Resumen

**Indicadores**

| Preguntas bloqueantes abiertas | Criterios aceptados por el PO | Subtareas validadas | Horas planeadas |
| --- | --- | --- | --- |
| 3 | 0 de 6 | 0 de 8 | 19 |

**Qué se va a construir**

El miembro entra a AgenticOS con Google (solo si hay cliente OAuth) o con un enlace de un solo uso que vence en 15 minutos. Better Auth guarda la sesión 14 días, cifra tokens de proveedor y solo enlaza cuentas de Google con el mismo correo verificado. Sin Resend, el desarrollo escribe el enlace en la terminal y en .data/dev-mail.log; en producción el envío falla a propósito (App/web/src/lib/auth.ts, App/web/src/lib/email.ts, App/web/README.md).

**Historia:** Como miembro quiero entrar con Google o con un enlace a mi correo para usar mi cuenta sin compartir una contraseña de AgenticOS.

**Épicas**

- EP-01 Acceso del miembro
- EP-02 Identidad verificada

**Fuera de alcance**

- Facebook, WhatsApp, LinkedIn, Apple y ChatGPT, mostrados como Próximamente en LoginForm.tsx
- Scopes de Gmail, Drive o Calendar
- Contraseña propia de AgenticOS

**Qué falta para arrancar desarrollo**

- **Vigencia:** el PO confirma o cambia los 14 días de auth.ts:20.
- **Correo:** decidir si Resend entra al piloto (README.md, tabla de acceso).
- **Vinculación:** responder si el enlace mágico puede unirse a Google.

**Integraciones y contratos**

| Elemento | Tipo | Cambio esperado | Responsable |
| --- | --- | --- | --- |
| Google OAuth | OIDC | Identidad openid email profile | SE |
| Resend | Correo transaccional | Entrega del enlace mágico | IN |
| Better Auth | Librería | Sesión, magic link y callback | BE |

**Fuentes de esta versión**

| Fuente | Lectura |
| --- | --- |
| App/web/src/lib/auth.ts | completa |
| App/web/src/lib/auth-config.ts | completa |
| App/web/src/lib/email.ts | completa |
| App/web/src/app/login/LoginForm.tsx | completa |
| App/web/src/app/login/page.tsx | completa |
| App/web/README.md | completa |
| App/web/DEPLOYMENT.md | parcial |

## 2. Bloqueantes y preguntas

| ID | Área | Pregunta o supuesto | Recomendación IA | Si sale mal | Responde | Decisión | Bloquea | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q-01 | SE · Seguridad | ¿La sesión de 14 días con renovación diaria de auth.ts:19-21 queda como política? | Mantener 14 días en el piloto y registrarla como decisión, no como comentario. | Una vigencia distinta cambia el riesgo de sesión robada y los criterios de prueba. | PO | — | Sí | Abierta |
| Q-02 | IN · Infra / DevOps | ¿El piloto debe entregar enlaces con Resend antes de abrir el acceso por correo? | No anunciar el enlace por correo hasta tener dominio verificado y EMAIL_FROM. | Sin eso, el botón sigue apagado en producción o el equipo cae en el log de desarrollo. | PO | — | Sí | Abierta |
| Q-03 | SE · Seguridad | ¿Un correo verificado por enlace mágico puede unirse a una cuenta Google ya existente? | No ampliar trustedProviders hasta una prueba de las dos direcciones con cuentas simuladas. | Unir de más fusiona bóvedas; no unir deja a la misma persona con dos cuentas. | PO | — | Sí | Abierta |
| Q-04 | PM · PM / Gobierno | ¿Facebook, WhatsApp, LinkedIn, Apple y ChatGPT salen del MVP o siguen como Próximamente? | Dejarlos visibles como Próximamente, sin implementarlos en este corte. | Implementarlos ahora abre scopes y revisiones que este código no cubre. | PO | — | No | Abierta |

## 3. Tareas (Fase 6)

**Desglose de tareas (WBS)**

| ID | Tarea | Área | Fase | Depende de | Horas |
| --- | --- | --- | --- | --- | --- |
| 1 | Confirmar el contrato de acceso ya escrito | SE | F0 | — |  |
| 1.1 | Contrastar README de acceso con auth.ts y LoginForm.tsx | SE | F0 | — | 2 |
| 1.2 | Listar variables de Google y Resend sin copiar sus valores | IN | F0 | 1.1 | 1 |
| 2 | Cerrar decisiones de sesión y vinculación | SE | F1 | — |  |
| 2.1 | Documentar la vigencia que el PO confirme | SE | F1 | — | 2 |
| 2.2 | Definir si el enlace mágico entra a trustedProviders | SE | F1 | 2.1 | 3 |
| 3 | Cubrir los huecos de prueba del acceso | QA | F2 | — |  |
| 3.1 | Agregar la prueba prevista de safeNext | QA | F2 | — | 3 |
| 3.2 | Agregar la prueba prevista de envío ausente en producción | QA | F2 | 3.1 | 3 |
| 4 | Verificar el recorrido de acceso | QA | F3 | — |  |
| 4.1 | Recorrer Google deshabilitado y enlace de desarrollo con buzón simulado | QA | F3 | — | 3 |
| 4.2 | Revisar que el callback no pida scopes de Gmail, Drive ni Calendar | SE | F3 | 4.1 | 2 |

**Planeación por fase**

| Fase | Horas totales | Fecha inicio | Fecha fin | Hito de salida | Aprobada por PO |
| --- | --- | --- | --- | --- | --- |
| F0 Descubrimiento | 3 | Pendiente | Pendiente | Contrato citado y huecos listados. | Pendiente |
| F1 Contrato | 5 | Pendiente | Pendiente | Respuestas del PO registradas en una versión nueva. | Pendiente |
| F2 Construcción | 6 | Pendiente | Pendiente | Pruebas previstas en rojo y luego en verde. | Pendiente |
| F3 Verificación | 5 | Pendiente | Pendiente | Evidencia de botones, aviso y destino interno. | Pendiente |

**Gate**

- [ ] El PO aprueba el desglose y las horas propuestas
- [ ] Personas asignadas por área

## 4. Criterios y pruebas

**Criterios de aceptación**

| ID | Criterio (Dado / Cuando / Entonces) | Tipo | Estado PO |
| --- | --- | --- | --- |
| AC-01 | Dado un entorno con GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET (auth-config.ts:4), cuando la persona pulsa Continuar con Google en LoginForm.tsx:74, entonces el cliente pide el proveedor google y conserva la ruta interna next. | Funcional | Propuesto IA |
| AC-02 | Dado un entorno sin esas variables, cuando se pinta /login, entonces el botón de Google queda deshabilitado y se muestra el aviso de LoginForm.tsx:82. | Negativo | Propuesto IA |
| AC-03 | Dado un correo válido y Resend configurado, cuando se pide el enlace, entonces el mensaje dice que es de un solo uso y vence en 15 minutos (email.ts:18 y auth.ts:45). | Funcional | Propuesto IA |
| AC-04 | Dado NODE_ENV=production sin RESEND_API_KEY o EMAIL_FROM, cuando se intenta enviar el enlace, entonces sendMagicLinkEmail lanza error (email.ts:43-44) y el botón permanece deshabilitado (LoginForm.tsx:99). | Negativo | Propuesto IA |
| AC-05 | Dado next con esquema externo o doble diagonal, cuando safeNext evalúa el parámetro (login/page.tsx:64-66), entonces el destino es /inicio. | Borde | Propuesto IA |
| AC-06 | Dado un segundo proveedor que no es google, cuando Better Auth evalúa accountLinking (auth.ts:26-29), entonces no se une la cuenta solo por el texto del correo. | Negativo | Propuesto IA |

**Escenarios de prueba**

| ID | AC cubiertos | Tipo | Resultado esperado | Datos | Nivel de prueba | Estado PO |
| --- | --- | --- | --- | --- | --- | --- |
| ESC-01 | AC-01 | Feliz | La llamada social usa provider google y callbackURL interno. | DS-01 | UI | Propuesto IA |
| ESC-02 | AC-02 | Configuración ausente | Botón deshabilitado y texto de variables faltantes. | DS-02 | UI | Propuesto IA |
| ESC-03 | AC-03 | Feliz | El HTML del correo anuncia un solo uso y 15 minutos. | DS-01 | Unitaria | Propuesto IA |
| ESC-04 | AC-04 | Producción sin correo | La función lanza y no escribe el enlace en el log de desarrollo. | DS-02 | Unitaria | Propuesto IA |
| ESC-05 | AC-05 | Open redirect | Destino forzado a /inicio. | DS-03 | Unitaria | Propuesto IA |
| ESC-06 | AC-06 | Vinculación | trustedProviders permanece solo google. | DS-03 | Unitaria | Propuesto IA |

**Datos de prueba (simulados)**

| ID | Descripción | Registros | Validado PO |
| --- | --- | --- | --- |
| DS-01 | Cuenta simulada persona.ensayo@example.test con cliente OAuth de laboratorio y buzón simulado. | 1 | Propuesto IA |
| DS-02 | Entorno simulado sin variables de Google ni de Resend. | 1 | Propuesto IA |
| DS-03 | Valores next simulados: /inicio, //example.test y https://example.test/robo. | 3 | Propuesto IA |

**Cobertura**

| AC | Escenarios | Estado |
| --- | --- | --- |
| AC-01 | ESC-01 | Cubierto |
| AC-02 | ESC-02 | Cubierto |
| AC-03 | ESC-03 | Cubierto |
| AC-04 | ESC-04 | Cubierto |
| AC-05 | ESC-05 | Cubierto |
| AC-06 | ESC-06 | Cubierto |

**Pares TDD (RED → GREEN)**

| ID | AC / REQ | Tarea |
| --- | --- | --- |
| T01-test | AC-05 | Escribir tests/auth-next.test.mts con destinos externos simulados. |
| T01-impl | AC-05 | Ajustar safeNext solo si un caso simulado no cae en /inicio. |
| T02-test | AC-04 | Escribir el caso de producción sin Resend en tests/auth-magic-link.test.mts. |
| T02-impl | AC-04 | Conservar el throw de email.ts:43 y el botón deshabilitado. |
| T03-test | AC-02 | Escribir el caso de Google ausente en tests/auth-google.test.mts. |
| T03-impl | AC-02 | Mantener googleEnabled en false cuando falten las dos variables. |
| T04-test | AC-06 | Fijar trustedProviders en una prueba de configuración. |
| T04-impl | AC-06 | No agregar proveedores hasta que Q-03 se responda. |

## 5. Fases

| Fase | Contenido | REQ cubiertos | Salida |
| --- | --- | --- | --- |
| F0 Descubrimiento | Lectura del acceso ya implementado. | REQ-001 | Contrato citado y huecos listados. |
| F1 Contrato | Decisiones de vigencia, correo y vinculación. | REQ-001 | Respuestas del PO registradas en una versión nueva. |
| F2 Construcción | Pruebas que hoy no existen para next y producción sin Resend. | REQ-001 | Pruebas previstas en rojo y luego en verde. |
| F3 Verificación | Recorrido de /login sin datos reales. | REQ-001 | Evidencia de botones, aviso y destino interno. |

## 6. Reglas, roles y riesgos

**Reglas de negocio**

| ID | Regla | Fuente | Ejemplo |
| --- | --- | --- | --- |
| BR-01 | Google solo se ofrece si existen GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET. | App/web/src/lib/auth-config.ts:4 | Sin esas variables el botón queda deshabilitado. |
| BR-02 | El enlace mágico vence en 15 minutos y el token se guarda hasheado. | App/web/src/lib/auth.ts:44-46 | Un enlace usado o vencido no abre sesión. |
| BR-03 | La sesión dura 14 días y se renueva al día. | App/web/src/lib/auth.ts:19-21 | El comentario del código marca esa duración como propuesta por confirmar. |
| BR-04 | El enlace automático de cuentas solo confía en Google y exige el mismo correo verificado. | App/web/src/lib/auth.ts:26-29 | Otro proveedor no se une solo por coincidir el texto del correo. |
| BR-05 | Sin Resend, producción no envía el enlace; desarrollo lo anota en consola y en .data/dev-mail.log. | App/web/src/lib/email.ts:43-51 | NODE_ENV=production y sin API key lanza error. |
| BR-06 | La redirección next solo acepta una ruta interna que empiece con / y no con //. | App/web/src/app/login/page.tsx:64-66 | next=https://otro.example se ignora y va a /inicio. |

**Roles**

| Rol | Qué puede hacer | Qué no puede hacer |
| --- | --- | --- |
| Miembro | Entrar con Google o pedir un enlace a su correo. | Elegir la ruta next hacia un sitio externo. |
| Visitante | Ver /login. | Abrir el shell de la app sin sesión. |

**Requisitos no funcionales**

| ID | Atributo | Requisito medible |
| --- | --- | --- |
| NFR-01 | Confidencialidad | encryptOAuthTokens está activo en App/web/src/lib/auth.ts:25. |
| NFR-02 | Disponibilidad del correo | El botón de enlace se deshabilita en producción si no hay entrega (LoginForm.tsx:99). |

**Dependencias y riesgos**

| Tipo | Descripción | Mitigación | Responsable |
| --- | --- | --- | --- |
| Riesgo | La duración de 14 días está comentada como propuesta por confirmar en auth.ts:20. | El PO fija la vigencia antes de tratarla como política cerrada. | SE |
| Dependencia | Google y Resend dependen de variables que no viven en el repositorio. | El entorno sin llaves degrada el botón o el envío, no inventa un acceso. | IN |
| Riesgo | DEPLOYMENT.md registra que el login completo con Google en el dominio temporal aún requería prueba del usuario. | Repetir el recorrido con una cuenta de ensayo antes de salir de modo prueba. | QA |

## 7. Documento de requerimientos

### I. Especificación Funcional

| ID | Rol (dentro de la aplicación) | Épica | Nombre |
| --- | --- | --- | --- |
| REQ-001 | Miembro | EP-01 Acceso del miembro; EP-02 Identidad verificada | Autenticación con Google y enlace mágico |

**Historia:** Como miembro quiero entrar con Google o con un enlace a mi correo para usar mi cuenta sin compartir una contraseña de AgenticOS.

**Criterios de aceptación:** ver la sección 4.

**A. Diagrama de proceso de negocio**

1. La persona abre /login.
2. Elige Google o escribe su correo.
3. Google devuelve identidad o el correo entrega el enlace.
4. Better Auth abre la sesión.
5. safeNext lleva a una ruta interna.

Flujos alternos y de error:

- Sin cliente Google, el botón no se pulsa.
- Sin Resend en producción, el envío falla.
- next externo se sustituye por /inicio.
- El enlace vence a los 15 minutos.

**B. Dependencias y precondiciones**

| Tipo | Descripción | Mitigación / recomendación | Responsable |
| --- | --- | --- | --- |
| Dependencia | Google y Resend dependen de variables que no viven en el repositorio. | El entorno sin llaves degrada el botón o el envío, no inventa un acceso. | IN |
| Bloqueante Q-01 | ¿La sesión de 14 días con renovación diaria de auth.ts:19-21 queda como política? | Mantener 14 días en el piloto y registrarla como decisión, no como comentario. | PO |
| Bloqueante Q-02 | ¿El piloto debe entregar enlaces con Resend antes de abrir el acceso por correo? | No anunciar el enlace por correo hasta tener dominio verificado y EMAIL_FROM. | PO |
| Bloqueante Q-03 | ¿Un correo verificado por enlace mágico puede unirse a una cuenta Google ya existente? | No ampliar trustedProviders hasta una prueba de las dos direcciones con cuentas simuladas. | PO |

**C. Reglas de negocio:** ver la sección 6.

**D. Maquetas y prototipos**

La pantalla de acceso está en App/web/src/app/login/LoginForm.tsx. No hay maqueta firmada en este expediente.

| Pantalla / componente | Existe en el diseño | Observaciones |
| --- | --- | --- |
| /login | Sí, en código | LoginForm.tsx muestra Google, correo y la lista Próximamente. |
| Correo del enlace | Sí, en código | email.ts arma HTML de AgenticOS sin adjuntar secretos. |

### II. Especificación Técnica

**A. Consideraciones de diseño de solución**

- Better Auth vive en el servidor; el cliente solo llama authClient (auth-client.ts).
- Los tokens de proveedor se cifran y no se agregan scopes de buzón o calendario (auth.ts:37-38).
- El log de desarrollo del enlace no debe existir en producción (email.ts:43).

**B. Descripción de la estructura de datos**

| Campo | Tipo | Obligatorio | Descripción | Tamaño | Observaciones |
| --- | --- | --- | --- | --- | --- |
| email | texto | Sí para el enlace | Correo que pide el formulario | Por definir | Propuesto IA · BR-05 |
| next | ruta | No | Destino interno posterior al acceso | Por definir | Propuesto IA · BR-06 |
| session.expiresIn | segundos | Sí | Vigencia propuesta de 14 días | Por definir | Propuesto IA · BR-03 |

### III. Control documental

**A. Firmas de aceptación**

| Nombre | RACI | Fecha y firma |
| --- | --- | --- |
| PO | A | Pendiente |
| Seguridad | C | Pendiente |
| Backend | R | Pendiente |

**B. Control de versiones**

| Versión | Fecha | Realizado por | Resumen del cambio |
| --- | --- | --- | --- |
| v1 | 2026-12-17 | — | Reporte de descubrimiento generado. Primer inventario del acceso ya implementado en la app. |

