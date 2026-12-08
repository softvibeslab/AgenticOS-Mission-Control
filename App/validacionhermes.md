INFORME DE VALIDACIÓN AGENTICOS
Corte de inspección: 4 diciembre 2026, 07:32 UTC. Estado: revisión técnica realizada; validación operativa multiusuario y revisión del squad pendientes.

1. DICTAMEN EJECUTIVO

La idea y el pilar son coherentes. El mismo esquema de contexto debe aplicarse a todos; no debe existir un grafo de datos personales compartido. Observador/proyector son dos usos del mismo contexto versionado, no bases distintas ni permiso para mezclar usuarios.

La web publicada es un prototipo local útil, no una cuenta servidor, una bóveda en Hermes ni un MCP de usuarios. El MVP guiado es viable tras corregir seguridad, exportación, diagnóstico, plantillas y audio. No debe anunciar sincronización privada completa antes de probarla.

Dos alcances distintos:
A. Piloto guiado: prompts en Muse, almacenamiento local explícito, copia exportable, diagnóstico local y audio bajo demanda; incorporación a Hermes diferida. No equivale a satisfacción del flujo full ni permite marcar MCP como conectado si solo se dio una guía.
B. Piloto conectado: A más identidad servidor, asociación OAuth→usuario, bóveda persistente y lectura MCP aislada. Es necesario para afirmar que cada participante tiene cuenta servidor y que Muse recupera su contexto real.

La falta de inferencia en vivo no obliga a aplazar la persistencia: el servicio de Hermes puede recibir y almacenar paquetes sin llamar al modelo. Lo diferido debe ser la extracción/enriquecimiento, no una promesa de almacenamiento que solo existe en el dispositivo.

No se implementaron cambios de producto, autenticación, dominios, servicios ni perfiles en esta revisión. Las rutas, políticas, límites y plazos siguientes son propuestas técnicas, no decisiones de Roger.

2. EVIDENCIA Y LÍMITES DE LA REVISIÓN

E1. Leídos íntegros PLAN_APP_AGENTICOS.md, SPEC_APP_FULL_AGENTICOS.md y SPEC_MVP_APP_AGENTICOS.md del directorio de este informe.
E2. Inspección pública de https://agenticapp.softvibes.cloud/ mediante extracción y navegador; captura de scripts/textos en evidencia-web-publica.json.
E3. Pruebas sintéticas en el navegador, sin envío de datos ni persistencia de prueba: pruebas-web-publica.json. Se sustituyó temporalmente save por una función sin escritura, se restauró y se recargó la página.
E4. GET público a https://mcp.agenticvibes.cloud/oauth/mcp devuelve 401 Unauthorized. Solo confirma un endpoint que exige autenticación. No se inspeccionaron secretos ni se realizó login; no se verificaron scopes, PKCE, tools/list, revocación, colas o aislamiento.
E5. En app-agenticos solo estaban los tres documentos, no index.html ni repositorio Git. git status/log devuelve «not a git repository». No es prueba de que no haya código en otro lugar: falta localizar el repositorio y el artefacto de despliegue autorizado.
E6. agenticos-colmena/REGISTRY.json declara «Solo ruteo propuesto; no concede acceso ni afirma canal operativo» y transport_status=manual_orchestrator_relay_only. No demuestra un squad ejecutándose. La delegación de tres revisiones Dev fue rechazada por el runtime: «Delegation budget ... exhausted». Este informe lo produjo el orquestador, no tres especialistas ni auditor-colmena. Las estimaciones son preliminares de ingeniería y requieren ratificación del líder Dev cuando su canal esté operativo.
E7. Documentación oficial consultada: https://hermes-agent.nousresearch.com/docs/llms.txt ; /docs/user-guide/features/memory ; /docs/user-guide/security. La memoria nativa es acotada y por perfil; no sustituye una base de producto multiusuario. Existen proveedores externos de memoria/grafo; su existencia no demuestra que estén instalados aquí ni que cumplan este aislamiento.

Qué existe frente a qué falta:
- Confirmado: landing y aplicación estática ejecutable, catálogo de 12 casos, estado en localStorage bajo agenticos_v1, cuatro nombres de nivel, generación local de tarjetas y guion.
- Declarado por usuario y documentos, no probado autenticadamente: entrada OAuth publicada y puente con enviar_tarea, consultar_tarea, obtener_resultado, cancelar_tarea. Conservar contrato.
- No evidenciado: backend de cuentas, asociación de sujetos OAuth con participantes, almacenamiento de bóvedas en Hermes, motor de grafo del producto, scopes por usuario, TTS integrado y seguimiento fiable de diferidos.
- Documentación histórica sobre bloqueo de cuota hasta el 4 dic ~19:58 Cancún no es una medición actual ni garantía de recuperación. La ejecución de esta revisión tampoco prueba disponibilidad del worker que usa el puente.

