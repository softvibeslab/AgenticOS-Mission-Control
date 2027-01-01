# Preguntas bloqueantes abiertas

Generado desde `wiki/data/*.json`. Solo entran preguntas con Bloquea = Sí y Estado = Abierta. Ninguna se cierra en esta versión.

## PM · PM / Gobierno

### REQ-003 Q-01 · Aviso

¿El texto contexto-piloto-2026-12-05-v1 puede seguir usándose mientras el aviso legal siga en borrador?

- **Recomendación IA:** Sí para el piloto, sin ampliar el consentimiento a redes ni a Muse.
- **Si sale mal:** Cambiar el texto obliga a pedir de nuevo el aviso; ampliarlo contradice context-schema.ts:2.
- **Responde:** PO
- **Requerimiento:** [REQ-003 Entrevista y contexto por cuenta](requerimientos/REQ-003-entrevista-y-contexto-por-cuenta.md)

### REQ-004 Q-02 · Producto

¿Diagnóstico, casos personalizados y podcast entran al siguiente corte o siguen fuera de Inicio?

- **Recomendación IA:** Siguen fuera hasta tener reglas propias. No inventar tarjetas.
- **Si sale mal:** Pintarlos con sample-data repetiría el problema que Inicio ya evitó.
- **Responde:** PO
- **Requerimiento:** [REQ-004 Inicio con el contexto confirmado](requerimientos/REQ-004-inicio-del-miembro.md)

### REQ-005 Q-02 · Catálogo

¿Los niveles oficiales son Curioso/Con contexto/Autónomo/Ecosistema o Explorador/Operador/Delegador/Orquestador?

- **Recomendación IA:** No implementar la ruta real hasta elegir un catálogo. La demo conserva las etiquetas de sample-data.ts.
- **Si sale mal:** Elegir en silencio deja dos productos distintos.
- **Responde:** PO
- **Requerimiento:** [REQ-005 Mi ruta con datos de ejemplo](requerimientos/REQ-005-mi-ruta-de-demostracion.md)

### REQ-008 Q-02 · Monetización

¿Premium sigue sin cobro hasta una decisión de suscripción?

- **Recomendación IA:** Sí. No agregar pasarela en este corte.
- **Si sale mal:** Cobrar ahora no tiene plan, precio ni proveedor en el código.
- **Responde:** PO
- **Requerimiento:** [REQ-008 Marketplace de demostración](requerimientos/REQ-008-marketplace-de-demostracion.md)

### REQ-009 Q-02 · Borrado

¿El borrado del piloto sigue siendo solo por correo?

- **Recomendación IA:** Sí, hasta definir plazos y qué copias alcanza.
- **Si sale mal:** Un botón sin proceso puede prometer un borrado que la base y los respaldos no cumplen.
- **Responde:** PO
- **Requerimiento:** [REQ-009 Perfil, privacidad y cierre de sesión](requerimientos/REQ-009-perfil-y-cierre-de-sesion.md)

### REQ-012 Q-01 · Mensaje

¿La portada debe decir que la ruta y la conexión del asistente están en avance, no listas por completo?

- **Recomendación IA:** Sí, alinear el texto con Inicio, con la ruta de ejemplo y con el MCP de solo lectura.
- **Si sale mal:** Dejar la frase actual puede leerse como una promesa ya cumplida.
- **Responde:** PO
- **Requerimiento:** [REQ-012 Portada, aviso y términos](requerimientos/REQ-012-portada-y-paginas-legales.md)

### REQ-012 Q-02 · Legal

¿Quién cierra el aviso y en qué fecha deja de mostrarse el banner de borrador?

- **Recomendación IA:** No cambiar el flag en código hasta una revisión humana fuera de este reporte.
- **Si sale mal:** Marcarlo true sin revisión presenta un borrador como definitivo.
- **Responde:** PO
- **Requerimiento:** [REQ-012 Portada, aviso y términos](requerimientos/REQ-012-portada-y-paginas-legales.md)

### REQ-015 Q-01 · Rúbrica

¿Qué nombres de nivel y qué puntaje máximo quedan vigentes?

- **Recomendación IA:** No implementar hasta publicar una rúbrica versionada. Mientras, Perfil sigue en sin diagnóstico.
- **Si sale mal:** Elegir uno en el código contradice la otra fuente.
- **Responde:** PO
- **Requerimiento:** [REQ-015 Diagnóstico y ruta con evidencia](requerimientos/REQ-015-diagnostico-y-ruta-real.md)

## UX · UX/UI

### REQ-005 Q-01 · Honestidad

¿Mi ruta lleva ya la insignia Datos de ejemplo y un texto de que no es tu avance?

