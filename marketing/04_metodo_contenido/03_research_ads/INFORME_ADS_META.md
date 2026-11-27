# Informe · Anuncios activos en la Biblioteca de Anuncios de Meta por pilar de AgenticOS

Captura: 27-11-2026 · Fuente: Biblioteca de Anuncios de Meta (pública, sin iniciar sesión) · Filtros: anuncios **activos**, país **MX**, idioma **español** (salvo 5 búsquedas en «todos los países» para competidores y términos con pocos resultados).
Datos: [`ads_meta.json`](ads_meta.json) / [`ads_meta.csv`](ads_meta.csv) (69 anuncios curados y anotados) · universo sin curar en `_work/universo_relevante.csv` (1.306 anuncios de IA en español de 562 anunciantes).

> Cómo leer los días activo: la biblioteca muestra la fecha de inicio. «Días activo» = días desde esa fecha hasta el 27-11-2026. Un anuncio que lleva meses circulando indica que funciona, porque nadie paga meses por un anuncio que pierde dinero. Aun así, es una inferencia y no una métrica de resultados. Meta no publica gasto ni impresiones de anuncios comerciales en México.

---

## 0. Panorama general (universo de 1.306 anuncios relevantes)

| Señal | Dato observado | Lectura para AgenticOS |
|---|---|---|
| Formato | Video 50 % · imagen 32 % · DCO (creativo dinámico) 12 % · carrusel 6 % | El video domina, pero la imagen estática con texto largo sigue sosteniendo varios anuncios de más de 100 días. |
| Destino | Landing 60 % · **WhatsApp 23 %** · Skool 7 % · perfil de IG (comenta → DM) 6 % · Hotmart <1 % | El CTA «Enviar mensaje de WhatsApp» es el segundo más usado (271). Encaja con el embudo taller → grupo de WhatsApp. |
| Herramienta citada | **Claude 21 %** · ChatGPT 16 % · n8n 2 % | **Claude ya supera a ChatGPT como palabra de anuncio.** Es el tema de moda: cursos «Claude desde cero», «Claude para [profesión]» y Claude Code. |
| Palabras de oferta | «gratis» 21 % · precio visible 19 % · «en vivo» 21 % · garantía 8 % · certificado 9 % | La puerta gratuita en vivo es la norma. El certificado y la garantía son ganchos frecuentes en el low ticket. |
| Miedo al reemplazo | 5 % («quedarte atrás», «te va a reemplazar») | Es poco frecuente y casi siempre lo usan packs de USD 5. Ese ángulo ya se ve barato. |
| Longevidad | Mediana de **15 días**; 148 anuncios con ≥90 días; solo 49 con ≥180 días | La mayoría rota rápido. Los que duran son simples: comentar una palabra clave, un lead magnet o un curso permanente. |

**La escalera que se repite en el mercado** (precios citados en los anuncios):

| Peldaño | Rango observado | Ejemplos |
|---|---|---|
| Gratis | Clase en vivo, curso gratis, guía por «comenta X», calculadora PDF | Daxus (curso Claude en vivo), Alexander Kast (clase «tu primer agente»), Raiola (curso n8n), Sarrazola (guía de costos de un agente de WhatsApp) |
| Low ticket | **$99–100 MXN** en packs de cursos; **US$8,90–29** en *skills*/prompts por profesión | Kits Digitales Pro, Click Store, Materiales Privados Premium, Claude en Ingeniería Civil (US$8,90), ElectroBots (US$14,90), Claude para Finanzas (US$29) |
| Comunidad de pago | **US$9/mes** (SIM Club) a **US$57/mes** (AI Troopers de Mercatitlán, con garantía de 2x en 90 días) | Skool como destino en el 7 % de los anuncios |
| Mid ticket | **US$99** curso + vivos semanales | Orangutan Builders Club (31 anuncios activos) |
| High ticket | Cohortes, programas, másteres y diplomados (precio nunca visible; CTA «aplica» o «agenda») | 30X (Second Brain, AI Sales, AI Operations), EBIS, Taller Cinco |
| Servicio / DFY / white label | Diagnóstico o auditoría gratis → implementación; reventa con tu marca | Nievas Consulting, Despega IA (climatización y solar), NetAds, Bolten, Deyaho, UGC Studio |