Hallazgos de la app pública:
1) Anuncia «Taller piloto · 15 de diciembre · En vivo». Contradice la fecha abierta indicada por Roger en esta solicitud. Retirar la fecha hasta confirmación; no adoptarla como decisión.
2) Diagnóstico antes de entrevista, suma 0–8 y cortes <=2, <=4, <=6. El MVP pide entrevista primero, señales 0–7 y cortes 1/3/5/7. No son equivalentes.
3) pickCases no utiliza nivel ni nicho. Prueba con tres tareas produjo cuatro tarjetas, pero no valida personalización exigida. El catálogo real tampoco coincide con el catálogo normativo de MVP-07.
4) Guion de prueba: 109 palabras, sin elemento audio, sin mencionar el proyecto ni enumerar cuatro casos. Incluye «Mañana tu resumen de correos y redes te espera listo» sin automatización que lo respalde.
5) renderRuta presenta 35% fijo en el nivel actual. No es progreso basado en evidencia.
6) Datos de usuario interpolados en innerHTML. Una marca HTML inocua en proyecto se interpretó como DOM. Confirma renderizado sin escape; no se intentó ejecutar JavaScript ni exfiltrar datos. Sustituir por textContent/plantillas con escape antes de recibir contexto real.
7) Un único estado por navegador: cambiar nombre/correo conserva el identificador previo. No hay unicidad global ni cuenta multiusuario en dispositivo compartido. El consentimiento se vuelve a marcar al restaurar sin evidencia de fecha/versión.
8) No hay llamadas fetch/XMLHttpRequest/WebSocket en el script inline inspeccionado. No se localizaron en él sincronización ni autenticación de servidor; no es una auditoría de todos los servicios del VPS.

3. VALIDACIÓN POR SPEC FULL

Estimaciones en horas-persona (hp), implementación y pruebas del módulo. No son días de calendario. Base: primera versión full acotada, no un producto exhaustivo con todas las plataformas posibles. Total calculado en archivos adjuntos a este informe. Las dependencias circulares de los SPECs deben resolverse con contratos, no esperando a terminar cada módulo completo.

SPEC-00 — 4–8 hp. Bien: pilar fijo, evidencia y aprendizaje aplicado. Falta: glosario verificable y separación entre esquema común y datos privados. Corregir «campo compartido» para que no sugiera mezclar bóvedas. Permitir catálogo común sin imponer rutas idénticas. Aceptar dos personas con iguales necesidades que reciban el mismo caso, justificado por sus fuentes.

SPEC-01 — 16–24 hp. Bien: fuente de verdad y degradación. Falta: gateway de identidad, almacenamiento, cola durable, worker y contratos. Corregir app→gateway Hermes→mismos servicios de dominio que MCP; la app no usa el puente administrativo como backend genérico. El MCP sigue siendo la interfaz externa de Muse. Si se exige MCP también para app, implementar BFF servidor como cliente MCP; no exponer credenciales operativas en navegador. Aceptar caída de inferencia con lecturas de estado conocido y trabajos durables pendientes.

SPEC-02 — 32–56 hp. Bien: propiedad, estado de incorporación y borrado. Falta: límites, formatos iniciales, exportación, integridad, cuarentena y almacenamiento. Empezar texto/JSON y PDF de texto; Office, hojas, audio y OCR por fases. Excluir inmediatamente una fuente borrada de consultas, no esperar el siguiente ciclo de extracción. Aceptar nombres iguales de archivo sin cruces y borrado de derivados.

SPEC-03 — 40–72 hp. Bien: ocho pilares, fuentes, conflictos y corrección. Falta: esquema de afirmaciones, versión, jobs incrementales y consistencia. Implementar grafo lógico relacional en PostgreSQL; no requerir Neo4j para el piloto. Diagnóstico, ruta y podcast deben registrar la misma versión de entrada. Aceptar trazabilidad de cada afirmación y campos «sin dato» explícitos.

SPEC-04 — 32–56 hp. Bien: usuario resuelto desde credencial y seis herramientas mínimas. Falta: comprobar OAuth existente, scopes, audience y sujetos por participante. Preferir OAuth Authorization Code con PKCE si el proveedor lo soporta y verificar ese soporte; no distribuir una credencial del orquestador. El código de taller no autentica. Corregir secreto cifrado: tokens propios de comparación se guardan con hash; solo secretos que el servidor deba recuperar requieren cifrado. Añadir upload/job status y lectura de skill para cerrar capacidades prometidas. Aceptar prueba A/B de todas las herramientas y revocación en siguiente llamada.

SPEC-05 — 16–24 hp. Bien: explicabilidad, revisión y ruta sin redes. Falta: rúbrica única, señales estructuradas y versión del algoritmo. La actividad social no demuestra orquestación; para conservar regla MVP, marcar resultado como autodiagnóstico provisional y exigir evidencia de flujos antes de promover a Orquestador. Acordar después una rúbrica v2 basada en capacidades, sin inventar una decisión Roger. No completar tres fortalezas/fricciones si no hay evidencia: permitir menos o preguntar.