- **Recomendación IA:** Sí, antes de seguir el piloto. No cambiar todavía los números.
- **Si sale mal:** Sin insignia, el miembro puede creer que ya completó misiones.
- **Responde:** PO
- **Requerimiento:** [REQ-005 Mi ruta con datos de ejemplo](requerimientos/REQ-005-mi-ruta-de-demostracion.md)

### REQ-008 Q-01 · Honestidad

¿Marketplace muestra Datos de ejemplo hasta que el catálogo deje de ser fijo?

- **Recomendación IA:** Sí.
- **Si sale mal:** Sin insignia parece una tienda operable.
- **Responde:** PO
- **Requerimiento:** [REQ-008 Marketplace de demostración](requerimientos/REQ-008-marketplace-de-demostracion.md)

### REQ-014 Q-01 · Chip

¿El chip de sincronización sigue fijo o pasa a leer el estado del vínculo y de Hermes?

- **Recomendación IA:** Dejarlo en pendiente de Hermes y no usarlo como estado del token MCP.
- **Si sale mal:** Un chip verde prematuro diría que la bóveda ya vive en Hermes.
- **Responde:** PO
- **Requerimiento:** [REQ-014 Shell, navegación y marca](requerimientos/REQ-014-shell-navegacion-y-marca.md)

## IN · Infra / DevOps

### REQ-001 Q-02 · Correo

¿El piloto debe entregar enlaces con Resend antes de abrir el acceso por correo?

- **Recomendación IA:** No anunciar el enlace por correo hasta tener dominio verificado y EMAIL_FROM.
- **Si sale mal:** Sin eso, el botón sigue apagado en producción o el equipo cae en el log de desarrollo.
- **Responde:** PO
- **Requerimiento:** [REQ-001 Autenticación con Google y enlace mágico](requerimientos/REQ-001-autenticacion-google-y-enlace-magico.md)

### REQ-013 Q-01 · Operación

¿El piloto puede seguir sin copia externa ni alerta cuando /api/health falle?

- **Recomendación IA:** No abrirlo a más personas hasta tener al menos alerta del healthcheck.
- **Si sale mal:** Una base dañada puede pasar horas sin que alguien lo note.
- **Responde:** PO
- **Requerimiento:** [REQ-013 Salud, SQLite y despliegue del piloto](requerimientos/REQ-013-salud-sqlite-y-despliegue.md)

### REQ-018 Q-01 · Motor

¿El siguiente corte migra a PostgreSQL con RLS o formaliza SQLite como motor del piloto?

- **Recomendación IA:** Formalizar SQLite para el piloto y abrir la migración solo con respaldo, ensayo y pruebas de dos cuentas.
- **Si sale mal:** Migrar sin ensayo corta el piloto; quedarse sin decirlo deja un comentario que parece ya hecho.
- **Responde:** PO
- **Requerimiento:** [REQ-018 PostgreSQL y aislamiento por tenant](requerimientos/REQ-018-postgresql-y-aislamiento.md)

## DA · Data

### REQ-006 Q-01 · Alcance

¿La bóveda del piloto es solo el contexto confirmado o incluye archivos?

- **Recomendación IA:** Dejar los archivos en REQ-017. Esta pantalla sigue siendo el contexto.
- **Si sale mal:** Mezclarlas haría pasar la entrevista por un repositorio de documentos.
- **Responde:** PO
- **Requerimiento:** [REQ-006 Bóveda del contexto confirmado](requerimientos/REQ-006-boveda-de-contexto-confirmado.md)

### REQ-015 Q-02 · Evidencia

¿Qué evidencia mínima sube un nivel y cuál solo lo deja provisional?

- **Recomendación IA:** Sin flujos ejecutados, no hay nivel verificado.
- **Si sale mal:** Subir de nivel por la entrevista sola contradice inicio/page.tsx:50.
- **Responde:** PO
- **Requerimiento:** [REQ-015 Diagnóstico y ruta con evidencia](requerimientos/REQ-015-diagnostico-y-ruta-real.md)

### REQ-017 Q-01 · Formatos

¿La primera carga acepta solo texto pegado, o también PDF, y con qué tope?

- **Recomendación IA:** No construir la subida hasta fijar tipo, tope y borrado.
- **Si sale mal:** Aceptar de más complica aislamiento y retención.
- **Responde:** PO
- **Requerimiento:** [REQ-017 Carga de fuentes en la bóveda](requerimientos/REQ-017-carga-de-fuentes.md)

### REQ-018 Q-02 · Tenant

¿La unidad sigue siendo la cuenta individual o habrá organizaciones?

- **Recomendación IA:** Cuenta individual, como ONBOARDING.md, hasta una decisión distinta.
- **Si sale mal:** Modelar organizaciones ahora cambia todas las tablas.
- **Responde:** PO
- **Requerimiento:** [REQ-018 PostgreSQL y aislamiento por tenant](requerimientos/REQ-018-postgresql-y-aislamiento.md)