---

## P1 · Entiende y dirige la IA (N1→N2) — 19 anuncios curados

### Patrones por tópico
- **T1.1 IA sin tecnicismos.** Dos familias. (a) **Comunidades Skool gratis o de pago** con el mensaje «deja de saltar entre tutoriales; aquí hay ruta y acompañamiento» (IA Makers, 198 días; Círculo IA, 242 días). (b) **Low ticket masivo con certificado**: curso + certificado QR por $100 MXN, garantía de 90 días, «no te quedes atrás». Educly corre 43 anuncios al mismo quiz con la promesa «28 días, 15 min/día».
- **T1.2 Elige tu asistente.** Claude es el protagonista. Hay curso en vivo gratuito de 4 clases con certificado (Daxus, **37 versiones del mismo anuncio**), «Claude Academy», curso de cero a experto por $99,90 MXN y contenido educativo con «comentá CLAUDE». Aparece la especialización: «no necesitas otro curso genérico, necesitas IA para Finanzas» (US$29). **No se encontró ningún anuncio comparativo** del tipo «ChatGPT vs Claude vs Gemini: cuál usar para qué».
- **T1.3 Dirige a la IA.** Gana el **lead magnet por comentario** («comenta PROMPTS», 539 días, el anuncio más antiguo del pilar) y las guías de prompts por contexto laboral (Copilot M365, 307 días). El manual para abogados lo dice claro: «el problema no es la herramienta; nadie te enseñó a darle instrucciones correctas». Y cierra con control humano: «el criterio jurídico siempre es tuyo».
- **T1.4 Noticias y mitos.** El mito del reemplazo se invierte en la frase «la IA no te va a quitar el trabajo; alguien que sepa usarla, sí» (Goodwall, Kits Digitales Pro, Click Store). Ya es un cliché de packs baratos. Hay ángulos más finos: la **saturación de herramientas** («ChatGPT. Gemini. Agentes. GPTs. Nuevas herramientas cada semana… no necesitas aprenderlo todo», INNEC) y la **curaduría anti-hype** de Mercatitlán («alguien que pruebe la IA por ti y te diga qué sirve y qué es puro hype», US$57/mes). Platzi usa noticias (ranking ILIA 2026) solo para generar conversación.