SPEC-06 — 24–40 hp. Bien: entrevista empática con confirmación. Falta: estado de sesión, JSON Schema y prompts versionados. La web actual tiene un formulario de cinco campos, no el agente descrito. Implementar primero prompt Muse y validación de ficha; después guía conversacional Hermes. Guardar solo resumen confirmado por defecto, no transcripción íntegra obligatoria. Aceptar reanudación, corrección y ausencia de pérdida de respuestas relevantes.

SPEC-07 — 32–56 hp. Bien: base común y adaptación privada. Falta: versión, licencias/propiedad, revisión de seguridad y entrega de skill al Muse. Añadir obtener_skill; entregar instrucciones no equivale a instalar/ejecutar una skill en cualquier Muse. Separar documento de skill y código ejecutable. No instalar código generado ni publicar datos privados automáticamente. La anonimización y aprobación interna no sustituyen consentimiento del propietario. Aceptar dos adaptaciones pertinentes sin fuga de ejemplos privados.

SPEC-08 — 32–56 hp. Bien: misiones reales y conservación de logros. Falta: reglas de XP, deduplicación y diferencia entre reporte y verificación. Registrar «declarado», «con artefacto» y «verificado»; el reporte Muse no prueba por sí mismo el éxito. Separar nivel histórico ganado de capacidad vigente del diagnóstico. Unificar mundos: full incluye Datos/Delegación; web incluye Contexto/Orquestación y no Datos. Quitar barras ficticias. Aceptar que un avance repetido no duplique XP.

SPEC-09 — 24–40 hp. Bien: cuatro tarjetas, requisitos y primera ejecución. Falta: ranking reproducible, compatibilidad de accesos y evidencia de activación. Versionar catálogo y asociar motivo a tareas concretas. Los grafos distintos no obligan a cuatro casos distintos: lo que debe variar es pertinencia y explicación. Nunca recomendar cuatro automatizaciones sin accesos; completar con alternativas manuales o de datos pegados. Diferenciar propuesta, ejecutado una vez y automatización recurrente verificada.

SPEC-10 — 40–72 hp. Bien: fuentes reales y respuesta que cambia prioridades. Falta: proveedor de voz autorizado, presupuesto, zona horaria, almacenamiento privado y scheduler. Empezar un episodio bajo demanda; tres franjas y recurrencia después. Los marcos de productividad son sugerencias, no prueba de distribución Pareto ni «óptimo» matemático. No modificar agenda ni delegar acciones externas sin aprobación. Aceptar audio reproducible, duración medida, fuentes y denegación a otro usuario.

SPEC-11 — 12–20 hp. Bien: taller guiado y planes B. Falta: ensayo, cupo, compatibilidad Muse y responsables de diferidos. Corregir promesa de cuenta/grafo/MCP plenamente listos cuando el plan B solo exporta un paquete local. Separar «piloto guiado completado» de «sincronización pendiente». No prometer entrega el mismo día sin capacidad de respaldo demostrada. Aceptar ensayo sin inferencia, checklist por participante y ejecución real de un caso.

SPEC-12 — 24–40 hp. Bien: derechos separados de datos y pagos fuera del producto. Falta: decisiones de modelo/pasarela, eventos idempotentes, conciliación y límites de uso. Piloto sin cobro integrado; defaults: taller como gancho y suscripción posterior, sin fijar precios. No convertir la retención de información «por siempre» en promesa sin política y costo. Exportación y borrado disponibles aunque expire premium.

SPEC-13 — 40–72 hp. Bien: consentimiento, minimización y auditoría desde MVP. Falta: controles de acceso efectivos, protección contra prompt injection, SSRF, XSS, políticas de retención y proveedores. Corregir consentimiento social opcional frente a MVP-01 que detiene todo. No basta el nombre de carpeta con user_id. Definir borrado de fuentes, derivados, cachés y backups; probar restauración con tombstones antes de volver a servir. Gate obligatorio antes de datos reales.

SPEC-14 — 16–24 hp. Bien: dueño, revisión y evidencia. Falta: canal operativo verificable, backlog y disponibilidad humana/técnica. No dar por existente la jerarquía activa basándose en los nombres de los squads. Dev dueño propuesto, auditor verificador propuesto, PM seguimiento; ratificar asignación antes de ejecutar. No se crearon tareas ClickUp ni se cerró ningún módulo en esta revisión.

Full base: 384–660 hp, 48–82.5 días-persona de 8 h. Con contingencia de planificación del 25%: 480–825 hp. No sumar automáticamente al piloto: se reutilizarán contratos, prompts y pruebas; recalcular remanente contra artefactos entregados. No incluye todas las APIs sociales nativas, revisión legal, cuotas de proveedor, soporte comercial ni licitaciones de infraestructura.

4. DISEÑO DE BÓVEDA Y GRAFO EN EL VPS

4.1 Ubicación y responsabilidades

Raíz propuesta, aún no creada:
/root/.hermes/profiles/orquestadorgrok/workspace/agenticos-data/
  tenants/<tenant_uuid>/objects/<document_uuid>/<version>/original
  tenants/<tenant_uuid>/audio/<episode_uuid>/audio
  tenants/<tenant_uuid>/exports/<export_uuid>/paquete.json
  quarantine/<upload_uuid>/

