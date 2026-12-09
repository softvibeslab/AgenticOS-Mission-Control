# Atención, oferta y conversión: análisis de las dos páginas

**Fecha de revisión:** 8 de diciembre de 2026 · Zona de referencia: America/Cancun.

**Puntuación mecánica de `conversion_audit.py`: homepage 46/100; URL de training 23/100; contenido real del iframe de training 71/100.** Son resultados de un detector de etiquetas y palabras, no tasas de conversión ni una evaluación fiable de calidad. La URL de training contiene un iframe que el script no recorre. En la homepage, el detector omite enlaces de conversión con clases utilitarias, los testimonios y el formulario externo. Los JSON se conservan para reproducibilidad, no para clasificar ganadores.

La conclusión comercial es más útil: **AttentionOS vende dos niveles de responsabilidad diferentes y su oferta VIP tiene contradicciones internas.** La homepage propone delegar la operación de contenido; la URL denominada `opt-in-jake` presenta actualmente una compra adicional de formación técnica por USD 97. Confundir ambas ofertas produciría una plantilla incoherente. Además, la compra adicional anuncia una sesión del **30 de noviembre de 2026**, fecha ya pasada durante esta revisión, y el video promete entregables distintos de los del texto. [Homepage](https://attentionos.ai/) · [URL solicitada](https://training.attentionos.ai/opt-in-jake) · [Contenido del iframe](https://jake-colton-webinar.vercel.app/jake/oto/) · [Video incrustado](https://player.mux.com/PNiKLEnBfEoHLjT82QZ7usi9HK9YxeWnGJ7ySXUVYsg).

## 1. Qué está comprobado y qué permanece abierto

**🟢 Observado** significa que el texto, enlace, estructura o comportamiento se inspeccionó. No verifica que el servicio cumpla la promesa. **🟡 Interpretación** identifica una lectura estratégica. **🔴 Hipótesis** necesita investigación o un experimento.

Se revisaron HTML público, páginas legales, destinos de enlaces y la experiencia renderizada en navegador. No se envió ningún formulario ni se realizó una compra. No hay acceso a analítica, CRM, origen de tráfico, ventas, grabaciones de usuarios o entregas reales. No se atribuye eficacia causal a ningún bloque.

| Elemento | Homepage | Landing solicitada, estado observado |
|---|---|---|
| Tipo | Página comercial de servicio con captación a training | Página de oferta adicional tras un supuesto registro |
| Trabajo del cliente | Grabar y aprobar; operación gestionada | Aprender a configurar y operar una implementación propia |
| Conversión inmediata | Registro a sesión gratuita mediante LeadConnector | Compra VIP vía Whop o continuar sin comprar |
| Precio visible | No hay cifra; se conversa en llamada | USD 97, pago único, sujeto a confirmación en checkout |
| Evidencia central | Ejemplos, dos testimonios y explicación de responsabilidades | Fundadores, repositorio público y descripción del entregable |
| Tráfico real | Desconocido | Desconocido; el texto asume registro previo |

La URL por sí sola no permite concluir que existe una inscripción: el HTML del iframe ya incluye el estado de plaza reservada. El script público que muestra la fecha calcula el siguiente domingo; no comprueba una reserva. [Iframe público](https://jake-colton-webinar.vercel.app/jake/oto/) · [Script de fechas](https://jake-colton-webinar.vercel.app/webinar-confirmation.js).

## 2. Correcciones rápidas, antes de experimentar

| Prioridad | Corrección | Motivo y dimensión CRO | Comprobación de éxito |
|---|---|---|---|
| P0 | Resolver la sesión VIP del 30/11/2026: fecha futura real, replay disponible o cierre de la oferta | Una fecha pasada impide entender qué se está comprando. Claridad de oferta y confianza | Página, checkout, confirmación y calendario describen el mismo entregable y fecha |
| P0 | Mostrar confirmación únicamente tras verificar un registro; definir un estado de visitante nuevo | La URL de entrada muestra una reserva que no demuestra. Continuidad del funnel | Un visitante nuevo recibe la acción de registro; uno confirmado recibe sus siguientes pasos |
| P0 | Unificar el coste recurrente en homepage, términos y checkout | La FAQ menciona una cuota mensual; los términos DFY dicen que hosting y uso de IA están incluidos sin factura mensual | Una única política comercial, con cifra o condición explícita y control de versión |
| P0 | Unificar video, texto y checkout del VIP | El video describe kit operativo, llamada individual y crédito a otra oferta; el texto vende masterclass grupal y PDF. Alcance y confianza | Una ficha de oferta aprobada coincide con todos los soportes |
| P1 | Alinear los textos de SMS entre formulario y políticas, distinguiendo recordatorios y promociones | El formulario observado combina usos; las políticas describen dos casillas opcionales. Confianza y claridad | La interfaz y la explicación pública describen exactamente las mismas opciones |

La contradicción económica está en fuentes de la propia empresa: [FAQ de homepage](https://attentionos.ai/) frente a [términos, sección 2](https://attentionos.ai/legal/terms). La discrepancia de SMS se compara entre el [formulario](https://api.leadconnectorhq.com/widget/form/Jaa3P68CQB2wwIz5IMYN), [términos, sección 9](https://attentionos.ai/legal/terms) y [privacidad](https://attentionos.ai/legal/privacy). Son hallazgos de consistencia y experiencia; este informe no emite un dictamen jurídico.

## 3. Anatomía de la homepage

Su argumento avanza de resultado a mecanismo, confianza, objeciones y selección del cliente. El movimiento más reutilizable es **hacer explícito qué trabajo conserva la persona y qué trabajo delega**. Eso convierte una expresión abstracta como “agentes de IA” en un reparto de responsabilidades.

| Bloque observado | Función persuasiva | Lección para una plantilla propia |
|---|---|---|
| Promesa, explicación breve y visual del sistema | Establecer categoría y simplificar el resultado | Nombrar usuario, resultado y esfuerzo residual |
| Invitación al training con formulario | Dar un siguiente paso de menor compromiso | Explicar qué recibe la persona y cuándo |
| Problema de coordinación de contenido | Reconocer el coste cotidiano del trabajo | Utilizar situaciones concretas investigadas con clientes |
| Roles del equipo de IA | Mostrar mecanismo y cobertura del proceso | Conectar cada rol con una entrada y una salida |
| Onboarding y plazos | Reducir incertidumbre de implementación | Definir inicio del plazo, dependencia y entrega verificable |
| Fundadores, ejemplos y testimonios | Aportar evidencia y proximidad | Relacionar cada prueba con la promesa que realmente demuestra |
| Preguntas, encaje y exclusiones | Resolver objeciones y filtrar expectativas | Aclarar obligaciones del cliente antes del cierre |
| Cierre, CTA y pie | Recuperar intención y facilitar verificación | Repetir la misma acción y ofrecer condiciones accesibles |

Estructura inspeccionada en [homepage](https://attentionos.ai/). Los plazos y resultados allí anunciados son compromisos comerciales declarados, no entregas verificadas por esta investigación.

### Revisión en las siete dimensiones CRO

| Dimensión | Valoración e implicación |
|---|---|
| Propuesta de valor | **🟡 Fuerte en comprensión:** el visitante puede entender el alivio operativo. La oportunidad es mostrar un ejemplo completo para concretar el nivel de acabado |
| Titular | **🟡 Claro pero amplio:** prioriza resultado frente a arquitectura. Un segmento más específico podría mejorar relevancia; no se sabe sin conocer el tráfico |
| CTA | **🟢 Acción primaria repetida:** reserva del training. **🟡 Fricción:** el botón final del formulario pierde la promesa que precede al clic |
| Jerarquía | **🟢 Bloques secuenciales y roles escaneables.** La presencia de un bucle visual no demuestra por sí sola el flujo real del producto |
| Confianza | **🟢 Hay testimonios y ejemplos. 🟡 Falta separar mejor** resultados de fundadores, experiencia de clientes y compromisos de entrega |
| Objeciones | **🟢 Se explican control humano, tiempo, dificultad y encaje.** La contradicción económica debilita precisamente la objeción de coste |
| Fricción | **🟢 El formulario pide teléfono además de nombre y correo. 🔴** Su efecto sobre volumen, asistencia o calidad de leads todavía no está medido |

La página de [prueba](https://attentionos.ai/proof) atribuye su catálogo a sistemas que preceden o sustentan AttentionOS. Es razonable usarlo como muestra de experiencia creativa; no demuestra que un comprador obtendrá esas cifras ni que cada pieza fue producida por la versión actual. Mantener esa distinción mejora la credibilidad.

## 4. Anatomía de la landing VIP

La página se sirve dentro de un iframe a pantalla completa. El nombre `opt-in-jake` describe mal su contenido actual: el visitante ve una **oferta adicional opcional**, no un formulario inicial de captación. [Wrapper](https://training.attentionos.ai/opt-in-jake) · [Iframe](https://jake-colton-webinar.vercel.app/jake/oto/).

| Orden | Bloque | Trabajo que cumple |
|---|---|---|
| 1 | Confirmación y secuencia de tres pasos | Presenta continuidad: plaza, upgrade y asistencia |
| 2 | Promesa, video de Jake, precio y CTA | Personaliza la oferta y reduce la decisión a un siguiente paso |
| 3 | Implementación en directo | Explica para qué serviría la sesión adicional |
| 4 | Repositorio y naturaleza técnica | Aclara que el código es público y que la formación tiene otro valor |
| 5 | PDF de referencia | Convierte parte de la oferta en un entregable tangible |
| 6 | Comparación gratuito/VIP | Evita que el usuario confunda la introducción con la implementación |
| 7 | Resumen y checkout | Reúne precio, alcance y pago |
| 8 | FAQ y cierre | Resuelve dudas de dificultad, grabación, entrega y posibilidad de rechazar |

**Qué merece adaptarse:** la explicación de por qué pagar por orientación cuando el código es gratuito; la comparación de alcance; la posibilidad visible de continuar sin comprar; la afirmación clara de que la oferta no entrega una instalación terminada. Es una buena base para vender acompañamiento sin vender acceso ficticio al repositorio.

**Qué debe corregirse:** la fecha vencida, la reserva asumida, la relación con la oferta gestionada de la homepage y la verificabilidad de lo prometido. El diseño representa la cubierta del PDF como ilustrativa; no debe contarse como prueba de un material ya entregado. Tampoco se promete grabación: una adaptación no debería añadirla sin capacidad de entrega. [Descripción y FAQ de VIP](https://jake-colton-webinar.vercel.app/jake/oto/).

### Contradicción material entre video y texto

El mensaje de Jake dura aproximadamente 1:22. La revisión del audio encontró esta diferencia; los intervalos son referencias aproximadas para localizar cada afirmación, no una transcripción literal.

| Momento del video | Oferta descrita verbalmente | Relación con la página |
|---|---|---|
| 00:22–00:48 | Kit para organizar producción, procedimientos y vínculo entre contenido y oferta por USD 97 | El texto centra el paquete en masterclass de implementación y PDF |
| 00:49–01:03 | Llamada individual con el equipo para diagnosticar trabajo manual y automatización | La página describe preguntas dentro de una sesión grupal |
| 01:04–01:17 | Programa digital posterior de USD 997 al que se abonaría el pago de USD 97 | Ese crédito y esa oferta posterior no aparecen en el texto inspeccionado |

Fuente: [video incrustado de Jake](https://player.mux.com/PNiKLEnBfEoHLjT82QZ7usi9HK9YxeWnGJ7ySXUVYsg), contrastado con [texto VIP](https://jake-colton-webinar.vercel.app/jake/oto/). **No se puede concluir cuál versión sigue vigente.** Antes de adaptar este funnel, hay que definir el paquete real y rehacer el soporte desactualizado. No copiar simultáneamente ambas versiones ni presentar la llamada o el crédito como beneficio confirmado del checkout.

El visual de la homepage es otro medio: un bucle de ocho segundos sin pista de audio. No debe evaluarse como un VSL hablado ni mezclarse con este mensaje de venta.

### Separación de ofertas y etapas

```mermaid
flowchart LR
    H[Homepage: servicio gestionado] --> F[Formulario del training gratuito]
    F -. Confirmación posterior no comprobada .-> T[Asistencia al training]
    T -. Llamada declarada en la FAQ .-> D[Evaluación de servicio DFY]
    U[URL opt-in-jake observada] --> V[Oferta VIP de implementación: USD 97]
    V --> W[Checkout Whop]
    V --> S[Continuar a confirmación sin comprar]
```

Las líneas discontinuas representan pasos declarados o inferidos, no un recorrido completado. No se observó una conexión automática entre el formulario de la homepage y la URL VIP; no hay que dibujar ese enlace como hecho.

## 5. Cambios de mayor impacto

| Cambio | Razonamiento | Esfuerzo estimado* | Métrica principal |
|---|---|---|---|
| Mostrar un caso completo: material bruto → propuesta → aprobación → pieza final | La demostración reduce la carga de imaginar el producto y permite evaluar calidad | 2–4 días | Registros cualificados por visita; preguntas de comprensión |
| Separar claramente formación DIY, instalación y operación gestionada | Cada comprador compara esfuerzo, soporte y coste distintos | 1–2 días | Leads que comprenden alcance; cancelaciones por expectativa incorrecta |
| Añadir una ficha comercial única | Centraliza plazos, condiciones, dependencias, precio y renovación | 1–2 días | Incidencias por información contradictoria |
| Medir asistencia y encaje junto al registro | Un formulario corto puede captar más personas y peores oportunidades | 1–3 días | Asistentes cualificados por 100 visitas |
| Identificar estado de registro y fecha del evento desde una fuente compartida | Evita que un banner o una fecha generada sustituyan el estado real | 2–4 días | Confirmaciones correctas y discrepancias detectadas |

*Estimaciones de planificación, no presupuestos del sitio existente. Dependen de la implementación y acceso disponibles.

La [política de devoluciones](https://attentionos.ai/legal/refunds) concreta que el plazo de instalación arranca después del onboarding y detalla una prueba integral del flujo. Esa precisión contractual merece trasladarse al resumen comercial. La garantía allí descrita es de entrega condicionada; no es una garantía de seguidores, ventas o retorno.

## 6. Formulario: hallazgos, diseño recomendado y móvil

El formulario de captación observado muestra nombre, teléfono y correo como obligatorios, una casilla de SMS inicialmente desmarcada y el botón genérico de envío. No se probaron errores ni envío; no se afirma que el formulario falle. [Formulario público](https://api.leadconnectorhq.com/widget/form/Jaa3P68CQB2wwIz5IMYN).

| Issue | Impacto esperado, sin cifra inventada | Fix | Prioridad |
|---|---|---|---|
| Teléfono obligatorio en entrada gratuita | Puede aumentar abandono y, a la vez, permitir recordatorios útiles; balance desconocido | Probar teléfono opcional y medir asistencia cualificada | Media; hipótesis |
| CTA genérico | Dificulta anticipar el resultado de enviar | Nombrar explícitamente la reserva gratuita | Alta; corrección |
| Consentimiento combinado frente a políticas con opciones separadas | Dificulta comprender qué comunicaciones se aceptan | Sincronizar interfaz, finalidad y textos | Alta; corrección |
| Fecha sin un estado de evento único en todo el recorrido | Genera ambigüedad sobre disponibilidad | Fecha absoluta, zona y enlace a calendario consistente | Alta; corrección |
| Formulario externo dentro de iframe | Puede dividir medición y crear problemas de altura/foco | Verificar a 360–430 px, zoom y teclado; medir confirmación real | Media; verificación pendiente |

**Diseño recomendado para una versión propia:** una columna; correo obligatorio para enviar acceso; nombre opcional si no se necesita para entregar; teléfono opcional únicamente cuando existan recordatorios por ese canal. Pedir industria, facturación o contexto después de entregar el acceso, salvo que la sesión requiera selección explícita. No afirmar que un campo reduce cierto porcentaje sin un experimento propio.

**Etiquetas y errores propuestos:** “Correo para recibir tu acceso”; “Nombre, opcional”; “Teléfono para recordatorios, opcional”. Error de correo: “Revisa el correo; necesitamos una dirección con @ para enviarte el acceso”. Error telefónico, si se usa: “Incluye el código de país y revisa el número”. Ante error de red, conservar los datos y permitir reintentar. Estos textos son propuestas, no errores observados.

**Móvil:** comprobar teclado de correo/teléfono, autocompletado, casillas pulsables, foco visible, ausencia de scroll horizontal, altura del iframe y recuperación tras abrir el checkout. El atributo `viewport` está presente; por sí solo no demuestra una buena experiencia móvil.

## 7. Psicología aplicada, con límites

| Principio | Aplicación concreta | Confianza y límite |
|---|---|---|
| Reducción de carga cognitiva | Explicar responsabilidades y el siguiente paso con verbos cotidianos | 🟡 Mecanismo plausible; medir comprensión con usuarios |
| Control percibido | Mostrar el punto de aprobación humana y una revisión real | 🟡 Puede reducir temor a publicar contenido inadecuado; probarlo |
| Prueba social contextual | Acercar cada testimonio a su promesa específica y explicar el contexto | 🟢 Las pruebas existen; 🔴 su impacto incremental no está medido |
| Compromiso gradual | Entrada gratuita seguida de una oferta opcional claramente diferenciada | 🟡 Coherente solo cuando el registro anterior es real |
| Tangibilidad | Enseñar una página auténtica del recurso y una pieza producida | 🔴 Propuesta; no presentar mockups como entregas reales |

No se recomienda añadir escasez artificial. Una fecha real puede facilitar planificación; una fecha vencida o un contador que no refleja disponibilidad reduce la confianza.

## 8. Experimentos después de corregir las incoherencias

| Prioridad | Hipótesis | Variantes | Métrica principal | Protección |
|---|---|---|---|---|
| 1 | La demostración concreta mejora comprensión frente al visual genérico | Hero con un flujo real vs visual actual | Asistente cualificado/visita | Tiempo de carga, comprensión, reclamaciones |
| 2 | El teléfono opcional aumenta leads útiles sin perjudicar asistencia | Obligatorio vs opcional | Asistente cualificado/visita | Asistencia, calidad y coste por asistente |
| 3 | Una promesa dirigida a un segmento produce mejor encaje | General vs variante para un segmento investigado | Lead cualificado/visita | Volumen y adecuación a la oferta |
| 4 | Explicar el rango de inversión antes de la llamada reduce desajuste | Sin rango vs rango comercial aprobado | Oportunidades aceptadas/visita | Reservas y abandono por precio |
| 5 | La comparación gratuito/VIP antes del primer CTA mejora la elección | Comparación temprana vs posición actual | Compra VIP/visitante elegible | Devoluciones y satisfacción sobre alcance |

Definir de antemano qué cuenta como cualificado y qué visitantes son elegibles para VIP. Asignar variantes por visitante, registrar dispositivo y fuente, y evitar campañas distintas como sustituto de aleatorización. No fijar una muestra numérica sin tasa base, diferencia mínima de interés y volumen. Si el tráfico es escaso, empezar por pruebas de comprensión y entrevistas.

**Eventos mínimos propuestos:** visita con oferta/versión, clic de CTA, apertura y éxito del formulario, confirmación verificada, reproducción/progreso del video, apertura de checkout, compra confirmada por servidor, rechazo del upgrade, asistencia y cualificación. Una apertura de checkout no equivale a compra. El contenido de los campos no debe incorporarse al evento analítico.

## 9. Alternativas originales de copy

Estas variantes son propuestas en español para adaptar; no son traducciones oficiales ni promesas aprobadas de AgenticOS.

| Elemento | Variante | Cuándo elegirla |
|---|---|---|
| Titular de servicio A | Tu experiencia, convertida en contenido listo para revisar. | Si importa concretar el resultado sin exagerar autonomía |
| Titular de servicio B | Un proceso de contenido que sigue avanzando entre una grabación y la siguiente. | Si el dolor investigado es la discontinuidad |
| Titular de servicio C | De tus ideas a publicaciones aprobadas, con un equipo que coordina el proceso. | Si el servicio incluye efectivamente esa coordinación |
| CTA gratuito A | Reservar mi lugar gratuito | Cuando existe una sesión y una reserva verificable |
| CTA gratuito B | Recibir acceso a la clase | Cuando la entrega principal es el enlace de acceso |
| CTA gratuito C | Ver el sistema en la próxima sesión | Cuando se promete una demostración real |
| Titular VIP A | Aprende a adaptar el sistema a tu negocio, con una guía que puedas volver a consultar. | Cuando sesión y recurso se entregan juntos |
| Titular VIP B | Del repositorio al primer flujo: una sesión para entender qué conectar y por qué. | Cuando la audiencia conoce el código pero no su implementación |
| Titular VIP C | Construye con contexto: tu oferta, tu voz y tu proceso de contenido. | Cuando la formación utiliza esos insumos del participante |

La ventaja que conviene trasladar a AgenticOS es la claridad de responsabilidades y evidencia. El nombre de los agentes, el aspecto del sitio y la cantidad de automatizaciones tienen menos valor si el visitante no comprende qué recibirá, qué deberá hacer y qué sucede después del clic.

## 10. Fuentes y reproducibilidad

Fuentes primarias consultadas el 08/12/2026: [homepage](https://attentionos.ai/), [landing solicitada](https://training.attentionos.ai/opt-in-jake), [iframe VIP](https://jake-colton-webinar.vercel.app/jake/oto/), [formulario](https://api.leadconnectorhq.com/widget/form/Jaa3P68CQB2wwIz5IMYN), [prueba](https://attentionos.ai/proof), [términos](https://attentionos.ai/legal/terms), [devoluciones](https://attentionos.ai/legal/refunds), [privacidad](https://attentionos.ai/legal/privacy), [script público de fechas](https://jake-colton-webinar.vercel.app/webinar-confirmation.js).

Archivos de auditoría: [home](evidencia/audit-home.json), [wrapper de training](evidencia/audit-landing.json), [iframe de training](evidencia/audit-landing-iframe.json). Método y límites: [notas](evidencia/audit-notas.md).

Skills aplicadas: `page-cro` para las siete dimensiones, priorización y análisis mecánico; `form-cro` para campos, mensajes y medición; `marketing-psychology` para mecanismos de decisión tratados como hipótesis. No se toman las generalizaciones numéricas de los scripts como evidencia de esta empresa.
