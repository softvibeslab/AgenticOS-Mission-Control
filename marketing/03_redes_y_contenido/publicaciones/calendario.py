"""FUENTE ÚNICA del calendario de AgenticOS (IG @agenticos.mx + Página FB «Agentic OS").
Cada pieza va a UNA red con su copy nativo (las historias pueden ir a las dos).
Horas en CDMX (UTC-6). Editar aquí; luego:  python3 src/calendario_md.py   (regenera CALENDARIO.md)
Campos: id, redes, fecha, hora, formato, pilar, fuente, archivos, copy, primer_comentario (FB), fijar, estado."""

K = "../kit_vestir_redes/png/"
TALLER = "https://agenticos.club/taller/"
SKOOL = "https://www.skool.com/agenticos"
C_TALLER = f"👉 Taller gratis en vivo · martes 15-dic · 19:00 CDMX: {TALLER}"

PIEZAS = [
# ═══════════════════════════ INSTAGRAM · 10 de inicio ═══════════════════════════
dict(id="IG01", redes=["ig"], fecha="2026-11-27", hora="13:20", formato="imagen", pilar="IA con criterio", estado="publicado",
     fuente="Kit · tagline", archivos=[K + "04_post_menos_prompts_1080x1350.png"],
     copy="""No te falta otro prompt. Te falta un sistema. ⚙️

Primero la tarea. Después el agente. Lo sensible lo apruebas tú.

Así trabajamos en AgenticOS → link en bio.

#inteligenciaartificial #agentesdeia #automatizacion #emprendedoresmexico #chatgpt"""),

dict(id="IG02", redes=["ig"], fecha="2026-11-28", hora="12:30", formato="carrusel 6", pilar="Primero la tarea",
     fuente="Skool · Trabaja con dot › Tu primera tarea con dot", archivos=[K + "06_carrusel_primero_la_tarea_0{1..6}.png"],
     copy="""«Ayúdame con mi negocio» es el peor encargo que le puedes hacer a la IA.

No porque la IA sea mala: ni una persona sabría qué entregarte.

Lo que sí funciona (y lo usamos en cada práctica de la comunidad):
1. Un reto concreto que puedas comprobar
2. Contexto, con datos inventados mientras practicas
3. Un encargo claro… y pedirle primero su plan
4. Revisar y pedir una 2.ª versión con UNA corrección

Guárdalo 📌 para tu próxima conversación con ChatGPT, Gemini o Claude.

¿Quieres la plantilla del encargo lista para copiar? Comenta AGENTES y te la mandamos por DM.

#inteligenciaartificial #chatgpt #agentesdeia #productividad #emprendedoresmexico"""),

dict(id="IG03", redes=["ig"], fecha="2026-11-29", hora="12:30", formato="carrusel 6", pilar="Primero la tarea",
     fuente="Clase pilar «Los 3 niveles de IA»", archivos=["I04_carrusel_3_niveles/0{1..6}.png"],
     copy="""La mayoría se queda en el nivel 1 de la IA sin saber que existen otros dos.

Nivel 1 · La IA responde. Ideas y borradores… pero el trabajo lo sigues haciendo tú.
Nivel 2 · La IA ejecuta. Un agente usa herramientas y te entrega un resultado.
Nivel 3 · La IA opera contigo. Varios agentes sostienen un proceso completo, y una persona aprueba lo sensible.

No se trata de saltar al 3. Se trata de dar el siguiente paso con una tarea que puedas comprobar.

¿En cuál estás hoy? Comenta 1, 2 o 3 y te decimos por dónde empezar 👇

#inteligenciaartificial #agentesdeia #chatgpt #transformaciondigital #emprendedoresmexico"""),

dict(id="IG04", redes=["ig"], fecha="2026-11-30", hora="19:00", formato="carrusel 7", pilar="Taller 15-dic", fijar=True,
     fuente="Estrategia de lanzamiento · guion del taller", archivos=[K + "05_carrusel_taller_0{1..7}.png"],
     copy="""Ya usas ChatGPT. El siguiente paso es dejar de hacer tú todo el trabajo. 🛠️

Taller gratis en vivo: De preguntarle a la IA a ponerla a trabajar
📅 Martes 15 de diciembre
🕖 19:00 CDMX · 20:00 Cancún · 90 min
👥 Con Chris y Roger

Vas a ver:
→ 3 tareas de tu semana que un agente puede hacer
→ Cómo darle instrucciones y revisar lo que entrega
→ Cuándo NO usar IA
→ Un agente armado en vivo, paso a paso

Sin programar. Sales con una tarea delegada.

Comenta TALLER y te mandamos el registro, o entra al link de la bio.

#tallergratis #inteligenciaartificial #agentesdeia #chatgpt #emprendedoresmexico"""),

dict(id="IG05", redes=["ig"], fecha="2026-12-01", hora="12:30", formato="reel 18 s (sin cara)", pilar="Agentes en acción",
     fuente="Skool · Diseña tu ayudante › Qué es un agente (y qué no)", archivos=["I07_reel_que_es_un_agente/reel.mp4"],
     copy="""ChatGPT te responde. Un agente hace la tarea. Esa es toda la diferencia. ⚡

Un agente puede abrir tus archivos, investigar, ordenar y entregarte un resultado. Pero solo funciona bien con 3 cosas:
1. Una tarea clara
2. Contexto y reglas
3. Alguien que revise

¿Te quedó alguna duda? Déjala en comentarios y la respondemos en otro video.

#agentesdeia #inteligenciaartificial #chatgpt #automatizacion #iaparanegocios"""),

dict(id="IG06", redes=["ig"], fecha="2026-12-02", hora="12:30", formato="carrusel 7", pilar="Agentes en acción",
     fuente="Ángulo A4 (prueba concreta) + Skool · Bóveda de recursos", archivos=["I05_carrusel_5_tareas/0{1..7}.png"],
     copy="""Si haces esto cada semana, un agente ya te puede ayudar 👇

01 Resumir reuniones y separar decisiones de pendientes
02 Preparar borradores de respuesta a las preguntas de siempre
03 Ordenar lo que entra: correos, mensajes, prospectos
04 Armar el reporte semanal con tus hojas y notas
05 Investigar a un prospecto antes de la llamada

La regla que no negociamos: el agente prepara, tú apruebas. Nada se envía, se paga o se borra sin tu visto bueno.

¿Cuál te quitaría más carga? Comenta el número 👇

#agentesdeia #productividad #inteligenciaartificial #automatizacion #emprendedoresmexico"""),

dict(id="IG07", redes=["ig"], fecha="2026-12-03", hora="12:30", formato="carrusel 6", pilar="Primero la tarea",
     fuente="Skool · Empieza aquí › Profundiza · Fundamentos de IA (Modelo, asistente y agente)", archivos=["IG06_carrusel_modelo_asistente_agente/0{1..6}.png"],
     copy="""«Le pedí a ChatGPT que mandara el correo y no lo hizo.»

Normal. Redactar un mensaje no es lo mismo que enviarlo.

Modelo → genera la respuesta.
Asistente → es la app con la que conversas (chat, archivos, memoria…).
Agente → elige pasos y usa herramientas, dentro de los permisos que le das.

Antes de delegar cualquier cosa pregúntate: ¿qué puede leer, qué puede cambiar y cuándo debe pedirme permiso?

Sale de la lección gratis «Fundamentos de IA» de nuestra comunidad. Comenta AGENTES y te mandamos el enlace.

#inteligenciaartificial #chatgpt #agentesdeia #aprendeia #emprendedoresmexico"""),

dict(id="IG08", redes=["ig"], fecha="2026-12-04", hora="12:30", formato="imagen", pilar="IA con criterio",
     fuente="Skool · Fundamentos › Límites, revisión y privacidad", archivos=["I06_imagen_cuando_no_usar_ia/01.png"],
     copy="""Saber cuándo NO usar IA también es saber usarla. 🛑

✕ Cuando no puedes revisar si el resultado está bien
✕ Con datos de clientes sin su permiso
✕ Para enviar, pagar o borrar sin que una persona apruebe
✕ Cuando todavía no sabes qué tarea quieres resolver

Ninguna herramienta arregla un encargo mal planteado. Primero la tarea. Después el agente.

¿Qué otro agregarías? 👇

#inteligenciaartificial #iaresponsable #agentesdeia #chatgpt #emprendedoresmexico"""),

dict(id="IG09", redes=["ig"], fecha="2026-12-05", hora="12:30", formato="reel 21 s (sin cara)", pilar="IA con criterio", fijar=True,
     fuente="guiones-video V2 · Manifiesto «Primero la tarea»", archivos=["IG08_reel_manifiesto/reel.mp4"],
     copy="""Deja de comprar herramientas de IA. Empieza por la tarea. 🧭

La que se repite. La que se pierde. La que nadie quiere hacer.
A esa tarea le pones un agente con una función, sus herramientas y reglas claras. Y lo sensible lo apruebas tú.

No se trata de reemplazar personas. Se trata de que tu equipo deje de cargar con todo.

Eso es AgenticOS: menos prompts, más sistemas.

#agentesdeia #inteligenciaartificial #iaparanegocios #automatizacion #emprendedoresmexico"""),

dict(id="IG10", redes=["ig"], fecha="2026-12-06", hora="12:30", formato="reel 16 s (sin cara)", pilar="Comunidad y fundadores", fijar=True,
     fuente="PIEZAS_FIJADAS · Reel «Quiénes somos»", archivos=["I08_reel_quienes_somos/reel.mp4"],
     copy="""Uno lleva más de 15 años formando equipos de ventas. El otro construye agentes de IA. Llegamos a la misma conclusión 👇

El problema casi nunca es el talento ni la herramienta. Es no tener un sistema… y no saber qué tarea darle a la IA.

Somos Chris y Roger. Por eso creamos AgenticOS: para pasar de preguntarle a la IA a ponerla a trabajar, con reglas y con una persona que revisa.

Si acabas de llegar, empieza por el taller gratis del martes 15-dic (link en bio) 👋

#agentesdeia #inteligenciaartificial #emprendedoresmexico #cancun #iaparanegocios"""),

# ═══════════════════════════ FACEBOOK · 10 de inicio ═══════════════════════════
dict(id="FB01", redes=["fb"], fecha="2026-11-27", hora="13:20", formato="imagen", pilar="IA con criterio", estado="publicado",
     fuente="Kit · tagline", archivos=[K + "04_post_menos_prompts_1080x1350.png"],
     copy="(Publicado el 27-nov como prueba.)"),

dict(id="FB02", redes=["fb"], fecha="2026-11-28", hora="19:00", formato="post de texto", pilar="Comunidad y fundadores",
     fuente="Brief §1 y §2 · Manifiesto", archivos=[], primer_comentario=f"Si quieres empezar ya: el martes 15 de diciembre damos un taller gratis en vivo 👉 {TALLER}",
     copy="""Casi todas las personas que conocemos ya usan ChatGPT. Y casi todas siguen haciendo el trabajo pesado a mano.

Le preguntan cosas, le piden un texto, a veces les ahorra unos minutos. Pero ordenar lo que entra, preparar el reporte, dar seguimiento o investigar antes de una llamada… eso sigue en su lista.

La IA ya puede ayudar con buena parte de eso. Lo que falta casi nunca es otra herramienta ni el «prompt perfecto». Falta saber qué tarea darle, cómo explicársela y cómo revisar lo que entrega.

Por eso creamos AgenticOS: una comunidad en México para pasar de preguntarle a la IA a ponerla a trabajar, con tres reglas:
✅ Primero la tarea.
✅ Menos prompts, más sistemas.
✅ Lo sensible lo apruebas tú.

Sin promesas de dinero fácil. Con práctica real y gente que te acompaña.

Cuéntanos en los comentarios: ¿para qué usas hoy la IA en tu trabajo?

— Chris y Roger"""),

dict(id="FB03", redes=["fb"], fecha="2026-11-29", hora="19:00", formato="imagen-pregunta", pilar="Comunidad y fundadores",
     fuente="Estrategia maestra · escucha (dolores reales)", archivos=["FB03_imagen_pregunta/01.png"],
     copy="""Pregunta en serio 👇

Si la IA pudiera encargarse de UNA sola tarea de tu semana, y hacerla bien, ¿cuál le darías?

La que más se repite, la que siempre se queda para el final, la que nadie quiere hacer…

Vamos a leer todas las respuestas. Con las más comunes armamos los ejemplos del taller del 15 de diciembre."""),

dict(id="FB04", redes=["fb"], fecha="2026-11-30", hora="13:00", formato="álbum 7 fotos", pilar="Taller 15-dic", fijar=True,
     fuente="Estrategia de lanzamiento · guion del taller", archivos=[K + "05_carrusel_taller_0{1..7}.png"],
     primer_comentario=f"Regístrate aquí 👉 {TALLER}\nEl enlace de la sesión llega por el grupo de WhatsApp.",
     copy="""📌 Taller gratis en vivo: De preguntarle a la IA a ponerla a trabajar

Si ya usas ChatGPT, Gemini o Claude pero sientes que sigues haciendo todo tú, este taller es para ti.

📅 Martes 15 de diciembre
🕖 19:00 CDMX (20:00 Cancún) · 90 minutos
👥 Con Chris y Roger, en vivo por Zoom
💸 Gratis

Qué vamos a ver:
1️⃣ 3 tareas de tu semana que un agente puede hacer por ti
2️⃣ Cómo darle instrucciones y revisar lo que entrega
3️⃣ Cuándo NO usar IA (y qué debe revisar siempre una persona)
4️⃣ Armamos un agente sencillo en vivo, paso a paso

No necesitas programar. Sales con una tarea delegada antes de que termine.

El registro está en el primer comentario 👇 ¿Dudas? Escríbelas aquí y te respondemos."""),

dict(id="FB05", redes=["fb"], fecha="2026-12-01", hora="19:00", formato="imagen + guía en texto", pilar="Primero la tarea",
     fuente="Skool · Fundamentos › Cómo pedir un resultado útil", archivos=["FB04_imagen_4_elementos/01.png"],
     primer_comentario=f"Esto viene de la lección «Fundamentos de IA», gratis en nuestra comunidad 👉 {SKOOL}",
     copy="""No necesitas el «prompt perfecto». Necesitas un encargo claro.

Un buen encargo a la IA tiene 4 partes:
1. Qué necesitas: el resultado, no el tema.
2. Qué información debe usar, y solo esa.
3. Qué límites respeta: lo que no debe inventar ni hacer.
4. Cómo lo quieres recibir: lista, tabla, borrador…

Un ejemplo que puedes copiar hoy:
«Resume estas notas de reunión. Usa solo este texto. No inventes responsables. Entrégalo como lista: decisiones, tareas y preguntas pendientes.»

Pruébalo y cuéntanos en los comentarios qué cambió en la respuesta."""),

dict(id="FB06", redes=["fb"], fecha="2026-12-02", hora="19:00", formato="video 18 s", pilar="Agentes en acción",
     fuente="Skool · Diseña tu ayudante › Qué es un agente (y qué no)", archivos=["I07_reel_que_es_un_agente/reel.mp4"],
     primer_comentario=C_TALLER,
     copy="""¿Cuál es la diferencia entre ChatGPT y un agente de IA? En 20 segundos 👇

ChatGPT te responde. Un agente hace la tarea: consulta tus archivos, investiga, ordena y te entrega un resultado.

Pero hay una parte que casi nadie menciona: un agente solo funciona bien con una tarea clara, contexto con reglas y una persona que revise.

¿Qué tarea te gustaría ver resuelta por un agente? Te leemos."""),

dict(id="FB07", redes=["fb"], fecha="2026-12-03", hora="19:00", formato="imagen + recurso gratis", pilar="IA con criterio",
     fuente="Skool · Fundamentos › Guía para elegir tu agente de IA (precios revisados 28-oct-2026)", archivos=["FB07_imagen_guia_elegir_agente/01.png"],
     primer_comentario=f"La guía completa (curso «Fundamentos de IA» → «Guía para elegir tu agente de IA») 👉 {SKOOL}",
     copy="""Antes de pagar otra suscripción de IA, lee esto.

Armamos una guía gratuita que compara 6 opciones de agentes de IA (ChatGPT dots, Grok Bot, Meta Muse, Instinct, Hermes Agent y Cue by Manus) para que elijas según tu tarea, no según la moda.

Lo más útil de la guía no es la tabla, es el método:
1. Define el resultado: «Quiero que me ayude a ___ usando ___ y me entregue ___».
2. Calcula el costo completo: suscripción, conexiones y tu tiempo de revisión.
3. Prueba en pequeño, con datos ficticios, antes de conectar tus cuentas.

Es gratis dentro de la comunidad (enlace en el primer comentario). Los precios se revisaron a finales de octubre: confírmalos antes de contratar."""),

dict(id="FB08", redes=["fb"], fecha="2026-12-04", hora="19:00", formato="álbum 7 fotos", pilar="Agentes en acción",
     fuente="Ángulo A1 (tiempo) + A4", archivos=["I05_carrusel_5_tareas/0{1..7}.png"], primer_comentario=C_TALLER,
     copy="""5 tareas que probablemente haces cada semana… y que un agente de IA ya puede preparar por ti:

1. Resumir tus reuniones y separar decisiones de pendientes.
2. Preparar borradores de respuesta a las preguntas que más te hacen tus clientes.
3. Ordenar lo que entra: correos, mensajes o prospectos.
4. Armar tu reporte semanal a partir de tus hojas y notas.
5. Investigar a un prospecto antes de una llamada.

Fíjate en la palabra «preparar». El agente prepara; tú revisas y apruebas. Nada se envía, se paga o se borra sin tu visto bueno.

¿Cuál de las 5 te quitaría más carga? Responde con el número."""),

dict(id="FB09", redes=["fb"], fecha="2026-12-05", hora="19:00", formato="imagen", pilar="IA con criterio",
     fuente="Skool · Fundamentos › Por qué puede sonar segura y equivocarse", archivos=["FB08_imagen_suena_segura/01.png"],
     copy="""La IA puede equivocarse con mucha seguridad. Y ese es justo el problema.

Una respuesta fluida no es lo mismo que una respuesta correcta. Cuando a la IA le falta información, suele rellenar el hueco con algo que suena bien: una fecha, una cifra, un nombre.

Antes de usar lo que te entrega, revisa siempre:
✔️ Fechas y cifras
✔️ Fuentes (ábrelas y comprueba que dicen lo que la IA asegura)
✔️ Compromisos y nombres

Y si se trata de una decisión médica, legal o financiera importante, consulta a un profesional.

¿Alguna vez la IA te inventó algo? Cuéntanos qué fue 👇"""),

dict(id="FB10", redes=["fb"], fecha="2026-12-06", hora="19:00", formato="video 16 s", pilar="Comunidad y fundadores",
     fuente="PIEZAS_FIJADAS · Reel «Quiénes somos»", archivos=["I08_reel_quienes_somos/reel.mp4"], primer_comentario=C_TALLER,
     copy="""Hola 👋 Somos Chris y Roger, los que estamos detrás de AgenticOS.

Chris lleva más de 15 años formando equipos de ventas en Cancún. Roger construye y opera agentes de IA. Venimos de mundos distintos y llegamos a la misma conclusión: el problema casi nunca es el talento ni la herramienta. Es no tener un sistema.

AgenticOS es nuestra forma de resolverlo: una comunidad para dueños de negocio y profesionales en México que quieren delegarle tareas reales a la IA, con reglas claras y con una persona que revisa.

Si acabas de llegar a la página, bienvenido. Cuéntanos a qué te dedicas y qué te gustaría resolver con IA."""),

# ═══════════════════════════ HISTORIAS DE INICIO (IG + FB) ═══════════════════════════
dict(id="H28", redes=["ig", "fb"], fecha="2026-11-28", hora="09:00", formato="historias (4) «Empieza aquí»", pilar="Comunidad y fundadores",
     fuente="Kit · destacada «Empieza aquí»", archivos=["I09_historias_empieza_aqui/0{1..4}.png"],
     copy="(Sin texto.) Después: crear la destacada «Empieza aquí» en IG con la portada 03_destacada_1_empieza.png y responder por DM a quien conteste A, B o C."),

# ═══════════════════════════ SEMANA PREVIA · 8–14 DIC ═══════════════════════════
dict(id="S08-IG", redes=["ig"], fecha="2026-12-08", hora="12:30", formato="carrusel 7", pilar="Primero la tarea",
     fuente="Skool · Aprende a trabajar con tu asistente", archivos=["S08_carrusel_error_comun/0{1..7}.png"],
     copy="""Le pides todo en una frase y te quedas con la primera respuesta. Ese es el error más común con ChatGPT 👇

Sin contexto, la IA rellena los huecos con suposiciones. Y suena tan segura que no notas cuáles son.

Cómo evitarlo:
01 Dale una tarea concreta y su contexto
02 Pídele primero su plan (y que pregunte lo que le falte)
03 Revisa y pide una 2.ª versión, una corrección a la vez

Lo practicamos en vivo el martes 15-dic. Comenta TALLER y te mandamos el registro.

#chatgpt #inteligenciaartificial #agentesdeia #productividad #emprendedoresmexico"""),

dict(id="S08-FB", redes=["fb"], fecha="2026-12-08", hora="19:00", formato="álbum 7 fotos", pilar="Primero la tarea",
     fuente="Skool · Aprende a trabajar con tu asistente", archivos=["S08_carrusel_error_comun/0{1..7}.png"], primer_comentario=C_TALLER,
     copy="""El error más común al usar ChatGPT (casi todos lo cometimos al principio):

Pedirle todo en una sola frase… y quedarnos con la primera respuesta.

El problema es que, sin contexto, la IA rellena los huecos con suposiciones. Y lo hace con tanta seguridad que no notas cuáles son.

Tres cambios pequeños que lo arreglan:
1. Dale una tarea concreta y el contexto que necesita.
2. Pídele primero su plan, y que te pregunte lo que le falte en vez de inventarlo.
3. Revisa y pide una segunda versión, con una sola corrección a la vez.

¿Cuál de los tres te cuesta más? Te leemos."""),

dict(id="S09-IG", redes=["ig"], fecha="2026-12-09", hora="10:00", formato="imagen (anuncio del live)", pilar="Comunidad y fundadores",
     fuente="Estrategia de lanzamiento · live 9-dic", archivos=["S09_imagen_live/01.png"],
     pendiente="Confirmar la hora del live con Chris. El live se transmite desde la app.",
     copy="""Hoy a las 19:00 (CDMX) nos vemos en vivo aquí 🔴

Chris y Roger responden tus preguntas sobre agentes de IA: qué son, qué tareas conviene delegar, qué cuidar y cómo empezar sin programar.

Déjanos tu pregunta en comentarios desde ya y la respondemos al aire 👇

#live #agentesdeia #inteligenciaartificial #chatgpt #emprendedoresmexico"""),

dict(id="S09-FB", redes=["fb"], fecha="2026-12-09", hora="10:00", formato="imagen (anuncio del live)", pilar="Comunidad y fundadores",
     fuente="Estrategia de lanzamiento · live 9-dic", archivos=["S09_imagen_live/01.png"],
     pendiente="Confirmar la hora del live con Chris.",
     copy="""Hoy en vivo, 19:00 (CDMX) · 20:00 (Cancún) 🔴

Chris y Roger van a responder tus preguntas sobre agentes de IA: qué son, qué tareas sí conviene delegarles, qué cuidar con tus datos y cómo empezar sin programar.

Deja tu pregunta en los comentarios de este post y la contestamos en el live."""),

dict(id="S10-IG", redes=["ig"], fecha="2026-12-10", hora="12:30", formato="reel 20 s (sin cara)", pilar="Agentes en acción",
     fuente="Skool · Tu primera tarea con dot (encargo + plan + revisión)", archivos=["S10_reel_asi_trabaja_un_agente/reel.mp4"],
     copy="""Así se ve delegarle una tarea a un agente, paso a paso 👇 (ejemplo con datos ficticios)

1. Tú le haces un encargo claro
2. Te muestra su plan antes de empezar
3. Te entrega el resultado ordenado
4. Tú decides qué se envía

No es magia: tarea clara + contexto + reglas + una persona que revisa.

Lo armamos juntos en el taller gratis del martes · link en bio.

#agentesdeia #inteligenciaartificial #automatizacion #chatgpt #emprendedoresmexico"""),

dict(id="S10-FB", redes=["fb"], fecha="2026-12-10", hora="19:00", formato="video 20 s", pilar="Agentes en acción",
     fuente="Skool · Tu primera tarea con dot", archivos=["S10_reel_asi_trabaja_un_agente/reel.mp4"], primer_comentario=C_TALLER,
     copy="""Así se ve, en 20 segundos, delegarle una tarea a un agente de IA (ejemplo con datos ficticios):

Primero le haces un encargo claro. Antes de empezar, te muestra su plan. Luego te entrega el resultado ordenado. Y al final eres tú quien decide qué se envía.

Ese último paso es el que más importa. ¿Tú qué tarea le darías primero?"""),

dict(id="S11-IG", redes=["ig"], fecha="2026-12-11", hora="12:30", formato="carrusel 6", pilar="Agentes en acción",
     fuente="Ángulo A4 · ejemplo ilustrativo (reporte semanal)", archivos=["S11_carrusel_antes_despues/0{1..6}.png"],
     copy="""Lo que cambia cuando delegas una tarea (ejemplo ilustrativo) 👇

Antes: copias datos de tres hojas, armas el resumen a mano y lo mandas tarde… o no lo mandas.
Después: el agente junta los datos, arma un borrador y te marca lo que no cuadra.

Y tú haces lo importante: revisar, corregir y decidir.

¿Qué tarea delegarías tú? Escríbela en comentarios 👇

#agentesdeia #inteligenciaartificial #productividad #automatizacion #emprendedoresmexico"""),

dict(id="S11-FB", redes=["fb"], fecha="2026-12-11", hora="19:00", formato="álbum 6 fotos", pilar="Agentes en acción",
     fuente="Ángulo A4 · ejemplo ilustrativo", archivos=["S11_carrusel_antes_despues/0{1..6}.png"], primer_comentario=C_TALLER,
     copy="""Un ejemplo (ilustrativo) de lo que cambia al delegar una tarea: el reporte semanal de un negocio pequeño.

Antes: copias datos de tres hojas distintas, armas el resumen a mano y lo mandas tarde… o no lo mandas.

Después: el agente junta los datos, arma un borrador con lo que cambió y te marca lo que no cuadra para que lo revises.

No es magia. Es un sistema: una tarea clara, contexto, reglas y una persona que revisa.

¿Qué tarea de tu negocio te gustaría ver así?"""),

dict(id="S12-IG", redes=["ig"], fecha="2026-12-12", hora="12:30", formato="imagen", pilar="Taller 15-dic",
     fuente="Estrategia maestra · decisión 6 («para quién NO es»)", archivos=["S12_imagen_para_quien/01.png"],
     copy="""El taller del martes NO es para todos (y está bien) 👇

Es para ti si ya usas ChatGPT, Gemini o Claude, quieres delegarle tareas reales a la IA y no quieres programar.

No es para ti si buscas dinero rápido o «IA mágica», o quieres que la IA decida por ti sin revisar.

¿Te viste en el «sí»? Martes 15-dic · 19:00 CDMX · gratis. Comenta TALLER y te mandamos el registro.

#tallergratis #agentesdeia #inteligenciaartificial #chatgpt #emprendedoresmexico"""),

dict(id="S12-FB", redes=["fb"], fecha="2026-12-12", hora="19:00", formato="imagen", pilar="Taller 15-dic",
     fuente="Estrategia maestra · decisión 6", archivos=["S12_imagen_para_quien/01.png"],
     primer_comentario=f"Registro gratuito 👉 {TALLER}",
     copy="""Preferimos decirlo claro: el taller del martes no es para todos.

Es para ti si ya usas ChatGPT, Gemini o Claude, quieres delegarle tareas reales a la IA y no quieres programar.

No es para ti si buscas dinero rápido, «IA mágica» o que la IA decida por ti sin revisar nada.

Si te viste en el primer grupo: martes 15 de diciembre, 19:00 (CDMX), gratis. El registro está en el primer comentario."""),

dict(id="S13-IG", redes=["ig"], fecha="2026-12-13", hora="12:30", formato="reel 16 s (sin cara)", pilar="Taller 15-dic",
     fuente="Guion del taller (bloques 15–65 min)", archivos=["S13_reel_que_te_llevas/reel.mp4"],
     copy="""Lo que te llevas el martes en 90 minutos 👇

01 Tres tareas de tu semana que puedes delegar
02 Cómo darle instrucciones a la IA y revisar lo que entrega
03 Cuándo NO usar IA
04 Un agente armado en vivo

Y sales con una tarea delegada.

Martes 15-dic · 19:00 CDMX · gratis · link en bio.

#tallergratis #agentesdeia #inteligenciaartificial #chatgpt #emprendedoresmexico"""),

dict(id="S13-FB", redes=["fb"], fecha="2026-12-13", hora="19:00", formato="video 16 s", pilar="Taller 15-dic",
     fuente="Guion del taller", archivos=["S13_reel_que_te_llevas/reel.mp4"], primer_comentario=f"Registro gratuito 👉 {TALLER}",
     copy="""Faltan 2 días. Esto es lo que vas a llevarte del taller del martes:

→ Tres tareas de tu semana que puedes delegar a un agente.
→ Cómo darle instrucciones a la IA y revisar lo que entrega.
→ Cuándo NO usar IA.
→ Un agente sencillo armado en vivo, paso a paso.

Y una tarea delegada antes de que termine la sesión. Martes 15 de diciembre, 19:00 (CDMX), gratis."""),

dict(id="S14-IG", redes=["ig"], fecha="2026-12-14", hora="12:30", formato="imagen", pilar="Taller 15-dic",
     fuente="Estrategia de lanzamiento · D13 «mañana»", archivos=["S14_imagen_manana/01.png"],
     copy="""Es mañana ⏰

Taller gratis en vivo: de preguntarle a la IA a ponerla a trabajar.
🇲🇽 19:00 CDMX · 🏝️ 20:00 Cancún · 90 min con Chris y Roger

Ten a la mano ChatGPT, Gemini o Claude: vas a delegar tu primera tarea durante la sesión.

¿Aún no te registras? Comenta TALLER o entra al link de la bio.

#tallergratis #agentesdeia #inteligenciaartificial #chatgpt #emprendedoresmexico"""),

dict(id="S14-FB", redes=["fb"], fecha="2026-12-14", hora="19:00", formato="imagen", pilar="Taller 15-dic",
     fuente="Estrategia de lanzamiento · D13", archivos=["S14_imagen_manana/01.png"], primer_comentario=f"Último día para registrarte 👉 {TALLER}",
     copy="""Es mañana: martes 15 de diciembre, 19:00 (CDMX) · 20:00 (Cancún).

90 minutos con Chris y Roger para pasar de preguntarle a la IA a ponerla a trabajar. Sin programar.

Un consejo: ten abierto ChatGPT, Gemini o Claude, porque vas a delegar tu primera tarea durante la sesión.

Si ya te registraste, el enlace llega por el grupo de WhatsApp. Si no, el registro está en el primer comentario."""),

# ═══════════════════════════ HISTORIAS DIARIAS · 8–15 DIC (IG + FB) ═══════════════════════════
*[dict(id=f"H{d}", redes=["ig", "fb"], fecha=f"2026-12-{d}", hora="09:00", formato="historia (cuenta regresiva)", pilar="Taller 15-dic",
       fuente="Estrategia de lanzamiento", archivos=[f"H_historias_cuenta_regresiva/{d}-dic.png"] + (["S09_imagen_live/historia.png"] if d == "09" else []),
       copy="(Sin texto.) Desde la app se puede añadir el sticker de cuenta regresiva y el de enlace a /taller/.")
   for d in ["08", "09", "10", "11", "12", "13", "14"]],
dict(id="H15", redes=["ig", "fb"], fecha="2026-12-15", hora="16:00 / 18:45 / 19:00", formato="historias (3)", pilar="Taller 15-dic",
     fuente="Estrategia de lanzamiento · recordatorios 3 h, 15 min y en vivo",
     archivos=["H_historias_cuenta_regresiva/15-dic_a_3h.png", "H_historias_cuenta_regresiva/15-dic_b_15min.png", "H_historias_cuenta_regresiva/15-dic_c_en_vivo.png"],
     copy="(Sin texto.) 16:00 «En 3 horas» · 18:45 «En 15 minutos» · 19:00 «Estamos en vivo»."),
]