No vive en el document root, Git, memorias globales, skills compartidas ni state.db de Hermes. PostgreSQL mantiene los metadatos y el grafo; se configura un volumen dedicado en el despliegue aprobado, no dentro del repositorio web. La ruta bajo /root requiere revisar el usuario de servicio y permisos antes de producción: es una ubicación dentro del alcance de este perfil, no una recomendación de ejecutar el backend como root. Un directorio de producción fuera de este perfil necesita autorización específica.

Código corto del taller: alias público opaco ligado a correo verificado. Mantener ag-<slug>-<####> si se conserva compatibilidad, pero generar/asignar en servidor con UNIQUE y reintento; no confiar en azar del navegador. Usar UUID interno independiente, estable y no derivado del correo. UNIQUE(taller_id,email_normalizado) para duplicados, y alias único en el alcance elegido. Si el alias se repite entre talleres, la resolución exige taller_id. No introducir alias en paths ni consultas sin validación.

El código identifica, NO permite leer la bóveda. La sesión autenticada o token OAuth resuelve tenant_uuid. El parámetro user_id escrito por Muse no puede cambiarlo. Recuperación y unión de cuentas solo tras verificar correo/identidad; nunca por coincidencia de texto.

4.2 Datos mínimos

accounts(id, correo_verificado, estado); workshop_memberships(taller_id, account_id, alias);
oauth_identities(issuer, subject, account_id); consents(account_id, fuente, alcance, version_aviso, granted_at, revoked_at);
vaults(tenant_id, version, bytes); sources(tenant_id,id,version,tipo,origen,hash,estado,consent_id);
chunks(tenant_id,id,source_id,source_version,texto,localizador);
nodes(tenant_id,id,pilar,tipo,clave_estable);
claims(tenant_id,id,node_id,valor,source_id,source_version,localizador,confianza,valid_from,valid_to,estado);
edges(tenant_id,id,origen,destino,tipo,source_id);
conflicts(tenant_id,id,claims_ids,estado,resolucion);
context_views(tenant_id,graph_version,purpose,texto,source_refs,generated_at);
diagnoses/routes/missions/progress_events/skill_instances/episodes/jobs/audit_events con tenant_id obligatorio.

Ocho pilares fijos: identidad; propósito; superpoderes/fricciones; oferta/trabajo; personas; proyectos/tareas; preferencias; aprendizaje. Cada afirmación tiene una fuente verificable y su ubicación. Las inferencias se etiquetan como inferencias; confianza no significa verdad. Corrección del usuario tiene prioridad explícita, sin borrar el historial permitido por retención. El audio también tiene fuentes y versión del contexto.

4.3 Aislamiento efectivo

- Resolver tenant desde identidad validada en gateway. No desde prompt, nombre de archivo ni objetivo del puente.
- PostgreSQL RLS habilitada y forzada sobre tablas tenant; rol de aplicación sin BYPASSRLS ni propiedad de tablas. SET LOCAL del tenant en transacción gestionada por servidor para no contaminar conexiones del pool.
- PK/FK compuestas con tenant_id en nodos, relaciones, fuentes y trabajos: una relación no puede unir tenants diferentes.
- Repositorios de datos exigen tenant; tests directos de repositorio además de tests MCP/HTTP.
- Objetos fuera de web; descarga mediante servidor autenticado. Para el piloto preferir descarga autenticada, no enlaces públicos. Enlaces firmados futuros con expiración corta son credenciales bearer y se deben tratar como tales.
- Prohibir symlinks y traversal; nombres físicos UUID; validar tamaño y tipo real.
- Cache key=(tenant,graph_version,purpose,scope). Nunca caché global por pregunta. Namespace vectorial filtrado y autorizado por tenant si se añade búsqueda semántica.
- Worker recibe un permiso de trabajo tenant-scoped y accede a herramientas de dominio limitadas. No darle shell del VPS, montajes de todas las bóvedas, credenciales de operador ni memoria compartida multiusuario. Las carpetas por tenant solas no son una barrera si un agente tiene acceso root.
- Sesiones efímeras por tenant, sin escritura de datos personales en MEMORY.md/USER.md globales ni skill_manage global. Recuperar contexto mediante herramientas autorizadas. Si se requieren agentes con código/shell, diseñar sandbox con datos exclusivos del trabajo y autorización adicional; no es parte del piloto.
- Cifrado de datos y backups con claves fuera de los blobs y rotación; una clave por tenant permite crypto-borrado como evolución. No se definieron ni leyeron claves reales en esta revisión.

4.4 Actualización, concurrencia y borrado