### Top 5 de referencia
1. [Angie & Lu · «comenta PROMPTS»](https://www.facebook.com/ads/library/?id=692681256931294) — 539 días, carrusel → DM. El mecanismo más duradero que se encontró.
2. [emerson.sifuentes · guía Copilot 120 prompts](https://www.facebook.com/ads/library/?id=740286488765409) — 307 días, imagen, low ticket con 50 % de descuento.
3. [IA Makers · comunidad Skool «ruta, no carpeta de clases»](https://www.facebook.com/ads/library/?id=4274273429457137) — 198 días.
4. [Daxus · curso de Claude gratis en vivo](https://www.facebook.com/ads/library/?id=1522961103071947) — 37 versiones activas: máxima prueba creativa.
5. [Mercatitlán · curaduría anti-hype a US$57/mes](https://www.facebook.com/ads/library/?id=1577946577104239) — 93 días; competidor directo del benchmark.

### Huecos que AgenticOS puede ocupar
- **Comparativa honesta de asistentes por tarea** (T1.2): nadie la anuncia. Todos venden *una* herramienta.
- **«Dirigir» en lugar de «promptear»**: el mercado vende listas de prompts. Casi nadie vende el criterio de dar contexto, verificar y revisar. Solo dos anuncios mencionan la revisión humana, y de pasada.
- **Noticias con filtro de negocio en español mexicano**: solo Mercatitlán lo hace y lo cobra. Un resumen semanal gratuito «qué cambió y qué te sirve» puede ser la puerta N1.
- Evitar el miedo al reemplazo: ya suena a pack de $99 MXN.

### 10 ideas de anuncio/post (inspiradas, no copiadas)
1. Carrusel «Qué asistente uso para cada tarea de mi semana» (4 columnas: ChatGPT, Claude, Gemini, Grok). CTA: comenta ASISTENTE y te mando la tabla.
2. Video de 30 s: la misma petición con y sin contexto, lado a lado. Gancho: «La IA no es mala; le estás dando la mitad de la información».
3. Post «3 cosas que debes revisar SIEMPRE antes de usar lo que te dio la IA» (datos, fuentes, tono). Encarna «Tú diriges, la IA ayuda».
4. Serie semanal «Lo que cambió en IA esta semana y si te sirve (sí/no/espera)». Formato fijo y reconocible para N1.
5. Imagen de mito vs. realidad: «Un agente no es un chat más listo». Lleva a la clase «Los 3 niveles de IA».
6. Lead magnet «Plantilla de instrucciones para tu asistente» (no 100 prompts: una sola plantilla de contexto). CTA: comenta PLANTILLA.
7. Video de Chris (ventas): «Cómo le doy instrucciones a la IA igual que a un vendedor nuevo». Puente entre su autoridad y la IA.
8. Carrusel «Deja de coleccionar herramientas: con 2 basta para empezar». Contra la saturación que ya funciona en docentes.
9. Anuncio de taller gratuito 15-dic: «90 minutos para pasar de preguntarle a la IA a pedirle trabajo», con fecha y hora CDMX visibles (todos los talleres exitosos las muestran).
10. Reel «Le pedí a 3 IAs lo mismo para mi negocio: esto pasó». Formato comparativo que nadie anuncia.

---

## P2 · Tu conocimiento como sistema (N2→N3) — 13 anuncios curados

### Patrones por tópico
- **T2.1 Segundo cerebro.** Hay poca oferta. La búsqueda «segundo cerebro» devuelve sobre todo anuncios de nutrición («tu intestino es tu segundo cerebro»). Lo relevante va en dos extremos: **high ticket** (30X: «instala tu segundo cerebro de IA en 3 semanas», cohorte, «delegar en IA sin perder el control», 86 días) y **regalo gratis** («esto no lo hace ChatGPT: tus notas conectadas a una IA que trabaja mientras duermes», emowe). NotebookLM y Gemini Notebook aparecen como contenido educativo con lead magnet.
- **T2.2 Cerebro de negocio / base de conocimiento.** Es casi inexistente como anuncio de formación. «Entrena la IA con la información de tu negocio» dio 0 resultados y «base de conocimiento con IA» 45. El mejor hallazgo es de servicio: **Nievas Consulting** muestra un mapa del negocio con 7 departamentos operados por agentes y «en el centro, el cerebro del negocio: la base de conocimiento». Indica qué hace una persona, qué hace una persona con IA y qué es autónomo, y cierra con una auditoría gratuita. **Es lo más parecido a la tesis N3→N4 de AgenticOS.**
- **T2.3 Contexto y memoria.** El mensaje fuerte es «**un chat no sabe quién eres**». Skool (la plataforma) anuncia el «Cerebro Digital IA Club»: «Deja de chatear. Crea un agente de IA que te conozca», un club en **4 niveles, desde cero hasta un equipo de agentes**. Es casi la misma arquitectura que la ruta de AgenticOS. 12 Tablas usa un tip práctico (documento maestro como versión actual) y pide comentar.
- **T2.4 Bóveda: prompts y plantillas.** Es el subnicho más maduro en low ticket: **skills y prompts por profesión** (ingeniero civil, eléctrico, auditor, docente, contador) a US$8,90–14,90, vendidos por landing o WhatsApp. Todo Lab corre 25 variantes, una por profesión. El ángulo más nuevo es «sin contexto, ChatGPT o Claude dan respuestas genéricas; nosotros lo configuramos para tu profesión… tú revisas y firmas».

### Top 5 de referencia
1. [Nievas Consulting · «7 departamentos y en ninguno hay un empleado»](https://www.facebook.com/ads/library/?id=28797749483217378) — video, cerebro de negocio + auditoría.
2. [Skool · Cerebro Digital IA Club «crea un agente que te conozca»](https://www.facebook.com/ads/library/?id=888717204304742) — escalera de 4 niveles muy parecida a la de AgenticOS.
3. [30X · Second Brain para líderes](https://www.facebook.com/ads/library/?id=1793023751872825) — 86 días, high ticket por cohorte.
4. [IFÁ Insights · 50 prompts para ingenieros](https://www.facebook.com/ads/library/?id=2359429118198165) — 225 días, el low ticket más longevo del pilar.
5. [Claude en Ingeniería Civil · «nosotros lo configuramos; tú revisas y firmas»](https://www.facebook.com/ads/library/?id=940970088608233) — 3 versiones, desde US$8,90.

### Huecos que AgenticOS puede ocupar
- **«Cerebro de negocio» para pymes en español con demo visual**: solo un anunciante lo muestra. El cerebro 3D con experto que cita fuentes es un activo demostrable que nadie más anuncia.
- **Puente entre segundo cerebro personal y cerebro de negocio**: el mercado está partido en «productividad personal» y «agencia». AgenticOS puede mostrar el paso de uno al otro.
- **Bóveda como regalo de entrada (N2)** en lugar de producto de $99. Las plantillas de contexto sirven como lead magnet de la comunidad.
- **Competencia directa en Skool**: Skool ya paga anuncios de un club de «cerebro digital» con 4 niveles. Conviene diferenciarse por la parte de negocio y supervisión humana, no por los niveles.

### 10 ideas de anuncio/post
1. Video recorriendo el cerebro 3D: «Así se ve todo lo que sabe un negocio cuando deja de estar en la cabeza del dueño».
2. Pregunta en vivo al experto que cita fuentes: «Le pregunté a mi base de conocimiento y me dijo de dónde lo sacó».
3. Carrusel «Por qué la IA te responde genérico: no le has dado tu negocio» (contexto, archivos, instrucciones).
4. Lead magnet «Ficha de contexto de tu negocio en 1 página» para pegar en ChatGPT/Claude/Gemini. CTA: comenta CEREBRO.
5. Reel «Del caos de notas a un segundo cerebro en 20 minutos con NotebookLM». Tutorial corto.
6. Post «Lo que haces tú / lo que haces con IA / lo que ya puede ir solo»: mapa de 3 columnas inspirado en el patrón de departamentos, con persona + IA.
7. Plantillas por oficio (ventas, docente, contador) como regalo de bienvenida al grupo del taller, no como producto barato.
8. Antes/después: el mismo encargo a un asistente sin proyecto vs. con un proyecto configurado (instrucciones + archivos).
9. Video de Roger: «Cada empleado nuevo te hace explicar todo otra vez. Escríbelo una vez para tu equipo y para tu IA».
10. Mini reto de 5 días «arma tu cerebro de negocio» que desemboca en la comunidad (N2→N3).

---

## P3 · Agentes que trabajan contigo (N3) — 15 anuncios curados

### Patrones por tópico
- **T3.1 Tu primer agente.** El competidor más agresivo en México es **Orangutan.ia · Builders Club**: 31 anuncios activos, US$99, curso de +20 h + 3 sesiones en vivo por semana, «+3.400 alumnos». Usa tres ángulos que rota en paralelo: **prueba** (un agente que atiende 200 clientes al día), **facilidad** («le hablas en español como a tu empleado y la IA construye») e **ingresos** («véndelo a empresas desde US$500»). Las clases gratis abren con un dolor cotidiano concreto: «contestar el mismo precio todo el día agota; tu vecino ya no lo hace» (Alexander Kast, clase en vivo «que no queda grabada»).
- **T3.2 Agentes con herramientas y skills.** «**Deja de ver tutoriales. Empieza a construir**» (Skool · Imperio Agéntico: cursos de Claude Code, Hermes, n8n y GHL, 6 vivos por semana, «el equipo revisa tus flujos hasta que funcionen»). Del lado de autoridad, másteres con doble titulación (EBIS, 113 días). En el low/mid: «ChatGPT ya no es suficiente», el «empleado digital que nunca duerme».
- **T3.3 MCP y automatizaciones.** n8n es la herramienta de enseñanza dominante. Hay curso gratis con diploma (Raiola, 101 días) y un **taller presencial gratuito** en Aguascalientes que lleva 119 días. MCP aparece como tutorial de 2 minutos con «comenta X» (Buzzy). Make y Zapier casi no se anuncian en español (8 resultados).
- **T3.4 Agentes en WhatsApp.** Tres registros. (a) **Miedo técnico**: que bloqueen tu número, usar la API oficial (Clientify, Josema: «Cuidado si vas a conectar WhatsApp a un agente»). (b) **Cuentas claras**: guía gratis para calcular cuánto cuesta mantener un agente antes de venderlo (Sarrazola). (c) **Reventa white label** (Deyaho). Casi nadie habla de **supervisión humana** del agente: todos venden el «24/7 sin ti».

### Top 5 de referencia
1. [Orangutan.ia · «crea agentes y véndelos desde US$500»](https://www.facebook.com/ads/library/?id=2069459383773661) — 3 versiones, parte de 31 anuncios simultáneos.
2. [Skool · Imperio Agéntico «deja de ver tutoriales»](https://www.facebook.com/ads/library/?id=4551562535117841) — comunidad con revisión de flujos.
3. [Indptdos · taller presencial gratis de 3 h](https://www.facebook.com/ads/library/?id=27628873076766798) — 119 días, formato local.
4. [Alexander Kast · «su vecino ya no contesta precios»](https://www.facebook.com/ads/library/?id=2104337193553280) — 3 versiones; gancho de dolor concreto + clase en vivo.
5. [Josema Fernández · «Cuidado si vas a conectar WhatsApp»](https://www.facebook.com/ads/library/?id=1511577254118402) — autoridad técnica sin vender.

### Huecos que AgenticOS puede ocupar
- **Agentes con reglas y revisión humana** («Personas + IA, trabajando juntas»): es el contra-ángulo claro frente al «24/7 mientras duermes» de todos. Ningún anuncio curado lo usa como mensaje principal.
- **Hermes y agentes con skills como producto propio**: aparecen solo dentro de la lista de cursos de Imperio Agéntico. Hay espacio para mostrar un ayudante real en producción (Softvibes Lab) y no solo tutoriales.
- **Precio de entrada**: Orangutan fija el ancla en US$99. Una comunidad de US$19–29/mes con vivos y revisión compite bien si se explica la diferencia (sistema + supervisión, no solo construir para revender).
- **Formato presencial en Cancún**: el taller local de Aguascalientes lleva casi 4 meses. Un taller presencial en Cancún/Riviera es poco disputado.

### 10 ideas de anuncio/post
1. Video «Mi agente contestó 40 mensajes hoy; yo aprobé 3». Muestra el punto de control humano.
2. Carrusel «Las 5 reglas que le pongo a un agente antes de dejarlo hablar con clientes».
3. Demo en pantalla: diseñar un ayudante en 4 pasos (tarea, instrucciones, herramientas, revisión). CTA: Sprint «Tu primer agente».
4. Reel de dolor concreto por oficio: «Si contestas lo mismo 30 veces al día, eso es un agente esperando nacer» (variantes: dentista, inmobiliaria, tienda).
5. Post técnico-honesto «WhatsApp + IA: qué conexión usar y cuál te puede costar el número», con el rigor de Roger como autoridad.
6. Calculadora gratuita «¿Cuánto cuesta realmente un agente al mes?» como lead magnet para BP2.
7. Clase en vivo gratuita con fecha y cupo, sin grabación, como incentivo de asistencia.
8. Testimonio en video de un miembro (cuando exista; sin inventar) contando el primer flujo que delegó.
9. Comparativo «Chatbot vs. agente vs. sistema», ligado a la ruta Idea → Prompt → Prototipo → Agente → Sistema.
10. Taller presencial en Cancún «Construye tu primer ayudante en 3 horas», con cupo limitado y formulario.

---

## P4 · IA que hace crecer tu negocio (N3→N4) — 22 anuncios curados

### Patrones por tópico
- **T4.1 Publicidad con IA.** Dos ganchos dominan. **Novedad + facilidad**: «esta nueva IA crea tus anuncios en minutos», video gratis, «+15.823 la usan». **Provocación**: «un minuto de silencio por el dinero que perdiste usando el botón Promocionar». También funciona «Meta cambió y la segmentación por intereses ya no sirve» (170 días, a WhatsApp). Mercatitlán abre con «si no te alcanza para contratar a alguien… la IA hace esa chamba contigo» (US$57/mes, garantía de 2x en 90 días, 99 días activo).
- **T4.2 Contenido con avatar.** Es el tópico con los anuncios más longevos. «**Esta persona no existe**» se usa para vender comunidad (SIM Club US$9/mes) y servicio DFY (UGC Studio, 10–100 creativos en 3–9 días). El canal «sin grabarte», con «una persona, infinitas versiones», lleva 394 días y 4 versiones (Thierry). Laura Blago hace retargeting con «retomar taller». Hay un contra-ángulo que vale estudiar: «te prometen un clon digital que hace todo; en medicina no funciona así» (Tere Balderas).
- **T4.3 Embudos y ventas con agentes.** Los anuncios van al dolor de los **leads perdidos por no responder a tiempo** (Dapta). Usan **demostración en vivo** («no te lo contamos, te lo demostramos: escríbenos y habla con el asistente», FMX) y **nicho vertical** con sistema patentado™ (Despega IA para climatización y solar, 21 anuncios). Para directivos: «tu equipo no necesita aprender más IA, necesita convertirla en ventas» (30X) y masterclass gratis con autoridad corporativa (Harvard, Oracle, SAP).
- **T4.4 Departamento de IA / implementación.** Los ángulos son operación que escala sin contratar (30X AI Operations), «tu empresa entera en un sistema; empiezas donde estás y creces por niveles» (NetAds, diagnóstico gratis), **white label** con 70 % recurrente para agencias (Bolten, 181 días), «franquicia» para montar tu agencia de IA (Hotmart) y «Deja de usar IA. Empieza a construir con ella» (diplomado). Ningún anunciante usa el concepto «Departamento de IA» como marca.

### Top 5 de referencia
1. [Thierry Planchais · «una persona, infinitas versiones»](https://www.facebook.com/ads/library/?id=661266716847779) — 394 días, 4 versiones, comenta → DM.
2. [La Casa del Miaurketing · «Meta cambió»](https://www.facebook.com/ads/library/?id=853011134084093) — 170 días, imagen → WhatsApp.
3. [Bolten · white label para agencias](https://www.facebook.com/ads/library/?id=3611726255663892) — 181 días.
4. [Mercatitlán AI Troopers · «no te alcanza para contratar»](https://www.facebook.com/ads/library/?id=1003315189423887) — 99 días, US$57/mes + garantía.
5. [FMX AI Flows · «no te lo contamos, te lo demostramos»](https://www.facebook.com/ads/library/?id=2309443279867161) — 61 días, demo por WhatsApp.

### Huecos que AgenticOS puede ocupar
- **«Departamento de IA» como categoría con nombre propio para pymes de México/LATAM**: nadie lo reclama. Hay agencias genéricas, SaaS y programas para directivos, pero no un «departamento» con personas que supervisan.
- **La escalera completa visible** (gratis → comunidad → sprint → departamento): los competidores muestran uno o dos peldaños. Mostrar la escalera da coherencia (ver NetAds: «creces por niveles»).
- **Demo en vivo por WhatsApp** del propio sistema de AgenticOS como prueba: la usan pocos y es la más convincente.
- **Avatar con honestidad**: frente al «clon que hace todo», posicionar el avatar como herramienta que la persona dirige (curso gratis Avatar IA 60 min).
- **Verticales**: Despega IA muestra que un sistema por nicho (climatización, solar) da anuncios más precisos. Cancún tiene verticales propias (hoteles, tours, inmobiliarias, clínicas dentales).

### 10 ideas de anuncio/post
1. Video «Así trabaja un Departamento de IA: 3 agentes, 1 persona que aprueba». Muestra el tablero y quién decide.
2. Anuncio N4 vertical Riviera Maya: «Tu hotel/tour pierde reservas a las 11 p. m.: así las atiende un agente supervisado». CTA: diagnóstico.
3. Demo por WhatsApp: «Escríbele a nuestro agente y pídele que te explique AgenticOS». La prueba es el producto.
4. Carrusel «La escalera: entiendes → aprovechas → orquestas → lo implementamos por ti». Un peldaño por tarjeta y un CTA por nivel.
5. Reel con el avatar de Roger o Chris diciendo «esta versión de mí la dirijo yo». Honestidad como diferencia; lleva al curso gratis de avatar.
6. Imagen provocadora para T4.1: «Si tu campaña la armó el botón Promocionar, no tienes estrategia, tienes una donación». Lleva al taller de publicidad con IA.
7. Post de Chris: «15 años dirigiendo vendedores: lo que la IA sí puede hacer por tu equipo comercial y lo que no».
8. Calculadora «¿Cuántos leads pierdes por responder tarde?» como lead magnet para BP3.
9. Caso ilustrativo rotulado como tal (sin inventar cifras): el mapa de procesos de una pyme con «persona / persona + IA / autónomo».
10. Anuncio a agencias y freelancers: «Ofrece IA con tu marca y nosotros operamos el sistema» (white label de Softvibes Lab). Bolten demuestra que este ángulo sostiene meses.

---

## Competidores del benchmark: qué se vio

| Competidor | Anuncios activos en MX | Qué corre |
|---|---|---|
| **Juan Lombana · Mercatitlán** | 52 (33 DCO, 12 carrusel) | Comunidad Skool **AI Troopers US$57/mes** con garantía de 2x en 90 días; curso de anuncios. Ángulos: «no te alcanza para contratar», curaduría anti-hype, autoridad (US$3M invertidos). El más antiguo lleva 99 días. **Competidor directo de la comunidad de pago.** |
| Platzi | 68 | Casi todo es Black Friday y contenido de opinión sobre IA. No compite en agentes. |
| IEBS | 5 (todos los países) | Máster MBAI, cierre de inscripción. |
| Aprendamos Marketing, Happpy, Luis Solarte, InnovaBlack | 0 anuncios relevantes encontrados | Las búsquedas por nombre no devolvieron anuncios suyos (solo coincidencias de otras páginas). |
| Chase AI | 0 relevantes en MX | Sin presencia en anuncios en México. |
| **Nuevos que no estaban en el benchmark** | — | **Orangutan.ia** (Builders Club, US$99, 31 anuncios), **Skool** como anunciante de comunidades de agentes (Imperio Agéntico, Cerebro Digital IA Club), **30X/Andrés Bilbao** (high ticket: Second Brain, AI Sales, AI Operations), **Daxus** (Claude gratis, 37 versiones), **Alexander Kast** (Claude desde cero), **Nievas Consulting** (cerebro de negocio + departamentos). Conviene añadirlos a `BENCHMARKING.md`. |

---

## 5 hallazgos clave

1. **Claude es la palabra de moda.** Aparece en el 21 % de los anuncios de IA en español, más que ChatGPT. Hay clases gratis, cursos de $99 MXN y *skills* por profesión. AgenticOS puede subirse con criterio: qué asistente usar para qué, sin casarse con uno.
2. **El mercado vende «construir y revender agentes»; casi nadie vende «dirigir y supervisar».** Ese es el espacio de «Menos prompts, más sistemas» y «Personas + IA».
3. **Hay dos competidores directos con la misma escalera que AgenticOS:** Mercatitlán (US$57/mes con garantía) y Orangutan (US$99 con vivos), más los clubes que Skool anuncia por su cuenta (uno con 4 niveles «de cero a equipo de agentes»). La diferencia tiene que ser explícita: negocio + revisión humana + departamento DFY.
4. **Los anuncios que duran son simples:** comentar una palabra clave → DM, un lead magnet útil, un taller con fecha. La mediana de vida es de 15 días. Para la prueba de USD 10, conviene probar 3–5 variantes simples en lugar de un video caro.
5. **«Cerebro de negocio» y «Departamento de IA» casi no tienen competencia publicitaria.** Solo Nievas muestra el concepto. El cerebro 3D con citas es un diferenciador visual que nadie más anuncia.

---

## Método y limitaciones

**Qué se hizo**
- 61 búsquedas en la Biblioteca de Anuncios con Chromium headless (Playwright) sobre la URL pública, sin sesión ni credenciales: `active_status=active&country=MX&content_languages[0]=es&search_type=keyword_unordered`. Se usaron entre 1 y 3 términos por cada uno de los 16 tópicos, 4 términos genéricos (taller, masterclass, comunidad, Skool) y 9 nombres de competidores del benchmark.
- Los datos se leyeron de las respuestas JSON que la propia página carga (primeros ~30 resultados + 4 desplazamientos de paginación). Se obtuvieron 2.990 resultados, que deduplicados dan **2.402 anuncios únicos**. Un filtro de relevancia (menciona IA/agentes/automatización en el texto y está en español) dejó **1.306 anuncios de 562 anunciantes**.
- Curaduría manual de **69 anuncios** priorizando antigüedad, número de versiones, ajuste al tópico y diversidad de anunciantes. Cada uno se anotó con tópico, ángulo, nivel de conciencia, modelo DIY/DWY/DFY, peldaño y oferta.
- Nimble y la API oficial no se usaron: el acceso directo a la página pública devolvió datos estructurados completos. La API `ads_archive` solo cubre anuncios políticos en México.

**Cobertura real**

| Pilar | Anuncios curados | Cobertura |
|---|---|---|
| P1 | 19 | Buena en los 4 tópicos |
| P2 | 13 | T2.1 y T2.2 con poca oferta real; «segundo cerebro» contaminado con nutrición; «entrena la IA con tu información» y «GPTs personalizados» dieron 0 resultados en MX |
| P3 | 15 | Buena; Make/Zapier casi sin anuncios en español |
| P4 | 22 | Muy buena (el tópico con más anunciantes) |

**Limitaciones (dilas antes de usar los datos)**
- **Orden por relevancia, no por antigüedad.** Solo se vieron los primeros 45–75 resultados de cada búsqueda. Los totales que reporta Meta (p. ej. 13.078 para «n8n») están inflados porque la búsqueda sin orden coincide con cualquier palabra suelta. Puede haber anuncios longevos que no se capturaron.
- **Sin gasto, impresiones ni alcance**: Meta no los publica para anuncios comerciales en México. «Días activo» se calcula desde la fecha de inicio y no garantiza circulación continua. «Versiones» es el número de anuncios que comparten el creativo según la biblioteca.
- **El gancho está tomado de la primera línea del texto**, no de los 3 primeros segundos del video. Los videos no se vieron ni se descargaron.
- **Precios y ofertas solo cuando aparecen en el texto del anuncio.** No se visitaron las landings ni los WhatsApp, así que «precio no visible» significa justamente eso.
- **País MX = anuncios entregados en México.** Incluye anunciantes de Colombia, Argentina, Perú y España. No se verificó el país de cada anunciante.
- Ángulo, nivel y modelo son **juicio del analista** sobre el texto, no datos de Meta.
- La captura es del 27-11-2026, en plena temporada de Black Friday, lo que sesga hacia ofertas con descuento (Platzi, DevTalles, IEBS).

**Archivos de trabajo** (en `_work/` y `_raw/`, no son entregables): `all_ads_raw.json` (2.402 anuncios con todos los campos), `universo_relevante.csv` (1.306 filtrados), `summary.json` (cobertura por término), HTML y JSON crudos por búsqueda. Scripts en `_scripts/` (`scrape.js`, `parse.py`, `annotate.py`) para repetir la captura cada 2 semanas, como pide `BENCHMARKING.md` §5.
