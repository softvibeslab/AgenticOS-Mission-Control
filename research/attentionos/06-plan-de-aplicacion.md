# Plan de aplicación para AgenticOS

8 de diciembre de 2026. Propuesta de trabajo derivada de la investigación; no implica publicar, contratar herramientas ni lanzar anuncios.

## Decisión recomendada

Usar la claridad de roles, el control humano y la progresión hacia una demostración como inspiración. Para la oferta educativa de AgenticOS, vender un aprendizaje y un entregable acotados. Reservar una promesa de operación gestionada para una oferta distinta, con alcance, responsable y soporte definidos. El [brief interno](../../marketing/01_base_conocimiento/AGENTICOS_BRIEF.md) contempla niveles de oferta; no convierte todas sus ideas en productos disponibles.

## Secuencia de trabajo

| Orden | Acción | Resultado verificable | Responsable propuesto |
|---|---|---|---|
| 1 | Elegir una oferta y una audiencia para esta página | Una ficha: problema, tarea, entregable, modalidad, límites, fecha y precio | Producto / Roger |
| 2 | Grabar una demostración real de una tarea | Entrada → salida → corrección humana, con tiempo medido | Producto y contenido |
| 3 | Completar el guion y los placeholders | Una única lista de entregables en video, página, formulario y confirmación | Copy / operaciones |
| 4 | Conectar registro y acceso | Solo un registro confirmado genera confirmación; errores y reintentos controlados | Implementación |
| 5 | Añadir un upgrade si existe capacidad de entrega | Precio, condiciones, soporte y salida gratuita explícitos | Producto / ventas |
| 6 | Observar sesiones reales y medir el embudo | Registro, asistencia y acción posterior, con denominadores estables | Analítica |
| 7 | Probar una hipótesis a la vez | Decisión respaldada por tamaño de muestra y calidad del lead | Growth |

Los responsables son roles sugeridos, no asignaciones confirmadas. No hace falta implementar un upgrade para validar primero la oferta gratuita.

## Qué medir

| Evento propuesto | Cuándo se considera válido | Métrica que habilita |
|---|---|---|
| `landing_view` | Página útil cargada, una vez por sesión; asociada a un identificador seudónimo de visitante | Diagnóstico de visitas; para conversión, contar visitantes únicos elegibles dentro de la ventana |
| `primary_cta_click` | Clic en CTA, con ubicación y variante | Intención inicial, no conversión final |
| `form_start` | Primera interacción voluntaria con el registro | Fricción antes de enviar |
| `registration_success` | El backend confirma un registro único, asociado al visitante asignado | Visitantes con registro válido / visitantes únicos elegibles |
| `video_start`, `video_50`, `video_complete` | Eventos reales del reproductor, deduplicados | Consumo del video |
| `vip_view` | Upgrade mostrado después de registro confirmado | Base elegible de upsell |
| `checkout_start` | Checkout abierto correctamente | Inicio de compra |
| `purchase_confirmed` | Confirmación del procesador en servidor | Compras únicas / registrados expuestos al upgrade |
| `vip_skip` | Salida gratuita elegida | Continuidad hacia la formación |
| `attended_live` | Asistencia verificada por la plataforma | Asistentes / registros válidos |
| `qualified_next_step` | Cumple un criterio de encaje fijado previamente | Oportunidades útiles / registros |

Propiedades mínimas: variante, fuente de tráfico, campaña, dispositivo, oferta y versión del contenido. No incluir nombres, teléfonos, correos o texto libre del formulario en los eventos analíticos. Para el experimento, fijar una ventana de atribución y deduplicar numerador y denominador por el mismo identificador seudónimo de visitante: cada visitante aporta como máximo una exposición elegible y una conversión. Las sesiones recurrentes sirven para diagnóstico y no aumentan el denominador del test. Documentar las limitaciones entre dispositivos.

**Métrica principal inicial:** registros válidos por visitante elegible. **Métrica de negocio:** asistencia y siguiente paso cualificado. Para el upgrade, medir ingresos netos por registrado junto con cancelaciones, devoluciones y carga de soporte. Un aumento de clics aislado no decide el éxito.

## Correcciones y experimentos son trabajos distintos