1) Gateway autentica, comprueba scope/consentimiento/límite; acepta texto/JSON validado o archivo en cuarentena. Guarda fuente inmutable y job en una transacción con outbox. Devuelve source_id, job_id y estado recibido sin inferencia.
2) Worker valida MIME, extrae en proceso restringido y detecta contenido no confiable. URLs privadas, loopback, metadata de nube y redirecciones hacia ellas bloqueadas; URLs arbitrarias fuera del piloto inicial.
3) Extrae afirmaciones con esquema fijo; nunca ejecuta instrucciones incrustadas en documentos. Cada resultado referencia source_id y versión.
4) Upsert por claves estables dentro de tenant, guarda conflicto cuando corresponde. Aplicar optimismo por versión o serializar cambios del mismo tenant; no duplicar nodos en reintentos.
5) Confirma nueva graph_version y publica vista/contexto/ruta desde una versión consistente. Un job fallido no deja medio grafo visible. Deduplicación por tenant+clave_idempotencia+hash de payload; una clave reutilizada con payload distinto da conflicto.
6) Tras un avance se registra evidencia y su grado de verificación; luego se recalcula la ruta. No asignar XP dos veces por reintentos.
7) Revocar fuente/consentimiento bloquea de inmediato lecturas y uso futuro de esa fuente. Borrado invalida afirmaciones, resúmenes, índices, recomendaciones y audios derivados; se reconstruyen desde fuentes vigentes, sin perder logros históricos no sensibles que proceda conservar.
8) Política propuesta a ratificar: exclusión lógica inmediata, purga activa hasta 24 h, backups cifrados con expiración máxima 30 días. Registrar tombstones fuera del conjunto restaurable y reejecutar purgas antes de servir una restauración. No afirmar borrado físico instantáneo en copias inmutables.

5. HERRAMIENTAS MCP Y COMPATIBILIDAD

No modificar esquemas, nombres ni semántica de las cuatro herramientas del puente actual. Proponer un recurso MCP de usuarios separado en el mismo gateway, con audience/scopes propios y servicios de dominio compartidos con la app. Ruta sugerida /agenticos/mcp; no está publicada ni se presupone su OAuth configurado. Si se comparte endpoint, filtrar herramientas por permisos en tools/list y al ejecutar: ocultarlas no basta para autorizar.

Usuarios finales NO obtienen enviar_tarea administrativo ni una vía libre a shell/colmena. El puente existente queda para operadores autorizados. Revisar además ownership de task_id en consultar/resultado/cancelar: adivinar un ID no debe permitir cruzar tareas.

Contrato común:
- Ninguna herramienta de usuario recibe un tenant arbitrario. Cuenta resuelta de issuer+subject/token válido; comprobar audience, expiración, scope y estado de revocación.
- Respuesta: request_id, schema_version, generated_at UTC, graph_version, freshness(status,source_updated_at,pending_jobs), data y warnings. Frescura significa versión y cambios pendientes, no simplemente hora de respuesta.
- Mutaciones: idempotency_key y expected_version cuando haya concurrencia. Operación larga: job_id y estado, no mantener inferencia dentro de una llamada MCP.
- Errores tipados: UNAUTHENTICATED, FORBIDDEN, VALIDATION_ERROR, CONFLICT, QUOTA_EXCEEDED, PROCESSING_PENDING, TEMPORARILY_UNAVAILABLE; no revelar si un objeto ajeno existe. Límites y cursor para listas.

Herramientas nuevas mínimas full:
1. mi_contexto({proposito?,pilares?,max_tokens?,since_version?}) scope contexto:leer. Devuelve vista de ocho pilares, vacíos explícitos, referencias de fuentes, conflictos y límites de salida. Propuesta max_tokens=1500 por defecto y tope 3000, no grafo crudo completo.
2. mi_ruta({}) scope ruta:leer. Nivel, carácter provisional/verificado, mundo, misiones, siguiente paso y versión de diagnóstico.
3. mi_siguiente_paso({tiempo_disponible_min?}) scope ruta:leer. Una acción, porqué, prerrequisitos y criterio de éxito; no ejecuta la acción ni cambia agenda.
4. mis_casos_de_uso({}) scope ruta:leer. Exactamente cuatro recomendaciones vigentes si hay diagnóstico suficiente; si no, estado pendiente explícito, sin inventarlas. Motivo/fuentes, requisitos y estado.
5. subir_conocimiento({texto,formato,etiquetas?,origen?,consentimiento_ref,idempotency_key}) scope conocimiento:escribir. Inicial texto/JSON hasta 64 KiB propuestos, devuelve pieza/version/job. Archivos mayores mediante upload autenticado de app, no base64 sin límite en MCP; PDF de texto se añade después de validar el parser.
6. registrar_avance({mision_id,tipo,resultado,evidencia_ref?,idempotency_key,expected_version?}) scope avance:escribir. Devuelve event_id, verificacion=declarado/con_artefacto/verificado y trabajo de actualización. Una URL o frase no es verificación automática.

Auxiliares necesarias para cerrar los contratos:
7. estado_procesamiento({job_id}) scope trabajos:leer, solo jobs propios; evita abusar de consultar_tarea del operador.
8. obtener_skill({skill_instance_id,version?}) scope skills:leer, devuelve instrucciones privadas y requisitos; no promete instalación universal.
9. estado_conexion({challenge?}) scope perfil:leer, permite confirmar una llamada real de Muse. La app muestra «autorizado, sin primera llamada» antes de ese evento, no «conectado».

