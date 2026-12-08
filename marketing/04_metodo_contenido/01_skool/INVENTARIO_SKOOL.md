# Inventario del classroom de Skool — AgenticOS

Fuente: https://www.skool.com/agenticos/classroom (extracción de solo lectura vía MCP de Skool, sesión de cofundador). Contenido íntegro de cada lección en `lecciones/`; datos estructurados en `inventario_skool.json`.

- Cursos: **16** (12 publicados, 4 en borrador)
- Lecciones extraídas: **81** (53 publicadas en cursos publicados; 28 en borrador o dentro de cursos en borrador)
- Caracteres totales: **136.015**
- Lecciones con video: **1** · con archivos adjuntos: **1**
- Pendientes/fallos: ninguno

**Niveles:** N1 entender · N2 aprovechar · N3 orquestar · N4 departamento de IA.  
**Acceso:** valores crudos de Skool (`privacy`, `minTier`, `minAccessLevel`); interpretación probable: tier 2 = Standard, tier 3 = Premium.

## 01. Empieza aquí

`bd86624f` · publicado · abierto (todos los miembros) · 3 lecciones · [abrir](https://www.skool.com/agenticos/classroom/bd86624f)

> Encuentra tu punto de partida con la IA. Publica un diagnóstico breve de tu experiencia y del reto que quieres resolver en tu proyecto o negocio. Después continúa con Fundamentos de IA para entender su evolución y empezar a conocer los agentes.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [Empieza aquí · Bienvenida](lecciones/01-empieza-aqui/01-empieza-aqui-bienvenida.md) | — | publicada | 990 | no | — | N1 | Bienvenida: quiz de 5 preguntas para elegir ruta o ir a Fundamentos, y publicar «Mi punto de partida» (proyecto, uso actual de IA y reto). |
| 2 | [Fundamentos de IA](lecciones/01-empieza-aqui/02-fundamentos-de-ia.md) | — | borrador | 3.650 | no | — | N1 | Borrador duplicado de Fundamentos: mapa de 7 conceptos (IA generativa, contexto/memoria, instrucciones, asistentes, agentes/orquestación, fiabilidad) con el ejemplo de notas de reunión. |
| 3 | [Profundiza · Fundamentos de IA](lecciones/01-empieza-aqui/03-profundiza-fundamentos-de-ia.md) | — | borrador | 9.479 | no | — | N1 | Lectura opcional (borrador) que amplía conceptos: qué es la IA, su evolución, cómo aprende, modelo vs asistente vs agente, cómo pedir, límites y privacidad, con lecturas recomendadas. |

## 02. Fundamentos de IA

`dfd97121` · publicado · abierto (todos los miembros) · 2 lecciones · [abrir](https://www.skool.com/agenticos/classroom/dfd97121)

> Comprende cómo funciona la IA: modelos, contexto, memoria, instrucciones, asistentes, herramientas, agentes y revisión. Una sección para profundizar a tu ritmo y entender qué puedes delegar y qué debes comprobar.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [Fundamentos de IA](lecciones/02-fundamentos-de-ia/01-fundamentos-de-ia.md) | — | publicada | 3.729 | no | — | N1 | Mapa conceptual en 7 pasos, de la IA generativa a agentes y orquestación, siguiendo un mismo caso (notas de reunión → seguimiento) y qué requiere supervisión. |
| 2 | [Guía para elegir tu agente de IA](lecciones/02-fundamentos-de-ia/02-guia-para-elegir-tu-agente-de-ia.md) | — | publicada | 6.401 | no | — | N1 | Guía para elegir agente según la tarea y el costo total: compara ChatGPT dots, Grok Bot, Meta Muse, Instinct, Hermes Agent y Cue by Manus, con criterios de conexión y una primera práctica. |

## 03. Tu cerebro de negocio con grafos

`6fca683a` · publicado · restringido por tier de membresía · tier mínimo 2 (Standard) · 8 lecciones · [abrir](https://www.skool.com/agenticos/classroom/6fca683a)

> Construye un pequeño mapa de conocimiento de tu negocio. Aprende a relacionar personas, proyectos y recursos, comprobar de dónde viene cada dato y preparar contexto útil para tu asistente. Incluye caso práctico y plantillas editables.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [1. Elige una pregunta que merezca un grafo](lecciones/03-tu-cerebro-de-negocio-con-grafos/01-1-elige-una-pregunta-que-merezca-un-grafo.md) | — | publicada | 2.128 | no | — | N3 | Distingue grafo de conocimiento vs grafo de flujo y ayuda a elegir una pregunta de negocio que justifique un grafo (caso ficticio Proyecto Faro/Relay). |
| 2 | [2. Reúne fuentes que puedas comprobar](lecciones/03-tu-cerebro-de-negocio-con-grafos/02-2-reune-fuentes-que-puedas-comprobar.md) | — | publicada | 2.149 | no | — | N3 | Reunir fuentes verificables: documento, ubicación, fragmento y fechas; separar lo que dice la fuente de lo que supone la persona o el modelo. |
| 3 | [3. Define entidades e identificadores](lecciones/03-tu-cerebro-de-negocio-con-grafos/03-3-define-entidades-e-identificadores.md) | — | publicada | 2.112 | no | — | N3 | Diseñar un vocabulario pequeño de tipos de entidad con identificadores estables, y evitar duplicados y fusiones sin comprobar. |
| 4 | [4. Construye tu primer grafo](lecciones/03-tu-cerebro-de-negocio-con-grafos/04-4-construye-tu-primer-grafo.md) | — | publicada | 2.124 | no | — | N3 | Construir un primer grafo de 12 relaciones en filas (origen, relación, destino, evidencia), justificadas con sus fuentes. |
| 5 | [5. Consulta conexiones y muestra evidencia](lecciones/03-tu-cerebro-de-negocio-con-grafos/05-5-consulta-conexiones-y-muestra-evidencia.md) | — | publicada | 2.412 | no | — | N3 | Consultas de varios pasos por caminos explícitos («si Relay falla, ¿qué se afecta?»), mostrando evidencia sin convertir hipótesis en hechos. |
| 6 | [6. Actualiza hechos sin perder su historia](lecciones/03-tu-cerebro-de-negocio-con-grafos/06-6-actualiza-hechos-sin-perder-su-historia.md) | — | publicada | 1.952 | no | — | N3 | Versionar hechos: actualizar un responsable conservando la historia (fecha del cambio, del registro y de la revisión) sin dejar dos hechos vigentes contradictorios. |
| 7 | [7. Dale contexto acotado a tu asistente](lecciones/03-tu-cerebro-de-negocio-con-grafos/07-7-dale-contexto-acotado-a-tu-asistente.md) | — | publicada | 2.590 | no | — | N3 | Dar al asistente un contexto acotado del grafo (pregunta, hechos relevantes, fuentes, periodo) para responder con procedencia y límites visibles. |
| 8 | [8. Evalúa la utilidad y decide qué ampliar](lecciones/03-tu-cerebro-de-negocio-con-grafos/08-8-evalua-la-utilidad-y-decide-que-ampliar.md) | — | publicada | 4.590 | no | — | N3 | Prueba de aceptación del grafo: responder con evidencia, reconocer huecos y medir el costo de mantenerlo antes de ampliar o automatizar la extracción. |

## 04. Aprende a trabajar con tu asistente

`7afe10fa` · publicado · privado (miembros/tier específicos) · 4 lecciones · [abrir](https://www.skool.com/agenticos/classroom/7afe10fa)

> Dale contexto, pide una tarea clara y revisa el resultado. Practica con tres pendientes ficticios; dot será el ejemplo.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [🤝 Conoce a tu asistente](lecciones/04-aprende-a-trabajar-con-tu-asistente/01-conoce-a-tu-asistente.md) | — | publicada | 502 | no | — | N1 | Microlección: qué hace un asistente como dot y planteamiento de la misión con tres pendientes ficticios para convertirlos en un plan. |
| 2 | [🧳 Dale contexto](lecciones/04-aprende-a-trabajar-con-tu-asistente/02-dale-contexto.md) | — | publicada | 467 | no | — | N1 | Dar contexto al asistente (a qué te dedicas, objetivo, tiempo, datos que faltan) con un mensaje de ejemplo para copiar. |
| 3 | [🎯 Hazle un encargo claro](lecciones/04-aprende-a-trabajar-con-tu-asistente/03-hazle-un-encargo-claro.md) | — | publicada | 441 | no | — | N1 | Hacer un encargo claro: plan priorizado, marcar lo que falta confirmar, no inventar fechas y pedir permiso antes de actuar. |
| 4 | [🔎 Revisa y vuelve a probar](lecciones/04-aprende-a-trabajar-con-tu-asistente/04-revisa-y-vuelve-a-probar.md) | — | publicada | 355 | no | — | N1 | Revisar el plan con una checklist, añadir un dato nuevo y comparar el antes y el después; tú validas el resultado. |

## 05. Elige tu asistente de IA

`cacdc8de` · publicado · privado (miembros/tier específicos) · 3 lecciones · [abrir](https://www.skool.com/agenticos/classroom/cacdc8de)

> En preparación. Conoce Hermes Agent, Grok Bot y dot. Usa un mismo encargo ficticio para revisar qué entienden, cómo corrigen y qué límites respetan. No necesitas contratar los tres.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [Tres asistentes, una misma misión](lecciones/05-elige-tu-asistente-de-ia/01-tres-asistentes-una-misma-mision.md) | — | publicada | 852 | no | — | N1 | Compara Hermes Agent, Grok Bot y dot (acceso, herramientas, controles) con un mismo encargo para elegir asistente. |
| 2 | [Una tarea, tres pruebas](lecciones/05-elige-tu-asistente-de-ia/02-una-tarea-tres-pruebas.md) | — | borrador | 1.160 | no | — | N1 | Borrador: protocolo de tres pruebas idénticas en cada asistente (¿entiende?, ¿corrige?, ¿respeta el alcance?) con prompts para copiar. |
| 3 | [Opcional: acceso, límites y fuentes](lecciones/05-elige-tu-asistente-de-ia/03-opcional-acceso-limites-y-fuentes.md) | — | borrador | 2.276 | no | — | N1 | Borrador opcional: ficha documental de acceso, contexto, herramientas, límites y fuentes de Hermes, Grok Bot y dot (revisada en oct-2026). |

## 06. Bóveda de recursos

`fcd7238c` · publicado · privado (miembros/tier específicos) · 6 lecciones · [abrir](https://www.skool.com/agenticos/classroom/fcd7238c)

> Plantillas para definir una misión, ordenar la información del negocio, dar seguimiento a consultas y revisar respuestas. Copia un recurso, pruébalo con datos ficticios y guarda lo que mejoraste.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [Cómo elegir un recurso](lecciones/06-boveda-de-recursos/01-como-elegir-un-recurso.md) | — | publicada | 2.984 | no | AgenticOS_Kit_de_recursos_editables.docx<br>AgenticOS_Recursos_para_copiar.txt<br>AgenticOS_Kit_de_recursos_editables_v3.docx<br>AgenticOS_Recursos_para_copiar_v3.txt | N2 | Índice de la Bóveda: cómo elegir plantilla para la primera misión (ayudante que conoce tu negocio), qué te llevas y archivos adjuntos (kit Word/TXT v1 y v3). |
| 2 | [Plan y ficha del negocio](lecciones/06-boveda-de-recursos/02-plan-y-ficha-del-negocio.md) | — | publicada | 4.362 | no | — | N2 | Plantilla «Ficha de mi ayudante» v3: contexto del negocio, tarea, entrada, salida y límites, con ejemplos de consultas y de contenido. |
| 3 | [Instrucción y seguimiento](lecciones/06-boveda-de-recursos/03-instruccion-y-seguimiento.md) | — | publicada | 4.809 | no | — | N2 | Plantilla de instrucción reutilizable con corchetes y registro de seguimiento (estados) para probar, mejorar y reutilizar el ayudante. |
| 4 | [Pruebas y revisión](lecciones/06-boveda-de-recursos/04-pruebas-y-revision.md) | — | publicada | 5.091 | no | — | N2 | Tres pruebas (caso normal, datos incompletos, fuera de límites), lista de revisión humana, ejemplo de corrección y registro de versiones. |
| 5 | [Archivo · Orientación inicial (versión anterior)](lecciones/06-boveda-de-recursos/05-archivo-orientacion-inicial-version-anterior.md) | — | borrador | 785 | sí | — | N1 | Archivo (borrador): orientación anterior con video de 48 s sobre las cuatro necesidades (entender, aplicar, orquestar, integrar); no es requisito vigente. |
| 6 | [Implementa IA en tu negocio](lecciones/06-boveda-de-recursos/06-implementa-ia-en-tu-negocio.md) | — | borrador | 2.020 | no | — | N4 | Borrador comercial: servicio de implementación de IA a medida (diagnóstico, diseño, desarrollo, integración y despliegue), con datos, permisos y revisión humana. |

## 07. Trabaja con dot

`1d7f8638` · publicado · desbloqueo por nivel de la comunidad · nivel mínimo 2 · 1 lecciones · [abrir](https://www.skool.com/agenticos/classroom/1d7f8638)

> Lleva un reto de tu proyecto a una práctica con dot: define el resultado, prepara datos ficticios, decide si hace falta una conexión y comprueba lo que recibes antes de actuar.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [Tu primera tarea con dot](lecciones/07-trabaja-con-dot/01-tu-primera-tarea-con-dot.md) | — | publicada | 2.086 | no | — | N2 | Método para una primera tarea con dot: elegir un reto concreto con datos ficticios, definir el criterio de buen resultado, encargar, revisar y compartir. |

## 08. Diseña tu ayudante de IA

`0691055f` · publicado · desbloqueo por nivel de la comunidad · nivel mínimo 2 · 9 lecciones · [abrir](https://www.skool.com/agenticos/classroom/0691055f)

> En preparación. Define una tarea pequeña, aporta información, fija límites y prueba respuestas. Aprende a reconocer errores y a decidir cuándo debe intervenir una persona.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [Clase 1 — Qué es un agente (y qué no)](lecciones/08-disena-tu-ayudante-de-ia/01-clase-1-que-es-un-agente-y-que-no.md) | Módulo 1 — Fundamentos rápidos | publicada | 490 | no | — | N2 | Qué es (y qué no es) un agente; tres niveles (usar IA, agentes, ecosistemas) y elección de la primera tarea a delegar bajo supervisión. |
| 2 | [Plantillas y recursos](lecciones/08-disena-tu-ayudante-de-ia/02-plantillas-y-recursos.md) | Módulo 1 — Fundamentos rápidos | publicada | 620 | no | — | N2 | Aviso: las plantillas específicas del curso están en preparación; remite a la Bóveda de recursos. |
| 3 | [Clase 2 — Define la tarea de tu agente](lecciones/08-disena-tu-ayudante-de-ia/03-clase-2-define-la-tarea-de-tu-agente.md) | Módulo 2 — Construye tu agente conmigo | publicada | 509 | no | — | N2 | Definir la misión del agente en una frase (qué recibe, qué decide, qué hace) con la plantilla «tarea del agente». |
| 4 | [Clase 3 — El cerebro: prompt de sistema](lecciones/08-disena-tu-ayudante-de-ia/04-clase-3-el-cerebro-prompt-de-sistema.md) | Módulo 2 — Construye tu agente conmigo | publicada | 402 | no | — | N2 | Personalizar el prompt de sistema base con tono, información del negocio y límites, y probar una respuesta. |
| 5 | [Clase 4 — Dale herramientas (acciones)](lecciones/08-disena-tu-ayudante-de-ia/05-clase-4-dale-herramientas-acciones.md) | Módulo 2 — Construye tu agente conmigo | publicada | 554 | no | — | N3 | Conectar 1-2 acciones de bajo riesgo con permisos revisados en un entorno de prueba y definir qué requiere aprobación. |
| 6 | [Clase 5 — Conéctalo a Telegram/WhatsApp](lecciones/08-disena-tu-ayudante-de-ia/06-clase-5-conectalo-a-telegram-whatsapp.md) | Módulo 2 — Construye tu agente conmigo | publicada | 564 | no | — | N3 | Conectar el agente a Telegram o WhatsApp según la herramienta (documentación oficial) y hacer una prueba sin exponer credenciales. |
| 7 | [Clase 6 — Pruébalo y arregla fallos](lecciones/08-disena-tu-ayudante-de-ia/07-clase-6-pruebalo-y-arregla-fallos.md) | Módulo 3 — Publica y mejora | publicada | 553 | no | — | N3 | Checklist de 5 casos ficticios: probar, corregir, repetir y documentar errores y límites pendientes. |
| 8 | [Clase 7 — Siguiente paso: automatiza](lecciones/08-disena-tu-ayudante-de-ia/08-clase-7-siguiente-paso-automatiza.md) | Módulo 3 — Publica y mejora | publicada | 507 | no | — | N3 | Plan de uso supervisado: permisos, aprobaciones, condición de paro, medir el tiempo real y elegir la siguiente tarea; adelanta la orquestación multiagente. |
| 9 | [Nueva página](lecciones/08-disena-tu-ayudante-de-ia/09-nueva-pagina.md) | — | borrador | 1 | no | — | — | Página en blanco (borrador sin contenido). |

## 09. Publicidad con IA: Meta y Google Ads

`4cfc54b2` · publicado · desbloqueo por nivel de la comunidad · tier mínimo 2 (Standard) · nivel mínimo 2 · 8 lecciones · [abrir](https://www.skool.com/agenticos/classroom/4cfc54b2)

> En preparación. Organiza la investigación de audiencia, los mensajes, las piezas visuales y la revisión de una campaña. Trabaja con objetivos claros, evidencia y aprobación humana antes de cualquier publicación o gasto.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [Clase 1 — Qué automatiza un agente de ads](lecciones/09-publicidad-con-ia-meta-y-google-ads/01-clase-1-que-automatiza-un-agente-de-ads.md) | Módulo 1 — Fundamentos rápidos | publicada | 487 | no | — | N3 | Qué partes del proceso de ads automatiza un agente (investigación, copys, creativos, reportes); requisito: saber lanzar una campaña simple. |
| 2 | [Plantillas y recursos](lecciones/09-publicidad-con-ia-meta-y-google-ads/02-plantillas-y-recursos.md) | Módulo 1 — Fundamentos rápidos | publicada | 353 | no | — | N3 | Recursos del curso (prompt del agente de ads, plantillas de copy y creativo, formato de reporte); indica «adjunta aquí», aún sin archivos. |
| 3 | [Clase 2 — Agente que investiga audiencia](lecciones/09-publicidad-con-ia-meta-y-google-ads/03-clase-2-agente-que-investiga-audiencia.md) | Módulo 2 — Arma tu agente de ads conmigo | publicada | 331 | no | — | N3 | Agente que investiga la audiencia: con tu oferta, genera el avatar y 3 ángulos de venta. |
| 4 | [Clase 3 — Agente que genera copys](lecciones/09-publicidad-con-ia-meta-y-google-ads/04-clase-3-agente-que-genera-copys.md) | Módulo 2 — Arma tu agente de ads conmigo | publicada | 341 | no | — | N3 | Agente que genera 3-5 variantes de copy con plantilla para elegir y guardar. |
| 5 | [Clase 4 — Agente que crea creativos](lecciones/09-publicidad-con-ia-meta-y-google-ads/05-clase-4-agente-que-crea-creativos.md) | Módulo 2 — Arma tu agente de ads conmigo | publicada | 350 | no | — | N3 | Conectar generación de imágenes para producir 2-3 creativos desde la oferta y exportarlos a tamaño. |
| 6 | [Clase 5 — Agente que arma la campaña](lecciones/09-publicidad-con-ia-meta-y-google-ads/06-clase-5-agente-que-arma-la-campana.md) | Módulo 2 — Arma tu agente de ads conmigo | publicada | 287 | no | — | N3 | El agente propone la estructura de campaña (público, presupuesto, anuncios) para revisarla y ajustarla. |
| 7 | [Clase 6 — Reportes automáticos](lecciones/09-publicidad-con-ia-meta-y-google-ads/07-clase-6-reportes-automaticos.md) | Módulo 3 — Opera y mejora | publicada | 334 | no | — | N3 | Reporte semanal automático con 3 métricas clave, sin abrir Ads Manager. |
| 8 | [Clase 7 — Optimiza con el agente](lecciones/09-publicidad-con-ia-meta-y-google-ads/08-clase-7-optimiza-con-el-agente.md) | Módulo 3 — Opera y mejora | publicada | 271 | no | — | N3 | Optimización asistida: con los datos, el agente recomienda dejar, ajustar o apagar anuncios. |

## 10. Tu segundo cerebro con IA

`d859c396` · publicado · privado (miembros/tier específicos) · tier mínimo 3 (Premium) · 8 lecciones · [abrir](https://www.skool.com/agenticos/classroom/d859c396)

> En preparación. Ordena notas, información y decisiones para que un ayudante pueda consultarlas. Empieza por fuentes claras, datos actualizados y respuestas que puedas comprobar.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [Clase 1 — Qué es un segundo cerebro IA](lecciones/10-tu-segundo-cerebro-con-ia/01-clase-1-que-es-un-segundo-cerebro-ia.md) | Módulo 1 — Fundamentos rápidos | publicada | 408 | no | — | N2 | Concepto de segundo cerebro (notas + grafo + agente) y elección del conocimiento a capturar. |
| 2 | [Plantillas y recursos](lecciones/10-tu-segundo-cerebro-con-ia/02-plantillas-y-recursos.md) | Módulo 1 — Fundamentos rápidos | publicada | 334 | no | — | N2 | Recursos: plantilla de notas .md, estructura de nodos y relaciones, y prompt de consulta («adjunta aquí», aún sin archivos). |
| 3 | [Clase 2 — Captura tus notas en .md](lecciones/10-tu-segundo-cerebro-con-ia/03-clase-2-captura-tus-notas-en-md.md) | Módulo 2 — Construye tu cerebro conmigo | publicada | 291 | no | — | N2 | Capturar 5-10 notas clave en archivos .md con plantilla y guardarlas en una carpeta. |
| 4 | [Clase 3 — Estructura nodos y relaciones](lecciones/10-tu-segundo-cerebro-con-ia/04-clase-3-estructura-nodos-y-relaciones.md) | Módulo 2 — Construye tu cerebro conmigo | publicada | 308 | no | — | N3 | Organizar las notas como grafo de nodos y relaciones y revisar que se navegue bien. |
| 5 | [Clase 4 — Conéctalo a un agente](lecciones/10-tu-segundo-cerebro-con-ia/05-clase-4-conectalo-a-un-agente.md) | Módulo 2 — Construye tu cerebro conmigo | publicada | 317 | no | — | N3 | Conectar el grafo a un agente con un prompt de consulta para que responda con tu información. |
| 6 | [Clase 5 — Consúltalo desde Telegram](lecciones/10-tu-segundo-cerebro-con-ia/06-clase-5-consultalo-desde-telegram.md) | Módulo 2 — Construye tu cerebro conmigo | publicada | 260 | no | — | N3 | Consultar el segundo cerebro desde Telegram y verificar que responde con tus notas. |
| 7 | [Clase 6 — Mantenlo actualizado](lecciones/10-tu-segundo-cerebro-con-ia/07-clase-6-mantenlo-actualizado.md) | Módulo 3 — Opera y mejora | publicada | 254 | no | — | N3 | Rutina semanal para añadir notas y revisar relaciones sin desordenar el grafo. |
| 8 | [Clase 7 — Siguiente paso](lecciones/10-tu-segundo-cerebro-con-ia/08-clase-7-siguiente-paso.md) | Módulo 3 — Opera y mejora | publicada | 264 | no | — | N4 | Conectar el cerebro a más agentes y automatizar consultas recurrentes como base del sistema agéntico. |

## 11. Hermes: ayudantes con herramientas

`2403fa5e` · publicado · restringido por tier de membresía · tier mínimo 3 (Premium) · 8 lecciones · [abrir](https://www.skool.com/agenticos/classroom/2403fa5e)

> En preparación. Define el papel de un ayudante Hermes, la información que recibe, sus herramientas y sus límites. Revisa cada conexión y acción antes de usarla con datos reales.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [Clase 1 — Qué es Hermes y qué hace](lecciones/11-hermes-ayudantes-con-herramientas/01-clase-1-que-es-hermes-y-que-hace.md) | Módulo 1 — Fundamentos rápidos | publicada | 408 | no | — | N3 | Qué es Hermes: agente operativo que se conecta a herramientas, skills y workflows; elegir la primera tarea. |
| 2 | [Plantillas y recursos](lecciones/11-hermes-ayudantes-con-herramientas/02-plantillas-y-recursos.md) | Módulo 1 — Fundamentos rápidos | publicada | 318 | no | — | N3 | Recursos: plantilla de rol e instrucciones, lista de skills y checklist de conexión («adjunta aquí», aún sin archivos). |
| 3 | [Clase 2 — Crea tu agente Hermes](lecciones/11-hermes-ayudantes-con-herramientas/03-clase-2-crea-tu-agente-hermes.md) | Módulo 2 — Configura tu Hermes conmigo | publicada | 207 | no | — | N3 | Crear el agente Hermes, darle nombre e identidad y verificar que responde. |
| 4 | [Clase 3 — Dale instrucciones y rol](lecciones/11-hermes-ayudantes-con-herramientas/04-clase-3-dale-instrucciones-y-rol.md) | Módulo 2 — Configura tu Hermes conmigo | publicada | 296 | no | — | N3 | Definir el rol, el tono y los límites de Hermes con la plantilla y probar una respuesta. |
| 5 | [Clase 4 — Conecta skills y herramientas](lecciones/11-hermes-ayudantes-con-herramientas/05-clase-4-conecta-skills-y-herramientas.md) | Módulo 2 — Configura tu Hermes conmigo | publicada | 310 | no | — | N3 | Activar 1-2 skills o herramientas para que Hermes ejecute acciones reales. |
| 6 | [Clase 5 — Conéctalo a WhatsApp/Telegram](lecciones/11-hermes-ayudantes-con-herramientas/06-clase-5-conectalo-a-whatsapp-telegram.md) | Módulo 2 — Configura tu Hermes conmigo | publicada | 309 | no | — | N3 | Enlazar Hermes a WhatsApp o Telegram con el checklist de conexión y una prueba. |
| 7 | [Clase 6 — Workflows y automatización](lecciones/11-hermes-ayudantes-con-herramientas/07-clase-6-workflows-y-automatizacion.md) | Módulo 3 — Opera y mejora | publicada | 247 | no | — | N4 | Encadenar un workflow de 2-3 pasos para que Hermes complete una tarea de punta a punta. |
| 8 | [Clase 7 — Pruébalo y escala](lecciones/11-hermes-ayudantes-con-herramientas/08-clase-7-pruebalo-y-escala.md) | Módulo 3 — Opera y mejora | publicada | 242 | no | — | N4 | Probar 5 casos reales, corregir fallos y escalar a la siguiente tarea delegada. |

## 12. Tu primera campaña con IA

`56cb40b3` · publicado · privado (miembros/tier específicos) · 0 lecciones · [abrir](https://www.skool.com/agenticos/classroom/56cb40b3)

> En preparación. Define una oferta, prepara mensajes y una pieza visual, y construye una campaña pequeña que puedas revisar. La publicación y el presupuesto requieren una decisión expresa.

*Sin lecciones (curso vacío).*

## 13. Crea contenido con tu avatar

`35f45ea4` · borrador · abierto (todos los miembros) · 7 lecciones · [abrir](https://www.skool.com/agenticos/classroom/35f45ea4)

> Crea una pieza de contenido con un objetivo claro: prepara tu guion, elige recursos autorizados, define el estilo, edita y revisa. Practica con avatar o con una alternativa sencilla. Compartirla en redes es opcional.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [0. Prepara tu práctica de contenido](lecciones/13-crea-contenido-con-tu-avatar/01-0-prepara-tu-practica-de-contenido.md) | — | publicada | 1.183 | no | — | N2 | Preparar la práctica de contenido: audiencia, una sola pieza, mensaje y ficha, sin publicar todavía. |
| 2 | [1. Crea tu avatar con permiso](lecciones/13-crea-contenido-con-tu-avatar/02-1-crea-tu-avatar-con-permiso.md) | Módulo 1— Produce tu Reel | publicada | 1.248 | no | — | N2 | Crear el avatar o la presencia visual con permiso: imagen propia, personaje ficticio o licencia; consentimiento de imagen y voz. |
| 3 | [2. Escribe un guion claro](lecciones/13-crea-contenido-con-tu-avatar/03-2-escribe-un-guion-claro.md) | Módulo 1— Produce tu Reel | publicada | 1.157 | no | — | N2 | Guion breve en tres partes (situación, idea con ejemplo, siguiente paso), con ayuda de IA y verificación de hechos. |
| 4 | [3. Define el estilo visual](lecciones/13-crea-contenido-con-tu-avatar/04-3-define-el-estilo-visual.md) | Módulo 1— Produce tu Reel | publicada | 1.231 | no | — | N2 | Guía visual mínima (fondo, colores, tipografía, textos) y plan de escenas para una pieza coherente. |
| 5 | [4. Edita y revisa tu pieza](lecciones/13-crea-contenido-con-tu-avatar/05-4-edita-y-revisa-tu-pieza.md) | Módulo 1— Produce tu Reel | publicada | 1.240 | no | — | N2 | Montar, editar y revisar la pieza priorizando la claridad, con alternativas si no hay video con avatar. |
| 6 | [5. Delega pasos con control](lecciones/13-crea-contenido-con-tu-avatar/06-5-delega-pasos-con-control.md) | Módulo 2 — El superpoder | publicada | 1.245 | no | — | N3 | Dividir el proceso de contenido y delegar un paso a un asistente con un encargo especificado y revisión humana. |
| 7 | [6. Comparte y mejora tu resultado](lecciones/13-crea-contenido-con-tu-avatar/07-6-comparte-y-mejora-tu-resultado.md) | Módulo 2 — El superpoder | publicada | 1.273 | no | — | N2 | Compartir la pieza para recibir comentarios útiles y convertirlos en una mejora concreta. |

## 14. Conecta herramientas con MCP

`6240025b` · borrador · restringido por tier de membresía · tier mínimo 2 (Standard) · 0 lecciones · [abrir](https://www.skool.com/agenticos/classroom/6240025b)

> En preparación. Entiende qué conexión necesita una tarea, qué datos utiliza y qué acciones permite. Los permisos, las pruebas y la revisión humana forman parte del trabajo.

*Sin lecciones (curso vacío).*

## 15. Aprende a dirigir la IA

`e246da21` · borrador · abierto (todos los miembros) · 8 lecciones · [abrir](https://www.skool.com/agenticos/classroom/e246da21)

> Aprende a definir tareas, aportar contexto, dar instrucciones, diseñar formatos, usar ejemplos y evaluar respuestas. Terminarás con un prompt reutilizable para tu negocio y una pequeña batería de pruebas. Aplicaremos el método a un caso de emprendimiento y a un ejercicio de entrenamiento comercial de SalesAcademy.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [Define el resultado antes de escribir el prompt](lecciones/15-aprende-a-dirigir-la-ia/01-define-el-resultado-antes-de-escribir-el-prompt.md) | — | publicada | 3.284 | no | — | N1 | Bienvenida del curso de prompting y lección 1: convertir una petición vaga en una ficha de tarea (tarea, destinatario, entrada, entregable, criterio), con rúbrica sobre 10. |
| 2 | [Aporta el contexto que cambia la respuesta](lecciones/15-aprende-a-dirigir-la-ia/02-aporta-el-contexto-que-cambia-la-respuesta.md) | — | publicada | 2.101 | no | — | N2 | Separar hechos, supuestos y datos ausentes, y aportar solo el contexto que cambia la decisión, para reducir invenciones. |
| 3 | [Escribe instrucciones que se puedan ejecutar](lecciones/15-aprende-a-dirigir-la-ia/03-escribe-instrucciones-que-se-puedan-ejecutar.md) | — | publicada | 2.051 | no | — | N2 | Instrucciones ejecutables: verbos operativos, orden de pasos, límites y condición de parada. |
| 4 | [Diseña un formato que puedas revisar y reutilizar](lecciones/15-aprende-a-dirigir-la-ia/04-disena-un-formato-que-puedas-revisar-y-reutilizar.md) | — | publicada | 1.970 | no | — | N2 | Diseñar un formato de salida revisable (campos, valores permitidos, datos ausentes) según el uso. |
| 5 | [Enseña el patrón con ejemplos](lecciones/15-aprende-a-dirigir-la-ia/05-ensena-el-patron-con-ejemplos.md) | — | publicada | 1.917 | no | — | N2 | Zero-shot vs few-shot: construir ejemplos diversos y comprobar si mejoran la tarea. |
| 6 | [Itera sobre fallos concretos](lecciones/15-aprende-a-dirigir-la-ia/06-itera-sobre-fallos-concretos.md) | — | publicada | 1.859 | no | — | N2 | Iterar sobre fallos concretos cambiando una variable a la vez y registrando el efecto. |
| 7 | [Prueba el prompt antes de confiar en él](lecciones/15-aprende-a-dirigir-la-ia/07-prueba-el-prompt-antes-de-confiar-en-el.md) | — | publicada | 2.152 | no | — | N2 | Batería de pruebas (habitual, incompleta, ambigua, contradictoria, sensible) y rúbrica con fallos críticos antes de confiar en el prompt. |
| 8 | [Pon límites y entrega tu prompt reutilizable](lecciones/15-aprende-a-dirigir-la-ia/08-pon-limites-y-entrega-tu-prompt-reutilizable.md) | — | publicada | 5.741 | no | — | N2 | Cierre y proyecto final: límites, fuentes verificables, revisión humana y condiciones de parada; entrega de un prompt versionado y reutilizable. |

## 16. Prácticas de IA

`e89f9972` · borrador · abierto (todos los miembros) · 6 lecciones · [abrir](https://www.skool.com/agenticos/classroom/e89f9972)

> Prácticas opcionales para aplicar IA con datos ficticios: reúne contexto, prepara una ficha, prueba respuestas, revisa varios pasos y comparte mejoras. Incluye la versión completa de Fundamentos con su ejercicio, conservada como referencia. Elige una práctica cuando te resulte útil.

| # | Lección | Módulo | Estado | Chars | Video | Recursos | Nivel | Resumen |
|---|---|---|---|---:|:---:|---|:---:|---|
| 1 | [La información de tu negocio](lecciones/16-practicas-de-ia/01-la-informacion-de-tu-negocio.md) | — | publicada | 1.812 | no | — | N2 | Elegir un proceso pequeño del negocio y reunir su información en una ficha (negocio, público, tarea, cómo se hace hoy, datos y límites). |
| 2 | [Construye tu ayudante de IA](lecciones/16-practicas-de-ia/02-construye-tu-ayudante-de-ia.md) | — | publicada | 1.912 | no | — | N2 | Construir un ayudante como ficha reutilizable (contexto, encargo, límites) para pegar en cualquier chat, sin pagar ni conectar herramientas. |
| 3 | [Prueba con preguntas distintas](lecciones/16-practicas-de-ia/03-prueba-con-preguntas-distintas.md) | — | publicada | 1.426 | no | — | N2 | Probar la misma instrucción con tres casos: habitual, con información incompleta y fuera de alcance. |
| 4 | [Del mensaje a la revisión](lecciones/16-practicas-de-ia/04-del-mensaje-a-la-revision.md) | — | publicada | 1.788 | no | — | N3 | Descomponer una tarea en pasos con entradas y salidas, y pasarlos a mano entre etapas antes de decidir si hacen falta agentes o conexiones. |
| 5 | [Revisa, mejora y comparte](lecciones/16-practicas-de-ia/05-revisa-mejora-y-comparte.md) | — | publicada | 2.156 | no | — | N2 | Revisión final con checklist (resolvió, no inventó, señaló huecos, respetó límites, ahorró trabajo), mejora y compartir en la comunidad. |
| 6 | [Fundamentos con práctica · Referencia](lecciones/16-practicas-de-ia/06-fundamentos-con-practica-referencia.md) | — | publicada | 13.046 | no | — | N1 | Referencia larga: versión anterior de Fundamentos con 6 conceptos (qué es la IA, evolución, aprendizaje, modelo/asistente/agente, pedir, límites) y su ejercicio completo. |