## BE · Backend

### REQ-007 Q-01 · Ejecución

¿Este corte sigue prohibiendo cualquier ejecución, incluida una simulación local?

- **Recomendación IA:** Sí. La ejecución se diseña en REQ-016, con aislamiento.
- **Si sale mal:** Encender Ejecutar ahora dispararía acciones que el validador no interpreta.
- **Responde:** PO
- **Requerimiento:** [REQ-007 Playground de borradores](requerimientos/REQ-007-playground-de-borradores.md)

### REQ-010 Q-01 · Contrato

¿enviar_a_hermes queda fuera del MCP de miembros, como dice el código actual?

- **Recomendación IA:** Sí. Actualizar DEPLOYMENT.md para que no lo liste. No reimplementarlo aquí.
- **Si sale mal:** Reactivarla daría un camino al gateway de operadores que el código acaba de cerrar.
- **Responde:** PO
- **Requerimiento:** [REQ-010 Vínculo Muse y MCP de solo lectura](requerimientos/REQ-010-vinculo-muse-y-mcp.md)

### REQ-016 Q-01 · Runner

¿La primera ejecución será una simulación sin efectos externos o sigue prohibida?

- **Recomendación IA:** Sigue prohibida hasta definir cola, identidad y aprobaciones.
- **Si sale mal:** Simular con efectos reales puede escribir en apps del miembro.
- **Responde:** PO
- **Requerimiento:** [REQ-016 Ejecución de flujos y copiloto](requerimientos/REQ-016-ejecucion-de-flujos.md)

## FE · Frontend

### REQ-004 Q-01 · Estado

¿Inicio debe leer museLinks.status antes de marcar la conexión como pendiente?

- **Recomendación IA:** Sí: mostrar desconectado, autorizado sin llamada, o con última llamada, según muse-link-store.ts.
- **Si sale mal:** Dejar el texto fijo hace ver roto un vínculo que sí existe.
- **Responde:** PO
- **Requerimiento:** [REQ-004 Inicio con el contexto confirmado](requerimientos/REQ-004-inicio-del-miembro.md)

### REQ-009 Q-01 · Estado

¿Perfil deja de decir Desconectado fijo y usa el mismo estado que /conecta-muse?

- **Recomendación IA:** Sí, junto con la decisión de Inicio.
- **Si sale mal:** El texto fijo contradice un token vigente.
- **Responde:** PO
- **Requerimiento:** [REQ-009 Perfil, privacidad y cierre de sesión](requerimientos/REQ-009-perfil-y-cierre-de-sesion.md)

## SE · Seguridad

### REQ-001 Q-01 · Sesión

¿La sesión de 14 días con renovación diaria de auth.ts:19-21 queda como política?

- **Recomendación IA:** Mantener 14 días en el piloto y registrarla como decisión, no como comentario.
- **Si sale mal:** Una vigencia distinta cambia el riesgo de sesión robada y los criterios de prueba.
- **Responde:** PO
- **Requerimiento:** [REQ-001 Autenticación con Google y enlace mágico](requerimientos/REQ-001-autenticacion-google-y-enlace-magico.md)

### REQ-001 Q-03 · Vinculación

¿Un correo verificado por enlace mágico puede unirse a una cuenta Google ya existente?

- **Recomendación IA:** No ampliar trustedProviders hasta una prueba de las dos direcciones con cuentas simuladas.
- **Si sale mal:** Unir de más fusiona bóvedas; no unir deja a la misma persona con dos cuentas.
- **Responde:** PO
- **Requerimiento:** [REQ-001 Autenticación con Google y enlace mágico](requerimientos/REQ-001-autenticacion-google-y-enlace-magico.md)

### REQ-002 Q-01 · Superficie

¿/probar-muse debe seguir pública o pasar detrás de sesión?

- **Recomendación IA:** Dejarla pública: el archivo no llama requireSession y se presenta como guía.
- **Si sale mal:** Ponerla privada esconde la guía; dejar datos de cuenta ahí filtraría contexto. Hoy no lee la bóveda.
- **Responde:** PO
- **Requerimiento:** [REQ-002 Sesión de servidor y rutas protegidas](requerimientos/REQ-002-sesion-y-rutas-protegidas.md)

### REQ-011 Q-02 · Offline

¿Se mantiene la prohibición de copiar páginas privadas en el dispositivo?

- **Recomendación IA:** Sí, como está escrito en PWA.md.
- **Si sale mal:** Cachear contexto guardaría datos del miembro fuera de la cuenta.
- **Responde:** PO
- **Requerimiento:** [REQ-011 Instalación PWA e intro](requerimientos/REQ-011-pwa-e-intro.md)

Regenerado por `node scripts/build-discovery-wiki.mjs`. No editar a mano.