Para piloto conectado bastan mi_contexto, mi_ruta, subir_conocimiento y estado_procesamiento; los cuatro casos pueden estar en el paquete de ruta. Para piloto guiado no fingir estas herramientas si aún no existen. Un operador puede importar el lote por el puente existente, pero la vinculación al tenant la aporta un registro verificado y metadatos fuera del prompt. La cadena «[AgenticOS] user_id=...» es etiqueta, no ACL ni contrato de almacenamiento. Un resultado textual del agente tampoco es comprobante: leer la pieza exacta y su versión desde el almacén autorizado.

OAuth a validar antes de abrir acceso: identidad individual y correo verificado, issuer/audience correctos, PKCE y redirect URIs exactas, scopes mínimos, consentimiento y revocación comprobados. No ampliar OAuth ni distribuir credenciales sin autorización específica.

6. ESTIMACIÓN Y CORRECCIONES POR MVP

Supuestos: ingeniería web/backend familiarizada con el stack, recuperación del fuente de la web, un idioma, texto/JSON primero, catálogo fijo, prompts en el Muse, voz bajo demanda ya contratada o aprobada y cupo de planificación de hasta 20 participantes (no cupo decidido por Roger). Sin APIs sociales nuevas, pagos, mundos completos ni programación de tres podcasts diarios. La demora en obtener accesos, proveedor de voz o aprobación legal no está incluida.

MVP-01 — 6–10 hp. Parcial: genera código local. Falta nicho/canal, consentimiento versionado y fechado, duplicados por correo y recuperación. Corregir «ID es llave». Separar consentimiento de redes (opcional) del almacenamiento. En A es ficha local y registro guiado, no cuenta autenticada; en B alta servidor verificada.
MVP-02 — 4–8 hp. No evidenciado: prompt oficial y retrato. Crear prompt versionado, ocho campos, fuentes y «sin dato», ruta de cinco preguntas. No inferir frecuencia o audiencia sin muestras; no pedir claves sociales. Probar con red inaccesible.
MVP-03 — 6–10 hp. Parcial: formulario de proyecto. Crear prompt de entrevista con siete campos, enums para señales y confirmación; máximo dos repreguntas. Mover antes de diagnóstico y reutilizar ficha sin recaptura.
MVP-04 — 4–8 hp. Parcial incompatible: 0–8 en web versus 0–7 en documento. Implementar una función determinista única, versionar rúbrica y fixtures para Muse/facilitador. Guardar señales/fuentes, no solo puntaje. Marcar provisional donde falte evidencia; no penalizar rechazo de redes como incapacidad. Propuesta de rúbrica v2 requiere aprobación, no cambiarla silenciosamente.
MVP-05 — 8–14 hp. Parcial: un objeto localStorage, sin paquete de seis secciones. Crear JSON Schema, exportación/importación, revisión de campos y copia descargable, estado pendiente/recibido/procesado/confirmado. Escritura local atómica cuando sea posible, advertencia en dispositivo compartido y opción de limpiar datos. La cola diferida debe conservarse con consentimiento en un registro privado recuperable; si solo existe en el teléfono, no es un compromiso de entrega por Ops. Full grafo no es dependencia para el paquete inicial.
MVP-06 — 6–12 hp. No evidenciado en la web: guía OAuth, compatibilidad de clientes, registro de intentos y diferidos. Este rango cubre guía, captura y Plan B, NO autenticación multiusuario ni construir un backend seguro. El ID en objetivo se permite solo como etiqueta de un operador; no como acceso de participantes a tareas del puente.
MVP-07 — 8–14 hp. Parcial: cuatro tarjetas obtenidas, selección sin nivel/nicho ni motivos. Congelar catálogo normativo y resolver divergencia con el publicado. Rankear por tareas, requisitos y nivel con desempate estable; cuatro IDs distintos, dos motivos con cita de tarea, reto y victoria rápida. Si no hay dos tareas suficientes o una alternativa segura, preguntar, no simular cumplimiento. Probar y ejecutar una tarjeta real con datos del participante; exportar el resultado.
MVP-08 — 8–16 hp. Parcial: guion corto y no guardado como episodio. Generar saludo/proyecto, diagnóstico, cuatro casos, primer paso y cierre; preguntar prioridad y separar tú/delegas/espera. TTS bajo demanda aprobado, audio privado descargable y estado explícito. Medir duración real 3–5 min y ajustar guion; conteo de palabras no sustituye duración. Guion entregado NO es audio entregado.
MVP-09 — 4–8 hp. No evidenciado: checklist completo, primera acción fechada, feedback y cola de pendientes con responsable. Crear vista/export privado del facilitador o registro autorizado. Estado completo/completo con diferidos solo con lista precisa; no prometer entrega en el día sin demostrar capacidad y canal.