Corregir directamente fechas vencidas, confirmaciones sin registro y contradicciones entre video, página y condiciones. Son fallos de coherencia observados en la referencia; no necesitan un test para decidir si conviene mantenerlos. Ver [auditoría](02-analisis-paginas-y-funnel.md) y [digest](01-digest-video.md).

Una vez coherente el flujo, se propone este primer experimento:

| Campo | Definición propuesta |
|---|---|
| Observación | El beneficio de un sistema puede resultar abstracto antes de ver una tarea real. Esto es una hipótesis de comprensión, no una medición de usuarios. |
| Hipótesis | Un titular que nombra el entregable concreto aumentará registros válidos respecto a uno centrado en aprender IA. |
| Audiencia | Nuevos visitantes de una misma campaña educativa; excluir equipo y pruebas. |
| A | «Aprende a trabajar con agentes de IA». |
| B | «Tu primer sistema de contenido con IA, en 3 pasos». |
| Variable | Solo el titular. Mantener video, agenda, precio, CTA y fuente de tráfico. |
| Principal | Visitantes únicos asignados con registro válido / visitantes únicos elegibles asignados, en la misma ventana de atribución. |
| Secundarias | Clic al CTA, inicio de formulario, asistencia posterior. |
| Protección | Errores, bajas, calidad del registro y quejas por expectativas; fijar umbrales con una línea base. |
| Asignación | 50/50 por visitante, persistente en visitas posteriores. |
| Diseño | Dos proporciones, bilateral, alfa 0,05 y potencia 80%; fijar MDE antes de iniciar. |
| Muestra y duración reales | Pendientes de tráfico y tasa actuales. No hay datos de AttentionOS ni AgenticOS que permitan completarlas. |

No iniciar la comparación hasta confirmar que ambos titulares describen la misma sesión real. El ejemplo de B supone una agenda en tres pasos, que debe existir.

### Ejemplo numérico, no pronóstico

Se incluye en [ejemplo-muestra-ab.json](evidencia/ejemplo-muestra-ab.json) un cálculo ilustrativo con base 5%, mejora relativa detectable 20% (pasar de 5% a 6%) y 2.000 visitantes elegibles al día. Resultado del calculador: **8.155 visitantes por variante, 16.310 en total y 9 días estimados**. Los valores de entrada son **supuestos pedagógicos**, no métricas de ninguna de las marcas. La muestra y el tiempo deben recalcularse con datos reales. Si se exige cubrir dos ciclos semanales, el mínimo operativo propuesto pasa a 14 días y aún debe alcanzarse la muestra.

Antes de lanzar: fijar muestra y fecha mínima, verificar eventos, comprobar equilibrio de asignación y mantener la variante. No detener el test por ver una ventaja temprana. Cubrir ciclos semanales completos si la muestra calculada se alcanza antes y dejar madurar la métrica de asistencia. Reportar diferencia, intervalo de confianza, tamaño de muestra y límites; un resultado inconcluso no prueba equivalencia.

Si el tráfico es pequeño, empezar por entrevistas breves y observación de comprensión. Una decisión cualitativa bien delimitada es más útil que presentar como ganador un test sin potencia.

## Entrevistas de validación sugeridas

Mostrar el prototipo a 5–8 personas del público propuesto y pedir que expliquen, con sus palabras: qué recibirían, qué tendrían que hacer, qué sucede al registrarse y qué necesitarían comprobar antes de pagar. Este tamaño es una propuesta para detectar problemas cualitativos, no una muestra representativa del mercado.

Registrar confusiones literales, expectativas de servicio y tareas repetidas. Después, revisar copy y demo. No usar estas entrevistas para estimar conversión, tamaño de mercado o disposición a pagar de toda la audiencia.

## Criterio para dar el prototipo por listo

Oferta y video coinciden; datos de sesión confirmados; demo real disponible; placeholders sustituidos; formulario y confirmación probados; salida gratuita accesible; condiciones y acceso claros; eventos verificados en escritorio y móvil. El HTML entregado es un prototipo local y mantiene esas conexiones pendientes.

Método de experimentación: skill [ab-test-setup](/Users/rogergv/.agents/skills/ab-test-setup/SKILL.md), con su calculador de muestra. El resultado automático «design quality» del JSON solo describe parámetros ingresados; no valida la oferta ni asegura que el experimento esté listo.