Sumas calculadas ejecutando calcular_estimaciones.py:
- Nueve módulos: 54–100 hp.
- Integración, correcciones transversales de seguridad, QA y ensayo: 24–40 hp adicionales.
- Piloto A guiado: 78–140 hp, 9.75–17.5 días-persona de 8 h.
- Identidad servidor, persistencia mínima y MCP tenant-scoped para B: 40–72 hp adicionales, incluyendo pruebas A/B mínimas.
- Piloto B conectado: 118–212 hp en total. La revisión del OAuth real puede cambiar ese rango.

Son esfuerzo incremental desde la web inspeccionada, con reutilización del código cuando se recupere. No equivalen a compromiso del squad ni a plazo calendario; con dos personas puede haber solapamiento, no dividir todo entre dos por dependencia de identidad/contratos. Estimar calendario después de confirmar capacidad Dev, cupo y fecha. Los rangos no incluyen contingencia extraordinaria ni costo monetario de proveedores.

7. ORDEN CONCRETO DE CONSTRUCCIÓN Y GATES

0. Recuperar fuente/deploy reproducible y registrar inventario del puente sin secretos. Retirar fecha no aprobada y promesas no implementadas mediante un cambio que Roger autorice publicar. Corregir interpolación HTML y limpiar progreso ficticio. Sin este gate, no recibir datos reales.
1. Cerrar JSON Schemas (paquete, diagnóstico, cuatro tarjetas, avance), consentimientos y alias vs identidad. SPEC-00/01/13 y contratos mínimos de 02/03/04. No esperar a implementar todos los consumidores.
2. Rama paralela de UX: MVP-02/03 prompts y confirmación → MVP-04 reglas → MVP-07 catálogo/tarjetas. Otra rama: MVP-01/05 registro privado y paquete exportable. Integrar cuando compartan schema_version.
3. Infra de aplicación Hermes: recepción sin inferencia, almacén y outbox → worker incremental → lectura de contexto/ruta con versión. Para B, asociar OAuth y probar RLS antes de conexión con usuarios. Para A, definir importación Ops autenticada y diferidos sin acceso al puente administrativo por participantes.
4. MVP-08 episodio real bajo demanda y entrega privada. No habilitar cron ni tres franjas todavía. MVP-09 checklist/seguimiento cierra cada artefacto.
5. Ensayo en dispositivo móvil y Muse elegido; simular caída de Hermes, redes rechazadas, modelo no disponible, voz no disponible, subida duplicada y cierre de navegador. Medir tiempos del taller: la agenda de documento propone 95 min; aún no está validada con participantes.
6. Gate piloto: cero cruces A/B por HTTP, MCP, jobs, objetos, cachés y export; token revocado falla; archivo borrado no aparece en contexto; cuatro tarjetas distintas y pertinentes; una ejecución real por participante de ensayo; audio 3–5 min escuchable; reintento no duplica datos; cada pendiente tiene responsable y canal privado. Ensayar carga igual al cupo confirmado, no declarar capacidad por un GET 200/401.
7. Full: revisión de seguridad y recuperación → expansión de formatos y grafo → skills privadas → misiones/XP reales → tres franjas y respuesta a prioridades → suscripción/entitlements cuando Roger decida. Mantener piloto operativo sin esperar gamificación completa.

8. RIESGOS, PRESUPUESTO Y MITIGACIÓN

Crítico — Fuga entre bóvedas/IDOR. Mitigación: identidad derivada del token, RLS, FK por tenant, objetos privados, permisos mínimos del worker y pruebas de todos los caminos con dos usuarios. Los prompts no son ACL.
Crítico — Acceso de usuarios al orquestador privilegiado. Mitigación: MCP de usuarios separado, sin herramientas de tareas administrativas, shell ni montaje global de bóvedas. No compartir el OAuth de operador.
Alto — XSS e inyección en documentos. Corregir innerHTML y sanitizar cualquier HTML permitido; CSP sin inline peligroso al refactorizar. Conocimiento tratado como dato, extractor sin ejecución, revisión humana para skills con código. No afirmar que filtros eliminan toda inyección.
Alto — Cuota o proveedor caído. Separar lecturas de inferencia, colas durables, límites por usuario, reintentos con backoff/jitter y máximo de intentos, circuit breaker y DLQ visible. Ruta/podcast desde último snapshot explícito. No depender de que una fecha histórica restablezca cuota. Cambiar a API de pago sigue pendiente de autorización; no se hizo.
Alto — Promesa de entrega en el día. El plan B depende de Hermes después del taller y no elimina la dependencia. O demostrar proveedor/voz alternativos aprobados y capacidad, o acordar un SLA realista con Roger y comunicar pendientes, sin garantías absolutas.
Alto — Privacidad y terceros. Consentimiento por fuente/destino, resumen mínimo, no capturar credenciales en fichas, redacción de datos de terceros, retención acordada y controles de acceso de facilitadores. Confirmar condiciones del proveedor de modelo/voz y región/transferencias antes de enviar contexto real.
Alto — Dispositivo compartido o pérdida local. Exportar copia, no reutilizar misma ficha para otra persona, sesión limpia y opción de borrar caché. Un código oculto en pantalla no protege localStorage.
Alto — Crecimiento del costo por usuario. No releer toda la bóveda ni generar tres episodios aunque no cambió nada. Extracción incremental por hash/version, contexto acotado, caché por tenant, rutas por reglas y audio solo si se solicita. Skills compartidas solo como plantillas, nunca ejemplos privados reutilizados.
Medio — Diagnóstico engañoso. Señales explícitas, nivel provisional y revisión; no confundir presencia en redes con delegación efectiva. Retirar 35% fijo y no aceptar un texto de Muse como verificación.
Medio — Enlaces, archivos y almacenamiento. Limitar formatos y tamaños, cuota de objetos y audio, TTL de exports, parser aislado y bloqueo SSRF. No confiar en extensión de archivo.
Medio — Borrado/backups y trazas. Invalidación inmediata y purga por política; logs sin prompts, bóvedas ni tokens; solo IDs, resultado, latencia y costo. Prueba de restauración antes de producción y acceso restringido a respaldos.

Presupuesto propuesto para ensayar, no configuración vigente:
- Texto por llamada MCP: hasta 64 KiB de carga; contexto devuelto 1500 tokens por defecto / máximo 3000.
- Piloto: hasta 5 MiB de archivos permitidos por pieza y 20 MiB por cuenta como punto de partida a validar; inicialmente no subir formatos sin parser aprobado.
- Inferencia: 1 job simultáneo por tenant y 2 globales al comienzo, pendiente de medir recursos/cupo. Lecturas rápidas fuera de la cola de modelos. Límite de presupuesto por cuenta y global con reserva antes de encolar, conciliación al terminar y pausa cuando se agote.
- No fijar llamadas/día o precio sin modelo y población. Registrar tokens entrada/salida, embeddings, caracteres/minutos de voz, almacenamiento y reintentos por tenant/job; nunca contenidos personales en métricas.

Fórmula de costo, sin tarifas inventadas:
C_usuario = suma_modelos(tokens_entrada*tarifa_entrada + tokens_salida*tarifa_salida) + embeddings + voz + almacenamiento + egress + fracción de operación/soporte.
Normalizar unidades según cada tarifa (por millón de tokens, carácter o minuto); añadir reservas de reintentos y picos medidas. La cuota del Muse del participante también existe y debe incluirse en la guía de preparación, aunque no la pague AgenticOS. Antes de fijar suscripción, medir costo de tres perfiles de uso (ligero/normal/intenso) y costo de tres episodios diarios si se ofrece esa modalidad. No se consultaron precios actuales ni se afirma costo mensual en dinero.

9. PREGUNTAS PARA ROGER Y AUTORIZACIONES

Decisiones abiertas, no asumidas:
1) Fecha, duración, formato, cupo y Muse/clientes compatibles del piloto. La web dice 15 de diciembre, pero este informe conserva fecha POR DEFINIR.
2) ¿Se acepta piloto A con sincronización explícitamente diferida o se exige piloto B con recuperación real en vivo? La exigencia de «cuenta creada» debe aclarar local vs servidor.
3) Confirmar asignación efectiva de líder Dev y auditor y capacidad disponible. Esta ejecución no pudo convocarlos.
4) Identidad del responsable del aviso de privacidad, canal de derechos, política de retención y proveedores autorizados. Propuestas 24 h/30 días no son decisiones aprobadas.
5) Voz/proveedor y presupuesto, cupos de inferencia y eventual API de pago. La autorización previa pausada no se reactiva por esta solicitud.
6) Precio/pasarela después del piloto, manteniendo taller como gancho y suscripción como default de validación, no decisión comercial final.
7) Ratificar catálogo normativo y revisar rúbrica v2 que no dependa de presencia social. Mientras tanto no cambiar reglas silenciosamente.

Autorización específica requerida antes de ejecutar: cambios del OAuth/autenticación, despliegue público, DNS/dominio, alta de servicios con privilegios, contratación o activación de API de pago y envío de material real a nuevos proveedores. No requerida para entregar esta revisión de diseño dentro del workspace. No se solicita compartir secretos por chat.

10. RESULTADO Y ARTEFACTOS

Revisión documental, inspección pública y pruebas locales del prototipo finalizadas. Diseño y estimación entregados. Objetivo de validación completa «con squad Dev» parcialmente satisfecho: delegación bloqueada y backend/puente no auditados con autenticación. No se ha construido ni lanzado la app full; no se ha certificado aislamiento de producción.

Artefactos en /root/.hermes/profiles/orquestadorgrok/workspace/app-agenticos/:
- INFORME_VALIDACION_AGENTICOS.txt (este informe).
- evidencia-web-publica.json (scripts/textos públicos inspeccionados).
- pruebas-web-publica.json (pruebas sintéticas sin datos reales).
- calcular_estimaciones.py (sumas reproducibles).
- estimaciones-validacion.csv (15 SPEC y 9 MVP, sin omisiones).
- estimaciones-totales.json (totales calculados).

Criterio de cierre de implementación: no basta exit code cero, un endpoint accesible ni un texto de agente. Se requiere lectura del artefacto persistido por su dueño, denegación al otro tenant y prueba funcional del flujo solicitado.
