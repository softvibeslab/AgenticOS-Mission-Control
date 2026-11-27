# Contenido orgánico viral en español sobre IA aplicada: research para la matriz de AgenticOS

27-11-2026 · Mercado: México y LATAM (España como secundario) · Método de referencia: Luis Solarte (pilar → tópico → sección repetible → formato/plantilla).
Archivos de esta carpeta: `piezas_virales.json` / `.csv` (165 piezas), `creadores.json` (43 cuentas) y `_raw/` (datos brutos, scripts y salidas de Nimble y yt-dlp).

> Cómo leer las métricas. Son las visibles en público el 27-11-2026. En YouTube vienen de yt-dlp (vistas, likes, comentarios y suscriptores exactos). En Instagram y TikTok vienen del Web Search Agent de Nimble o de las vistas previas de búsqueda. Si un dato no se veía, aparece como `null`; no se inventó ninguno. En YouTube el «gancho» es el título.
> Los códigos `PV###` remiten a la fila de `piezas_virales.csv`. Los tipos de post son los 9 de Luis (L1–L9) más 12 formatos nuevos que aparecieron en la muestra (X1–X12, definidos en el apartado 6).

---

## 0. Resumen ejecutivo (lo que cambia la matriz)

1. **El tagline ya está validado por el mercado.** EDteam publicó «En 2026 ya no necesitas prompts, ahora NECESITAS SKILLS» y lleva 224 K vistas ([PV030](https://www.youtube.com/watch?v=EXmu7KqX2k0)). Benjamín Cordero, con «Agentes IA en 18 minutos (lo que el 95 % no entiende)», suma 610 K ([PV005](https://www.youtube.com/watch?v=7HlfFHLoYK8)). Xavier Mitjana, con «Crea tu primer AGENTE de IA en 15 minutos (sin programar)», llega a 779 K ([PV089](https://www.youtube.com/watch?v=ZnlLfKR-vDQ)). El ángulo «de preguntar a delegar» funciona, pero nadie en México lo tiene como marca.
2. **La palabra clave en comentarios es el motor del orgánico hispano.** Un reel de NotebookLM de Jon Hernández con «Pon like, comenta 'IA' y te enviaremos la Guía Pro» acumula 214 K plays y **16,6 K comentarios** ([PV062](https://www.instagram.com/reel/DVQe9d5jO4F)). Rodrigo de la Portilla, con «Comenta 'GRIS'», tiene 324 K plays y 5,4 K comentarios. Las palabras observadas son IA, CEREBRO, MANYCHAT, Chat, comunidad, PDF, NEGOCIO, POWERS, GRIS y MASTER. Ninguna cuenta mexicana de agentes tiene todavía un lead magnet fijo con nombre propio (el modelo es la «Guía Pro» de Jon Hernández).
3. **Dos competidores de modelo ya llenan Skool con TikTok:** Pablo Martínez («comenta 'comunidad'», más de 16 K miembros, 465 K vistas en una comparativa de 27 min) y Víctor Crespo Vaillo (426 K seguidores en TikTok en 1 año, Skool en la bio). AgenticOS compite en formato contra ellos, no contra Platzi.
4. **YouTube premia el curso largo gratis en español.** Claude Code 2026 de Benjamín Cordero (6 h): 1,55 M. n8n de Adrián Sáenz (8,5 h): 496 K. Claude de Soy Dalto: 840 K. El short corto rinde poco en YouTube; el corto rinde en IG y TikTok.
5. **Huecos claros:** (a) bases de conocimiento y RAG para negocio (los mejores videos del tópico tienen entre 800 y 1.800 vistas, salvo un caso de EDteam); (b) costos reales (API, tokens, planes), que son la duda número 1 en los comentarios; (c) supervisión humana y errores de agentes; (d) México local: Buen Fin, WhatsApp de pymes, sectores. Solo Stephano Brooke trabaja por sector.
6. **Saturado:** «N herramientas de IA gratis que parecen ilegales», «ChatGPT vs Claude vs Gemini», noticias diarias sin ángulo y «la IA te va a quitar el trabajo» con tono de miedo. Ahí solo gana quien llega con humor (#AIwillTakeYourJobBut, 1.200 M de visitas en 96 h) o con un contra-ángulo.

---

## 1. P1 · Entiende y dirige la IA (N1 → N2)

### T1.1 IA sin tecnicismos

**Top piezas**

| PV | Pieza | Métricas | Por qué funcionó |
|---|---|---|---|
| PV001 | [Jimena con jota: «BB, mi nuevo agente personal»](https://www.instagram.com/p/Df2vBS0Sp73) | 6,41 M plays · 12,4 K likes | Contraste «pedirle respuestas» frente a «ponerla a trabajar» + demo (probable publi de Muse) |
| PV002 | [Javier Wiott: «Abecedario de ChatGPT»](https://www.instagram.com/p/DgDLSlekgFT) | 2,47 M plays · 105 K likes · 663 com. | Sketch con reto de participación |
| PV004 | [Lógica Neuronal: «La explicación MÁS SIMPLE»](https://www.youtube.com/watch?v=3EUrvSLnTw8) | 1,05 M vistas con **4,2 K suscriptores** | La promesa de simplicidad la empuja el algoritmo |
| PV005 | [Benjamín Cordero: «Agentes IA en 18 min (lo que el 95 % no entiende)»](https://www.youtube.com/watch?v=7HlfFHLoYK8) | 610 K · 41 K likes | Brecha de conocimiento; comentarios de personas de 67 años que «por fin entienden» |
| PV006 | [Platzi: «Qué es un agente de AI»](https://www.youtube.com/watch?v=4bXNYw_dTeY) | 506 K | Pregunta exacta de búsqueda |

**Ganchos ganadores (citados)**
- «Una cosa es pedirle respuestas a una IA y otra MUY diferente es ponerla a trabajar por ti» (PV001)
- «El chat te contesta. El agente tiene brazos: usa tus herramientas y hace las tareas solo.» ([@david_ai_pro](https://www.tiktok.com/@david_ai_pro/video/7706231654817336598))
- «Un chat te dice cómo hacer algo. Un agente lo hace por ti.» ([Círculo Agéntico](https://www.youtube.com/watch?v=lHybV1RCNtg))
- «…lo que el 95 % no entiende» (PV005) · «La explicación MÁS SIMPLE» (PV004)

**Secciones repetibles en otras cuentas:** «Curso gratis: X para todos» (EDteam), «IA desde cero» (Círculo Agéntico) y «Curso de IA Gratis… Clase N» (canal Inteligencia Artificial).

**Propuesta: 3 secciones originales para AgenticOS**

| Sección | Periodicidad | Formato | Tipo de post (Luis) | Idea |
|---|---|---|---|---|
| **«Chat vs Agente»** | Semanal (lunes) | Carrusel 6 láminas | L1 Yo antes / Yo ahora | Izquierda: lo que haces pidiéndole a ChatGPT. Derecha: lo que hace un agente con la misma tarea (cotizar, agendar, responder) |
| **«La IA en una servilleta»** | Quincenal | Reel 30–45 s | L7 Reels dibujado | Dibujar a mano un concepto (agente, contexto, herramienta, MCP) con una sola metáfora |
| **«Palabra de la semana»** | Semanal | Imagen simple + reel corto | L9 Pantallazo celular | Una palabra (token, alucinación, agente, skill) explicada con una captura real del celular |

### T1.2 Elige tu asistente

**Top piezas:** [Soy Dalto, «Curso de CLAUDE desde CERO»](https://www.youtube.com/watch?v=ZLheIoICg7A) (840 K, PV014) · [Adrián Sáenz, «Cómo utilizar Claude para principiantes»](https://www.youtube.com/watch?v=imAjmQy8p8c) (801 K) · [Pablo Martínez, curso de Claude gratis](https://www.youtube.com/watch?v=ssHbtzGIfXk) (645 K, **11 K comentarios**) · [Pablo Martínez, TikTok de 27 min «Claude vs ChatGPT & Gemini»](https://www.tiktok.com/@pablomartinezgarcia/video/7620186975303159062) (465 K, 15,5 K likes, 10 K guardados) · [Manuel Murcia, «Cómo usar ChatGPT, Gemini y Claude a la vez»](https://www.instagram.com/p/DfzS9UKoH9n) (59 K plays, 1,9 K com.).

**Ganchos:** «Pero si Claude ni siquiera te deja generar imágenes, ¿cómo se está haciendo tan famoso?» (PV018) · «¿Cuál IA deberías usar? …depende de cómo trabajas» ([EDteam](https://www.tiktok.com/@edteam/video/7640948419753790727)) · «ChatGPT vs Gemini vs Claude, ¿cuál es el que está matando?» ([Latencia Zero](https://www.tiktok.com/@latenciazeropodcast/video/7638064484707257608)) · «Si tienes ChatGPT, Claude y Gemini por separado, se te va una gran suma al mes» ([Manuel Murcia](https://www.instagram.com/p/DfzS9UKoH9n)).

**Lectura:** el duelo genérico está saturado. Lo que crece en 2026 es **Claude explicado desde cero** (4 cursos de más de 500 K) y **el costo de pagar varias IA**.

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«Misma tarea, 3 asistentes»** | Quincenal | Carrusel | X3 Comparativa (con L1) | Una tarea real de pyme mexicana (cotización, respuesta a una queja) resuelta en ChatGPT, Claude y Gemini, con veredicto por caso de uso, no un ranking |
| **«¿Cuál pago?»** | Mensual | Imagen simple o carrusel | L5 Si… / Haz esto | «Si haces X → paga Y; si haces Z → con el gratis basta», con precios en MXN |
| **«Primeros 10 minutos con…»** | Mensual | Reel de pantalla 60 s | L9 Pantallazo celular | Configuración inicial de cada asistente en el celular |

### T1.3 Dirige a la IA (de prompts a instrucciones)

**Top piezas:** [Adrián Sáenz, «Estos hacks de ChatGPT te harán tan productivo que parece ilegal»](https://www.youtube.com/watch?v=qCMVHfIYY7k) (770 K, PV026; la misma fórmula se repite con Claude, 445 K) · [EDteam, «Aprende ChatGPT desde cero y cambia tu forma de trabajar»](https://www.youtube.com/watch?v=AjWCPTHMXgk) (699 K) · [«7 Hacks PRO para pasar de Nivel 1 a 99»](https://www.youtube.com/watch?v=RkopBzg5lqA) (513 K) · [EDteam, «En 2026 ya no necesitas prompts, ahora NECESITAS SKILLS»](https://www.youtube.com/watch?v=EXmu7KqX2k0) (224 K, PV030) · [Manuel Murcia, «Vender hasta x10 en estas Navidades»](https://www.instagram.com/p/Df_8RhVI_A9) (147 K plays).

**Ganchos:** «…tan productivo que parece ilegal» · «de Nivel 1 a 99» · «Ya no necesitas prompts, ahora necesitas skills» · «¿Buscando trabajo y todavía enviando el mismo currículum a todas partes?» ([Andreina Espino](https://www.instagram.com/p/Dfi3jPgOLPX), L5) · «Hay un truco de ChatGPT… prompts en formato JSON» (Pablo Martínez).

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«Menos prompt, más instrucción»** | Semanal | Carrusel | L1 Yo antes / Yo ahora | Prompt flojo (izquierda) frente a instrucción con contexto, rol, criterio y verificación (derecha). Sección insignia del tagline |
| **«Si la IA… / Haz esto»** | Semanal | Carrusel | L5 Si… / Haz esto | «Si te inventa datos → pídele fuentes y que marque lo que no sabe»; «si te responde genérico → dale tu ejemplo» |
| **«Revisa antes de enviar»** | Quincenal | Reel 45 s | X5 Demo (con L9) | Mostrar un error real de la IA y cómo lo detectó una persona: «Personas + IA» |

### T1.4 Noticias y mitos de IA

**Top piezas:** tendencia [#AIwillTakeYourJobBut](https://sudonull.com/es/ai-will-take-your-job-trend-in-reels-and-tiktok) (1.200 M en 96 h; piezas de 22–47 M; 94 % de finalización) · [«La gran mentira de la IA», podcast](https://www.youtube.com/watch?v=ieYadopst4s) (1,42 M, 10 K com.) · [DW, «Por qué es peligroso contarle tus problemas a ChatGPT»](https://www.youtube.com/watch?v=4Ax6hGhRvnI) (1,0 M) · [Bilinkis, «Por qué el talento ya no te sirve para conseguir trabajo»](https://www.youtube.com/watch?v=bAAjgX6hBu4) (865 K) · [Marc Vidal, «Las tres mentiras de la IA que nadie te explica»](https://www.youtube.com/watch?v=Yq8k0sqwTMM) (497 K) · [@lapacha.71, humor](https://www.tiktok.com/@lapacha.71/video/7635301275709525255) (27 K, 2 K likes). *Ojo:* el short de [Velocity Media](https://www.youtube.com/watch?v=b0C_mOXisvQ) tiene 7,5 M vistas y solo 467 likes, señal de pauta. No sirve como referencia orgánica.

**Ganchos:** «La IA me quitará el trabajo… ¿CUÁNDO?» (meme) · «Tu trabajo no lo va a quitar un robot. Lo va a quitar alguien que sabe usar IA» (el reframe más repetido del nicho, [ROBOTILOCO](https://www.youtube.com/watch?v=0OHdaN01Kgg)) · «Las tres mentiras de la IA que nadie te explica» · «La IA ya no quiere darte consejos… ahora quiere hacerte el trabajo» ([Andreina Espino](https://www.instagram.com/p/Df163UIOgEC)).

**Secciones repetibles en otras cuentas:** «La IA en Llamas nº N» (Pablo Martínez, semanal numerada), recopilatorio semanal (Lucas Gonzalez), noticia diaria + «Guía Pro» (Jon Hernández, IAenlinea). Las noticias diarias sin ángulo rinden poco: 553 a 2.400 vistas en cuentas de más de 250 K.

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«¿Y a mi negocio qué?»** | Semanal (viernes) | Imagen dividida + carrusel | L3 Noticia de sector | Una sola noticia de la semana traducida a impacto para una pyme mexicana, en 3 líneas |
| **«Mito o sistema»** | Quincenal | Reel 30 s | L6 Reels / Meme | Video-reacción a un mito viral («la IA te va a reemplazar») con el reframe «personas + IA» |
| **«Lo que la IA no hace (todavía)»** | Mensual | Reel | X7 Sketch / humor (estilo #AIwillTakeYourJobBut) | Dueños de negocio muestran la parte caótica de su trabajo que necesita criterio humano |

### Dolores y preguntas de la audiencia: P1 (≥ 10)

1. «Es lo mismo haciendo un GEM en Gemini?» ([YT](https://www.youtube.com/watch?v=ZnlLfKR-vDQ&lc=UgzQF3v40v9QtX0sTIV4AaABAg))
2. «La función de agente, ¿cómo se podría hacer con Gemini?» ([YT](https://www.youtube.com/watch?v=ZnlLfKR-vDQ&lc=UgwdtogtuRsEmxWvt-Z4AaABAg))
3. «Soy novato pero muy curioso… ¿por cuál IA comienzo?» ([YT](https://www.youtube.com/watch?v=7HlfFHLoYK8&lc=UgwH8ETnCZ3Phl5ThfF4AaABAg))
4. «Me encontraba muy reacio… mucha gente cree que con la IA va a necesitar pensar menos» ([YT](https://www.youtube.com/watch?v=7HlfFHLoYK8&lc=UgxCQtVZ4iAewIa5nkd4AaABAg))
5. «Tengo 67 años, soy pensionado… pude entender su explicación sobre agentes» (público N1 maduro) ([YT](https://www.youtube.com/watch?v=7HlfFHLoYK8&lc=UgwEB3OpfqIY4DGrAdV4AaABAg))
6. «Hace tiempo andaba en busca de la IA porque en realidad le tenía miedo» ([YT](https://www.youtube.com/watch?v=eWaTlAr335Y&lc=UgxTXCrLYzUCF2tpQC54AaABAg))
7. «Yo no sé nada de este mundo de IA, ayuda… nació mi hijo y necesito más dinero» ([YT](https://www.youtube.com/watch?v=EKBflkO9e-E&lc=UgycR_Ftw_SyfMjzq2N4AaABAg))
8. «Mammouth, solo son $10 mensual, pero ¿cuánto da cada IA dentro… cuántos tokens?» ([YT](https://www.youtube.com/watch?v=ZnlLfKR-vDQ&lc=Ugyy4UfF0BRCvVAm9Cl4AaABAg))
9. «¿Dónde podría aprender más y tener un certificado?» ([YT](https://www.youtube.com/watch?v=ZnlLfKR-vDQ&lc=UgyRWKYy3XzCRQzS9Lx4AaABAg))
10. «ChatGPT (versión pagada) o Claude (versión pagada)» (título de hilo, [r/chileIT](https://www.reddit.com/r/chileIT/comments/1cz8ead/))
11. «ChatGPT alucina inmediatamente si le pides la…» (título de hilo, [r/ChatGPTSpanish](https://www.reddit.com/r/ChatGPTSpanish/comments/116qqgk/))
12. «¿Qué tan posible ves que tu trabajo lo reemplace…?» (título de hilo, [r/mexico](https://www.reddit.com/r/mexico/comments/1bjjz8b/))
13. «Todos en mi trabajo están con miedo a perder el…» (título de hilo, [r/empleos_AR](https://www.reddit.com/r/empleos_AR/comments/1cxfirw/))
14. «¿Cuál de las IA gratis te dio mejores resultados?» (título de hilo, [r/devsarg](https://www.reddit.com/r/devsarg/comments/1cm4yh0/))
15. «Si tienes ChatGPT, Claude y Gemini por separado, se te va una gran suma al mes» (dolor que usa un creador, [IG](https://www.instagram.com/p/DfzS9UKoH9n))

**Huecos P1:** (1) elegir asistente **con precios en MXN** y por oficio; (2) prompts para el trabajo **de México** (SAT, cotizaciones, WhatsApp con clientes); (3) noticia semanal traducida a pyme, en lugar de noticia diaria genérica; (4) alucinaciones y verificación como hábito.

---

## 2. P2 · Tu conocimiento como sistema (N2 → N3)

### T2.1 Segundo cerebro con IA

**Top piezas:** [UDIA, «Domina NotebookLM en menos de 7 minutos»](https://www.youtube.com/watch?v=Xv5ZrnzA2DA) (991 K con 80 K subs, PV057) · [Jon Hernández, IG: «NotebookLM es un segundo cerebro gratuito…»](https://www.instagram.com/reel/DVQe9d5jO4F) (214 K plays · 10,9 K likes · **16,6 K com.**) y [su TikTok](https://www.tiktok.com/@jonhernandezia/video/7611489569594150166) (151 K, 4,7 K guardados) · [Xavier Mitjana, «Así usan NotebookLM en el MIT»](https://www.youtube.com/watch?v=OefqBTBREgY) (332 K) · [«He creado un segundo cerebro con IA… y es una locura»](https://www.youtube.com/watch?v=cwF8JK92pdw) (265 K) · [Miguel Lemus, carrusel «Tu 'segundo cerebro' es menos inteligente de lo que crees»](https://www.instagram.com/p/DXt_JxclRUh) (1,8 K likes, 1,1 K com., «Comenta CEREBRO») · [MoureDev, Obsidian desde cero](https://www.youtube.com/watch?v=bt0JKhHcvn4) (348 K). *Ojo:* el NotebookLM de Daniel Carreón tiene 5,8 M vistas con 816 likes, probable alcance pagado.

**Ganchos:** «NotebookLM es un segundo cerebro gratuito…» · «NotebookLM acaba de romper la productividad» ([@digiatec](https://www.tiktok.com/@digiatec/video/7575998524538506518)) · «Tu 'segundo cerebro' es menos inteligente de lo que crees» (contra-ángulo) · «…tiene una nueva y OCULTA función que nadie está usando» ([Pablo Martínez](https://www.instagram.com/p/Df7741yN555)) · «Así usan NotebookLM en el MIT».

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«Mi cerebro por dentro»** | Semanal | Reel de pantalla 45 s | L9 Pantallazo celular | Recorrido real por el segundo cerebro de un miembro o de Roger: qué guarda, cómo lo consulta |
| **«De caos a sistema»** | Quincenal | Carrusel | L1 Yo antes / Yo ahora | Carpeta caótica de PDFs y WhatsApps (antes) frente al cuaderno con fuentes y preguntas (ahora) |
| **«Libro → cerebro»** | Mensual | Reel | L4 Reels volteo de libro | Un libro de negocio cargado a NotebookLM: qué preguntas le haces y qué te responde |

### T2.2 Cerebro de negocio / bases de conocimiento (RAG, grafos)

**Top piezas:** el tópico tiene **muy poca oferta**. [EDteam con Clínica Internacional](https://www.youtube.com/watch?v=fcIBacQhHw4) (136 K) es el único caso con tracción. Los tutoriales específicos se quedan en 800–1.800 vistas: [Bases de Conocimiento para empresas](https://www.youtube.com/watch?v=B6n0u8VlZdE) (1,8 K), [base de conocimiento y FAQs con NotebookLM](https://www.youtube.com/watch?v=fhPS3805aUw) (1,7 K), [onboarding con Gemini Notebook](https://www.youtube.com/watch?v=lLgGsuaqaGo) (795). En Instagram, JavadexAI trabaja infografías de RAG con un engagement de 9,2 % según [Upliora](https://www.upliora.es/comparativas/mejores-cuentas-instagram-ia-espana-2026). Stephano Brooke trabaja guías por sector en México ([biblioteca](https://stephanobrooke.ai/biblioteca/mejores-creadores-ia-espanol/)).

**Lectura:** nadie lo cuenta como **beneficio de dueño** («tu empleado nuevo aprende en 1 día»). Se cuenta como técnica (RAG). Es el hueco más claro del research.

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«Pregúntale a tu negocio»** | Semanal | Reel 45 s | X5 Demo que se prueba a sí misma | Le preguntamos a la base de una pyme («¿cuál es la política de devoluciones?») y responde citando el documento |
| **«El empleado que no olvida»** | Quincenal | Carrusel | L1 Yo antes / Yo ahora | Onboarding con manual en PDF frente a onboarding con base de conocimiento consultable |
| **«Mapa del negocio»** | Mensual | Reel dibujado | L7 Reels dibujado | Dibujar el grafo de una pyme (clientes, productos, procesos) y mostrar cómo el agente lo navega |

### T2.3 Contexto y memoria (proyectos, GPTs, instrucciones)

**Top piezas:** [Manuel Murcia, «Prueba tu idea de negocio con 100 clientes ficticios»](https://www.instagram.com/p/Df4SFHJofOZ) (54 K plays) · [«Cómo crear un cerebro para Claude Code y ChatGPT FÁCIL»](https://www.youtube.com/watch?v=1T5b47WEcQs) (11 K con 2,3 K subs) · [Aprender Sobre IA, «Claude desde cero: proyectos»](https://www.tiktok.com/@aprendersobreai/video/7661023405084560661) (653 likes, 228 com.) · [Diego Moragues, «Proyectos en Claude para memoria permanente»](https://www.tiktok.com/@diego.moragues/video/7629429919868620052) · [«Cómo crear PROYECTOS en ChatGPT, Claude y Grok»](https://www.youtube.com/watch?v=qagitqvpSvw) (3 K). Los tutoriales oficiales de proyectos (Anthropic, 1,5 M) están en inglés y doblados.

**Ganchos:** «¿Cansado de repetirle lo mismo a la IA una y otra vez? 🤯» (PV074) · «Memoria permanente para tus chats» · «Prueba tu idea… antes de gastar un euro».

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«Deja de repetirte»** | Semanal | Carrusel | L5 Si… / Haz esto | «Si cada chat empiezas explicando tu negocio → crea un proyecto con estas 5 instrucciones» |
| **«Instrucciones que heredas»** | Quincenal | Imagen simple (plantilla) | L9 Pantallazo celular | Captura de unas instrucciones de proyecto reales, listas para copiar (con un CTA de palabra clave) |
| **«Un proyecto por rol»** | Mensual | Reel serie numerada | X8 Serie numerada | «Proyecto #1: tu asistente de ventas», «#2: tu contador»… |

### T2.4 Bóveda: plantillas y recursos

**Top piezas:** [Pablo Martínez, «Google tiene un profesor de IA GRATIS y casi nadie lo usa»](https://www.youtube.com/watch?v=CzJ3NIi4OT4) (536 K) · [Adrián Sáenz, «Hacks de Claude… parece ilegal»](https://www.youtube.com/watch?v=KXKzgeHOr7A) (445 K) · [@webs.con.ia, «5 sitios web que parecen ilegales»](https://www.tiktok.com/@webs.con.ia/video/7634821657533648150) (250 K likes) · [Mey Cuan, «2 cursos gratis… les da flojera estudiar»](https://www.tiktok.com/@meycuanc/video/7707756371831196936) (47,8 K vistas · 8,6 K likes) · [Pablo Prompt, «Comenta 'POWERS'…»](https://www.instagram.com/p/DfU_7c9RK21) (82 K). En contraste, [IAenlinea, «5 herramientas y un bonus»](https://www.instagram.com/p/DfjiwsiFWjP) solo llegó a 2,9 K: el listicle genérico está **saturado** en cuentas medianas.

**Ganchos:** «…que parecen ilegales» · «…casi nadie lo usa» · «Bb te dejo estos 2 cursos gratis si… te da flojera estudiar» · «Guarda el vídeo para tenerlas a mano».

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«Plantilla del viernes»** | Semanal | Carrusel + palabra clave (p. ej. «PLANTILLA») | L9 Pantallazo celular | Una plantilla de instrucción o de agente lista para copiar; el CTA lleva a la Bóveda de Skool |
| **«Sí / No vale la pena»** | Quincenal | Imagen dividida | L1 Yo antes / Yo ahora | Herramienta de moda: lo que promete frente a lo que realmente resuelve |
| **«Kit por oficio»** | Mensual | Carrusel | L5 Si… / Haz esto | «Si eres dentista / contador / inmobiliaria → estas 3 instrucciones + 1 agente» |

### Dolores y preguntas: P2 (≥ 10)

1. «¿Y si la respuesta a mi pregunta no está en las fuentes que le di? ¿Qué probabilidad hay de alucinaciones?» ([YT](https://www.youtube.com/watch?v=-ghMdTIXhZQ&lc=UgxuCQLkFCP-j7wBsl14AaABAg))
2. «¿Cómo haces con los datos personales/privados de tus usuarios? ¿No queda de otra que pasarle todo a la IA?» ([YT](https://www.youtube.com/watch?v=ZnlLfKR-vDQ&lc=Ugz6dc3jm_G9PXMHDfB4AaABAg))
3. «No puedo ver la opción de "Carpeta" en mi Claude… Cowork solo me permite crear un Project» ([YT](https://www.youtube.com/watch?v=ZnlLfKR-vDQ&lc=Ugwb6q75m8i6mgsF_0Z4AaABAg))
4. «No puedo descargar el AGENT.md. ¿Cómo lo hago?» ([YT](https://www.youtube.com/watch?v=ZnlLfKR-vDQ&lc=UgzF1k22oTGMiDku1v14AaABAg))
5. «¿Se puede auditar mi Instagram… para darle contexto a Claude de todo lo que ya fui subiendo?» ([YT](https://www.youtube.com/watch?v=IzfNdc7d3YQ&lc=UgyrnsYKSzB5vrfVhVx4AaABAg))
6. «¿Las cosas que le cargas son en texto? ¿O le puedes cargar audio o video?» ([YT](https://www.youtube.com/watch?v=IzfNdc7d3YQ&lc=Ugz3hNMJvepp38x_w9F4AaABAg))
7. «No sé cómo hacer que pueda leer archivos Excel o PDF… para mi trabajo» ([YT](https://www.youtube.com/watch?v=IzfNdc7d3YQ&lc=UgyLQZB6rF0TF0fIRYt4AaABAg))
8. «Si quieres desinstalar Claude… ¿queda algo de la IA instalado que no sea detectable?» ([YT](https://www.youtube.com/watch?v=IzfNdc7d3YQ&lc=Ugxjc0XwSGHgQEwr35J4AaABAg))
9. «¿Será que no guardan los prompts?» (privacidad en agregadores) ([YT](https://www.youtube.com/watch?v=ZnlLfKR-vDQ&lc=Ugx2pIq0ukug1EtEMYd4AaABAg))
10. «Acumulas notas, PDFs y artículos en NotebookLM, pero el modelo por defecto a menudo se queda corto» ([IG](https://www.instagram.com/p/DXt_JxclRUh))
11. «¿Cansado de repetirle lo mismo a la IA una y otra vez?» ([YT](https://www.youtube.com/watch?v=qagitqvpSvw))
12. «NotebookLM vs Obsidian» (título de hilo, [r/ObsidianMD](https://www.reddit.com/r/ObsidianMD/comments/1cftzty/))
13. «Privacidad de la empresa» (título de hilo, [r/lacamiseta](https://www.reddit.com/r/lacamiseta/comments/1cxcn6l/))
14. «¿Han logrado implementar la IA en sus trabajos?» (título de hilo, [r/chileIT](https://www.reddit.com/r/chileIT/comments/1831mse/))
15. Demanda de seguridad: «Por qué es peligroso contarle tus problemas a ChatGPT», 1 M de vistas y 2,6 K comentarios ([YT](https://www.youtube.com/watch?v=4Ax6hGhRvnI))

**Huecos P2:** (1) base de conocimiento **contada como beneficio de dueño**; (2) privacidad práctica (qué subir y qué no, con datos de clientes, LFPDPPP en México); (3) proyectos e instrucciones en español con plantillas copiables; (4) grafos explicados visualmente (nadie lo hace en español).

---

## 3. P3 · Agentes que trabajan contigo (N3)

### T3.1 Diseña tu ayudante

**Top piezas:** [Xavier Mitjana, «Crea tu primer AGENTE de IA en 15 minutos (sin programar)»](https://www.youtube.com/watch?v=ZnlLfKR-vDQ) (779 K) · [Gomila, «Deja de crear agentes de IA, haz ESTO en su lugar»](https://www.youtube.com/watch?v=2MYLJavzWps) (480 K, 1,6 K com.) · [SALVAJE, «Cómo CREAR un AGENTE IA que TRABAJE POR TI»](https://www.youtube.com/watch?v=xGYFNcjy1lc) (286 K, 1,9 K com.) · [Metics Media, n8n para principiantes](https://www.youtube.com/watch?v=AJfd-eVf5eU) (270 K) · [Pablo Martínez, «Antigravity: crea apps y agentes SIN saber programar»](https://www.tiktok.com/@pablomartinezgarcia/video/7711075139911306518) (9,3 K).

**Ganchos:** «…en 15 minutos (sin programar)» · «Deja de crear agentes de IA, haz ESTO» (contra-ángulo) · «…que TRABAJE POR TI» · «8:00 de la noche. Abro la nevera…» (historia cotidiana, [Flujo Real IA](https://www.youtube.com/watch?v=mqCiSuueV5A)) · «Tu primer agente en menos de 30 minutos y SIN saber programar (Sí, es posible)» ([Rubén Andrés](https://www.tiktok.com/@_rubenandres/video/7668518048260918529)).

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«La ficha del ayudante»** | Semanal | Carrusel (plantilla fija: tarea · instrucciones · herramientas · límites · quién revisa) | L9 Pantallazo celular | Un ayudante por semana para un oficio distinto |
| **«¿Flujo o agente?»** | Quincenal | Carrusel | L5 Si… / Haz esto | «Si la tarea siempre sigue los mismos pasos → flujo; si necesita decidir → agente» (duda real en [Revello](https://www.youtube.com/watch?v=Q3JznLZB2tM)) |
| **«Delegué esto»** | Semanal | Reel 45 s | L1 Yo antes / Yo ahora | Antes: 2 h de tarea manual. Ahora: el ayudante la hace y la persona aprueba |

### T3.2 Ayudantes con herramientas y skills (Hermes, Claude Code, Cowork)

**Top piezas:** [Benjamín Cordero, «CLAUDE CODE 2026: Curso completo en español»](https://www.youtube.com/watch?v=h49d1-d_fYk) (1,55 M · 109 K likes) · [MoureDev, Claude Code en 3 h](https://www.youtube.com/watch?v=TCq7eZ9Lhc8) (447 K) · [Migue Baena, «Claude Code explicado para gente normal»](https://www.youtube.com/watch?v=NAV4Uqepqz0) (259 K) · [Adrián Sáenz, «Claude Cowork: crea gratis un trabajador IA que hace todo»](https://www.youtube.com/watch?v=qH7EUv1v4ng) (183 K) · [Manuel Murcia, «Conectar ChatGPT con CapCut»](https://www.instagram.com/p/Dft2ovBNV6s) (38 K plays, 2 K com.) · [Pablo Martínez, «webs con acabado profesional»](https://www.instagram.com/p/Df4tiBKsCwn) (40 K, 1,1 K com.).

**Ganchos:** «…explicado para gente normal» · «Crea gratis un trabajador IA que hace todo lo que le pides» · «¿Le estás llenando la memoria a tu agente? Skills, MCP y plugins…» ([Andrés Atapuma](https://www.instagram.com/reel/DeikBhAPZUo/)) · «¿Instalas plugins y MCPs sin saber cuáles necesitas?» ([Migue Baena](https://www.tiktok.com/@migue.baena/video/7663852747204168982)) · «Claude Code puede quitar anuncios de tu Smart TV» (uso cotidiano, IAenlinea).

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«Skill de la semana»** | Semanal | Reel de pantalla 60 s + palabra clave «SKILL» | X1 Tutorial pantalla grabada (con L9) | Una skill concreta (cotizar, resumir reuniones), qué hace y cómo instalarla |
| **«Hermes trabaja»** | Semanal | Reel timelapse | X5 Demo que se prueba a sí misma | Grabar al ayudante ejecutando una tarea completa con la aprobación humana visible |
| **«Herramienta, skill o MCP»** | Mensual | Carrusel | L5 Si… / Haz esto | Guía de decisión en lenguaje de dueño |

### T3.3 MCP y automatizaciones (n8n, Make, Zapier)

**Top piezas:** [midudev, «¡Aprende MCP! Para principiantes»](https://www.youtube.com/watch?v=wnHczxwukYY) (630 K; público desarrollador) · [curso de n8n «crear y VENDER automatizaciones IA»](https://www.youtube.com/watch?v=7Z-vRvIUqNs) (496 K, canal en colaboración de Adrián Sáenz y Juan Pe Navarro) · [Soy Dalto, n8n desde cero](https://www.youtube.com/watch?v=4eRPQmzO_Nw) (339 K) · [Juan Carlos Salgado (MX), n8n + MCP + Telegram](https://www.tiktok.com/@juancarlossalgado__/video/7465921396561022213) (5,5 K) · [Pablo Martínez, demo de MCP](https://www.instagram.com/p/DgAZ0rXBpc0) (7,4 K) · [Pablo Asensi, «Día 48 creando automatizaciones»](https://www.instagram.com/reel/DSDsybsDIG6/) (265 likes).

**Ganchos:** «…y VENDER automatizaciones» (ingreso) · «sin saber NADA de código» · «Día N creando automatizaciones únicas» (diario numerado) · «6 herramientas MCP para poner tu Claude al máximo» ([José Márquez](https://www.tiktok.com/@jose.marquezm/video/7632669553213984022)).

**Lectura:** MCP para no programadores casi no existe en español. El único contenido con tracción es para desarrolladores.

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«Enchufa tu agente»** | Semanal | Reel dibujado o animado | L7 Reels dibujado | MCP = «el enchufe» que conecta al agente con Gmail, Sheets o el CRM; uno por semana |
| **«Diario de automatización #N»** | Diaria o 3 por semana durante un sprint | Reel 30 s | X8 Serie numerada | Al estilo de Pablo Asensi: un flujo real por día durante el bootcamp «Tu primer agente» |
| **«n8n, Make o Zapier»** | Mensual | Carrusel | X3 Comparativa (con L5) | Por caso de uso y costo en MXN, no por ranking |

### T3.4 Agentes en WhatsApp/Telegram con supervisión humana

**Top piezas:** [Virola, «Construir chatbot en WhatsApp (método fácil)»](https://www.youtube.com/watch?v=M5ZSjBnACtM) (**575 K con 21 K subs**) · [Andy Cruz, «Construí un agente IA de WhatsApp usando Claude»](https://www.youtube.com/watch?v=WngUdiw4CoU) (73 K con 15 K subs) · [AIPaths, chatbot de WhatsApp GRATIS con n8n](https://www.youtube.com/watch?v=tG8GR7S80f8) (69 K) · [Alfonso Pinto, «Comenta 'Chat'…»](https://www.instagram.com/reel/DcXDO9eOgCf/) (34 K plays) · [Pablo Martínez, «DESACTIVA esto de tu WhatsApp para que Muse IA no te espíe»](https://www.instagram.com/p/DgLa-EbNGWq) (8,9 K) · [Creando Imperios IA, «Comenta WHATSAPP»](https://www.tiktok.com/@creandoimperiosia/video/7712296941375343885).

**Ganchos:** «¿Tu negocio pierde leads porque nadie responde consultas a las 3 AM?» ([YT](https://www.youtube.com/watch?v=jKgYu7azNck)) · «La mayoría de negocios NO necesita más empleados… necesita automatización con IA» ([Kevin de la Zota](https://www.tiktok.com/@kevindelazota.ia/video/7650933068726832391)) · «Funciona 24/7, incluso mientras duermes» · «¿Qué mensaje contestas más veces al día? Comenta WHATSAPP» (pregunta-dolor + palabra clave).

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«El mensaje que más contestas»** | Semanal | Reel con pantallazo de WhatsApp | L9 Pantallazo celular | Un negocio comparte su pregunta más repetida; mostramos la respuesta del agente y cuándo pasa a un humano |
| **«Humano en el bucle»** | Quincenal | Carrusel | L1 Yo antes / Yo ahora | Bot que responde todo (y se equivoca) frente a un agente que escala a la persona: cómo se configura |
| **«WhatsApp a las 3 AM»** | Mensual | Reel narrativo | X9 Caso real | Historia de un negocio local (mismo formato de la nevera de Flujo Real IA) |

### Dolores y preguntas: P3 (≥ 10)

1. «Tengo un problema: cuando quiero recibir una respuesta del AI agent no puedo… ¿debo pagar por la credencial?» ([YT](https://www.youtube.com/watch?v=AJfd-eVf5eU&lc=Ugyd1AG8LkvthaG_IJN4AaABAg))
2. «Todo está bien pero lo malo es pagar por usar la API» ([YT](https://www.youtube.com/watch?v=AJfd-eVf5eU&lc=UgxoqwoM-PTzHcZxTGh4AaABAg))
3. «¿Todo es de pago? ¿Hasta obtener las APIs?» ([YT](https://www.youtube.com/watch?v=AJfd-eVf5eU&lc=UgwyQh90jfqAAP6plLx4AaABAg))
4. «Con 5 € ¿para cuántas consultas da?» ([YT](https://www.youtube.com/watch?v=AJfd-eVf5eU&lc=UgwB0NLfl_bA_l06tSp4AaABAg))
5. «¿Cuántos tokens cuesta eso? Quiero revisar una lista de precios de 6.000 ítems en Sheets» ([YT](https://www.youtube.com/watch?v=AJfd-eVf5eU&lc=UgyXMxGBVXcDIKsZ2Z14AaABAg))
6. «¿Qué tengo que hacer si no me responde OpenAI?» ([YT](https://www.youtube.com/watch?v=AJfd-eVf5eU&lc=Ugz1o_TM2nBI07u7tqF4AaABAg))
7. «Me aparece "Falta el parámetro de consulta q"… no sé cómo ni dónde está» ([YT](https://www.youtube.com/watch?v=AJfd-eVf5eU&lc=UgxbUzAq_eu-cK8FYot4AaABAg))
8. «$0,002 por mensaje… si son 1.000 al mes estamos hablando de un gasto de $30 a $60» ([YT](https://www.youtube.com/watch?v=IjyXIYtxesA&lc=UgzHBIPjVnl4tzfB4DN4AaABAg))
9. «¿Es verdad que el número que se vincula debe ser un número nuevo, que no haya tenido WhatsApp?» ([YT](https://www.youtube.com/watch?v=IjyXIYtxesA&lc=Ugy68j9SAXZZUpPR9l94AaABAg))
10. «¿Cuál será mejor opción? ManyChat o Kommo, Chatfuel?» ([YT](https://www.youtube.com/watch?v=IjyXIYtxesA&lc=UgwM1l4pDfMnXq9fvix4AaABAg))
11. «¿Cuánta RAM y qué chip necesito para empezar a diseñar mis agentes?» ([YT](https://www.youtube.com/watch?v=ZnlLfKR-vDQ&lc=UgwzjskEEnx5IV6TIbd4AaABAg))
12. «¿Eso se puede hacer desde el plan gratuito?» ([YT](https://www.youtube.com/watch?v=ZnlLfKR-vDQ&lc=UgwcK78_eQDyi9TWK2R4AaABAg))
13. «¿Claude Code o Claude Cowork? ¿Ventajas? ¿Desventajas?» ([YT](https://www.youtube.com/watch?v=IzfNdc7d3YQ&lc=Ugx7yOhDVWB5meI7AuN4AaABAg))
14. «Si hacen todo al pie de la letra, cuando se rompa…» (mantenimiento) ([YT](https://www.youtube.com/watch?v=7Z-vRvIUqNs&lc=UgyTe9tijX8p0n9GDlF4AaABAg))
15. «Imposible usar la API de WhatsApp Business» (título de hilo, [r/devsarg](https://www.reddit.com/r/devsarg/comments/141swhb/))
16. «Un agente puede copiar mal un precio, confundir una fecha… y lo hace con total seguridad» ([Círculo Agéntico](https://www.youtube.com/watch?v=lHybV1RCNtg))
17. «En tareas sensibles (enviar, cobrar, devolver), que una persona apruebe antes» ([Revello](https://www.youtube.com/watch?v=Q3JznLZB2tM))

**Huecos P3:** (1) **calculadora de costos** (API, tokens, WhatsApp) en MXN: es la duda más frecuente; (2) supervisión humana como diseño, no como advertencia; (3) MCP para no programadores; (4) qué hacer cuando el agente falla (depuración básica); (5) agentes en Telegram (casi nada en español con tracción).

---

## 4. P4 · IA que hace crecer tu negocio (N3 → N4)

### T4.1 Publicidad con IA (Meta y Google Ads)

**Top piezas:** [Felipe Vergara, «NUEVO 🚨 ChatGPT crea ANUNCIOS INCREÍBLES»](https://www.youtube.com/watch?v=YnvIYqSvpIA) (165 K) · [Rodrigo de la Portilla, «Comenta 'MASTER'… link del Buen Fin…»](https://www.instagram.com/p/Dfil9KWx06J) (41 K plays) · [Camilo Barbosa, anuncios con ChatGPT](https://www.youtube.com/watch?v=06yVDzD-z_w) (34 K) · [Alan Valdez (MX), «Claude para Google Ads: 5 estrategias que parecen trampa»](https://www.youtube.com/watch?v=saStJ2YJH0o) (14 K) y [«ChatGPT Ads ya está aquí»](https://www.youtube.com/watch?v=BF03i91V6WI) (12 K) · [Aprendamos Marketing, el prompt para Meta Ads](https://www.youtube.com/watch?v=rSzLVaosdP0) (11,7 K).

**Lectura:** el contenido de anuncios con IA en español rinde **una o dos órdenes de magnitud menos** que el resto (10–40 K). Hay demanda en comentarios («¿n8n me ayuda a programar publicidad en Instagram para vender un artículo físico?», [YT](https://www.youtube.com/watch?v=AJfd-eVf5eU&lc=Ugw1WPDtUFaHG5AR-CR4AaABAg)), pero no hay un formato ganador. Es un espacio abierto para casos con resultados.

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«Anuncio desarmado»** | Semanal | Carrusel | L3 Noticia de sector (versión anuncio) | Un anuncio ganador de la Biblioteca de Meta desarmado con IA: gancho, ángulo y por qué sigue activo |
| **«10 ángulos en 10 minutos»** | Quincenal | Reel de pantalla | X1 Tutorial pantalla grabada | La IA genera 10 ángulos crudos y la persona elige 3 (los datos de Motion dicen que gana el 5–8 % de los anuncios) |
| **«Temporada MX»** | Por calendario (Buen Fin, Hot Sale, Día de las Madres, Navidad) | Reel | L5 Si… / Haz esto | «Si vendes en Buen Fin → esta campaña con IA» |

### T4.2 Contenido con tu avatar IA

**Top piezas:** [Pablo Prompt, «Saiyonara, USA»](https://www.instagram.com/p/DgC8-czxJXw) (5,2 M plays · 461 K likes) · [Rodrigo de la Portilla, «Capítulo II: Los Ochochentos»](https://www.instagram.com/p/Dfn1hdFRT30) (2,8 M) · [Adrián Sáenz, «Esta IA crea contenido diario para redes (100 % automático)»](https://www.youtube.com/watch?v=MGvUGEk1O9Y) (637 K) · [Rodrigo de la Portilla, «Comenta 'GRIS'… tu propio influencer IA gratis»](https://www.instagram.com/p/DeNrCxxRW8A) (324 K, 5,4 K com.) · [Jaspeante, «…este que ves no soy yo… es mi clon digital»](https://www.tiktok.com/@jaspeante/video/7483252688650652950) (133 K, 3,7 K guardados) · [Jhonier Gómez, clon digital gratis](https://www.youtube.com/watch?v=WRapW7-Hcyo) (145 K).

**Ganchos:** «Este que ves no soy yo… es mi clon digital» (el video es la prueba) · «La imagen de arriba no es real» ([Lady Science](https://www.tiktok.com/@ladyscience/video/7308374393934056736)) · «Capítulo N» (serie) · «…100 % automático».

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«¿Real o avatar?»** | Quincenal | Reel | X5 Demo que se prueba a sí misma | Se revela al final si quien habló era la persona o su avatar, y se explica el sistema |
| **«Una grabación, 10 piezas»** | Mensual | Carrusel o reel | L1 Yo antes / Yo ahora | Antes: grabar 10 videos. Ahora: 1 sesión + avatar + revisión humana |
| **«El avatar se equivoca»** | Mensual | Reel blooper | L6 Reels / Meme | Errores del avatar y por qué la revisión humana importa (diferencial «Personas + IA») |

### T4.3 Embudos y ventas con agentes

**Top piezas:** [Camilo Barbosa, «Automatiza WhatsApp con IA y crea tu agente de ventas (sin responder tú mismo)»](https://www.youtube.com/watch?v=IjyXIYtxesA) (262 K, comentarios llenos de dudas de precio) · [Romuald Fons, «No tienes un problema de ventas. No sabes transmitir el mensaje adecuado»](https://www.instagram.com/p/Df2XUd6hvlY) (51 K, «Comenta 'PDF'») · [Don Pablo IA, «Comenta MANYCHAT…»](https://www.tiktok.com/@donpabloia/video/7694727635498372354) · [Stephano Brooke, «así hice que mis prospectos agenden solos»](https://stephanobrooke.ai/biblioteca/automatizar-prospectos-whatsapp-crm/) (guía).

**Lectura:** el tópico tiene poco contenido viral en español. La conversación real está en los comentarios de los tutoriales de WhatsApp (precios, varios negocios, CRM existente). Hay espacio para **casos con números**.

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«El lead que se enfrió»** | Semanal | Reel con pantallazo | L9 Pantallazo celular | Una conversación real de WhatsApp sin seguimiento frente al seguimiento automático del agente |
| **«Embudo desarmado»** | Quincenal | Carrusel | L2 Meme / Reels (carrusel) | Meme del dueño que no contesta + desglose del embudo con agente |
| **«Comenta AGENTE»** | Semanal (CTA fijo) | Reel con palabra clave | X5 Demo | Lead magnet fijo con nombre propio («Guía del primer agente») conectado al embudo de agenticos.club |

### T4.4 Departamento de IA / implementación en pymes

**Top piezas:** [Adrián Sáenz, «Cómo empezar una agencia de IA (paso a paso)»](https://www.youtube.com/watch?v=eWaTlAr335Y) (435 K) · [Andrés Garza, «Los 5 mejores negocios con IA (probados)»](https://www.youtube.com/watch?v=EKBflkO9e-E) (345 K) · [UDIA, agencia de automatización](https://www.youtube.com/watch?v=-nLF4MqJVbY) (260 K) · [Caro Dubi, «Un viewer me dio su negocio y lo optimicé con IA en 16 minutos»](https://www.youtube.com/watch?v=IzfNdc7d3YQ) (188 K con 44 K subs) · [Romuald Fons, «Si tu negocio no tiene competencia, MALA SEÑAL»](https://www.instagram.com/p/DfrgG3aDffV) (15,6 K). En LinkedIn, el tono B2B dominante es el de las agencias: [«Tu empresa pagó por un agente de IA. Lleva 4 meses sin funcionar bien»](https://linkedin.com/company/chia-solutions) y [«Antes de invertir en IA: cuatro preguntas»](https://linkedin.com/pulse/antes-de-invertir-en-ia-cuatro-preguntas-que-todo-due%c3%b1o-0ix8e).

**Lectura:** en YouTube domina el ángulo **«monta tu agencia de IA»** (vender a otros). El ángulo **«tu propio departamento de IA, hecho con nosotros»** (DFY) casi no tiene contenido viral. El formato que mejor se trasladaría es el de Caro Dubi: optimizar en vivo el negocio de un seguidor.

| Sección | Periodicidad | Formato | Tipo Luis | Idea |
|---|---|---|---|---|
| **«Le armamos el departamento a…»** | Quincenal | Reel de 60–90 s + video largo | X9 Caso real | Un negocio de la audiencia: diagnóstico, 3 agentes y resultado (formato Caro Dubi, con pyme mexicana) |
| **«Antes de pagarle a una agencia»** | Mensual | Carrusel | L5 Si… / Haz esto | «Si te cotizan X sin decirte qué problema resuelve → pregunta esto»: responde al miedo al humo |
| **«Organigrama con IA»** | Mensual | Reel dibujado | L7 Reels dibujado | Dibujar el organigrama de una pyme con los puestos humanos y los agentes que los apoyan |

### Dolores y preguntas: P4 (≥ 10)

1. «¿El cliente para el que trabajemos nos debe pagar el bot, y además pagar mensualmente a wasapi y ChatGPT?» ([YT](https://www.youtube.com/watch?v=eWaTlAr335Y&lc=UgyDR1abrPabc-pY45d4AaABAg))
2. «¿De qué forma, como agencia, nos encargaríamos de la creación de contenido (redes o anuncios en Meta)?» ([YT](https://www.youtube.com/watch?v=eWaTlAr335Y&lc=UgxI_0XfnB0yeb0Xyf94AaABAg))
3. «¿Cuántas herramientas además de Claude pagan? ¿Zapier? ¿Notion? ¿n8n? …me causa terror ver que hay que pagar todo» ([YT](https://www.youtube.com/watch?v=IzfNdc7d3YQ&lc=Ugz2k3FDpZGOXz76XTV4AaABAg))
4. «¿Podrías sugerir aplicaciones de n8n para negocios chicos? Como un starter pack» ([YT](https://www.youtube.com/watch?v=IzfNdc7d3YQ&lc=UgyLVRIRvZaO7JtvDzF4AaABAg))
5. «Soy una inmobiliaria en República Dominicana, ¿cómo me funciona?» ([YT](https://www.youtube.com/watch?v=IjyXIYtxesA&lc=UgwJvNkfOT63Or_W_MZ4AaABAg))
6. «¿Cómo hago si tengo varios negocios por manejar? ¿Se puede en la misma plataforma?» ([YT](https://www.youtube.com/watch?v=IjyXIYtxesA&lc=UgxeCEQPEkl8C5UHZvF4AaABAg))
7. «No me queda claro el precio… sale un precio muy diferente, ¿cómo entiendo eso?» ([YT](https://www.youtube.com/watch?v=IjyXIYtxesA&lc=UgwaZv-J7CIdsdc3twx4AaABAg))
8. «¿Puedo hacerlo para terceros y monetizar este tipo de servicio?» ([YT](https://www.youtube.com/watch?v=IjyXIYtxesA&lc=UgwcMVoYuXKCI06nH5p4AaABAg))
9. «¿n8n me puede ayudar con IA a programar publicidad efectiva en Instagram para un artículo físico que vendo en mi ciudad?» ([YT](https://www.youtube.com/watch?v=AJfd-eVf5eU&lc=Ugw1WPDtUFaHG5AR-CR4AaABAg))
10. «¿Haces trabajos para crear un sistema automatizado para otras personas? Me gustaría saber las tarifas» (demanda DFY) ([YT](https://www.youtube.com/watch?v=AJfd-eVf5eU&lc=Ugx2m25u3dDCkp01OE14AaABAg))
11. «La pena es que hay que pagarlo. ¿Podrías subir un video con versión totalmente gratis?» ([YT](https://www.youtube.com/watch?v=IzfNdc7d3YQ&lc=Ugy-rd2c74crJZei1CF4AaABAg))
12. «Tu empresa pagó por un agente de IA. Lleva 4 meses sin funcionar bien. Y nadie sabe de quién es el problema» ([LinkedIn](https://linkedin.com/company/chia-solutions))
13. «Más de quince millones de pesos por un proyecto de "transformación con IA"… "Pues… modernizarme, supongo"» ([LinkedIn](https://linkedin.com/pulse/antes-de-invertir-en-ia-cuatro-preguntas-que-todo-due%c3%b1o-0ix8e))
14. «Muchas pymes usan ChatGPT y poco más» ([LinkedIn](https://linkedin.com/company/yrmo-studio))
15. «¿Es estafa "Diego AI estrategia"?» (título de hilo, [r/espanol](https://www.reddit.com/r/espanol/comments/1do60nb/))
16. «Chatbots CRM para ventas, ¿qué recomiendan?» (título de hilo, [r/AskRedditespanol](https://www.reddit.com/r/AskRedditespanol/comments/1b3ce3t/))
17. «Ventas de IA completa, ¿cuán ético es?» (título de hilo, [r/aprende_emprendedor](https://www.reddit.com/r/aprende_emprendedor/comments/193r8ph/))

**Huecos P4:** (1) DFY contado desde el dueño, no desde el que quiere montar una agencia; (2) costo total de propiedad (herramientas + mantenimiento): el «80 % de agentes rotos» se repite en LinkedIn y nadie lo cuenta en video; (3) casos mexicanos con números; (4) anuncios con IA con resultados (formato abierto); (5) confianza y antihumo.

---

## 5. Patrones transversales

### 5.1 Ganchos que más se repiten (con ejemplo)
1. **Brecha de conocimiento:** «lo que el 95 % no entiende» ([PV005](https://www.youtube.com/watch?v=7HlfFHLoYK8)) · «Todos hablan de agentes y casi nadie sabe qué son» ([@david_ai_pro](https://www.tiktok.com/@david_ai_pro/video/7706231654817336598))
2. **«Parece ilegal / parece trampa»:** [Adrián Sáenz](https://www.youtube.com/watch?v=qCMVHfIYY7k) · [@webs.con.ia](https://www.tiktok.com/@webs.con.ia/video/7634821657533648150) · [Alan Valdez](https://www.youtube.com/watch?v=saStJ2YJH0o)
3. **Tiempo acotado + sin código:** «en 15 minutos (sin programar)» ([Mitjana](https://www.youtube.com/watch?v=ZnlLfKR-vDQ)) · «de cero a experto en 60 minutos» ([CenteIA](https://www.youtube.com/watch?v=9kYNOalS8DI))
4. **«Casi nadie lo usa / función OCULTA»:** [Pablo Martínez](https://www.youtube.com/watch?v=CzJ3NIi4OT4) · [Pablo Martínez IG](https://www.instagram.com/p/Df7741yN555)
5. **Contra-ángulo:** «Deja de crear agentes de IA, haz ESTO» ([Gomila](https://www.youtube.com/watch?v=2MYLJavzWps)) · «Tu segundo cerebro es menos inteligente de lo que crees» ([Lemus](https://www.instagram.com/p/DXt_JxclRUh)) · «Ya no necesitas prompts, necesitas skills» ([EDteam](https://www.youtube.com/watch?v=EXmu7KqX2k0))
6. **Contraste chat frente a agente:** «Una cosa es pedirle respuestas… otra ponerla a trabajar por ti» ([Jimena](https://www.instagram.com/p/Df2vBS0Sp73))
7. **Demo que se prueba a sí misma:** «este que ves no soy yo» ([Jaspeante](https://www.tiktok.com/@jaspeante/video/7483252688650652950))
8. **Pregunta-dolor del dueño:** «¿Tu negocio pierde leads porque nadie responde a las 3 AM?» ([YT](https://www.youtube.com/watch?v=jKgYu7azNck)) · «¿Qué mensaje contestas más veces al día?» ([TikTok](https://www.tiktok.com/@creandoimperiosia/video/7712296941375343885))
9. **Primera persona + resultado:** «He creado un segundo cerebro con IA… y es una locura» ([YT](https://www.youtube.com/watch?v=cwF8JK92pdw)) · «Construí un agente IA de WhatsApp usando Claude» ([YT](https://www.youtube.com/watch?v=WngUdiw4CoU))
10. **Serie numerada:** «La IA en Llamas nº36» · «Capítulo II» · «Día 48 creando automatizaciones»

### 5.2 CTA con palabra clave (ManyChat)
IA (Jon Hernández, IAenlinea, Andreina Espino) · CEREBRO (Miguel Lemus) · MANYCHAT (Don Pablo) · Chat (Alfonso Pinto) · comunidad (Pablo Martínez, Javi IA) · PDF / NEGOCIO / SKILLS (Romuald Fons) · POWERS (Pablo Prompt) · GRIS / MASTER (Rodrigo de la Portilla) · DELEGA ([@antonspain.ia](https://www.tiktok.com/@antonspain.ia/video/7709094085209885985)) · WHATSAPP (Creando Imperios IA).
**Recomendación:** pocas palabras fijas que sean de AgenticOS, cada una ligada a un recurso de la Bóveda. Por ejemplo, AGENTE → «Guía del primer agente», SISTEMA → plantilla de instrucciones, CEREBRO → plantilla de segundo cerebro. Hay que evitar «IA», que ya es la palabra de otro.

### 5.3 Formatos ganadores por nivel de conciencia
| Nivel | Lo que más rinde (evidencia) | Recomendación |
|---|---|---|
| **N1 Entender** | Humor y sketch (2,5 M), explicador «más simple» (1 M con 4 K subs), curso gratis largo en YouTube | Reels dibujados y memes en IG/TikTok + 1 curso largo gratis en YouTube como imán |
| **N2 Aprovechar mejor** | Tutorial de pantalla con lead magnet por palabra clave (16,6 K com.), hacks numerados, «parece ilegal» | «Yo antes / Yo ahora» y «Si… / Haz esto» con plantilla descargable |
| **N3 Orquestar** | Tutoriales largos (Claude Code 1,55 M; n8n 496 K), WhatsApp con n8n (575 K con 21 K subs), contra-ángulo | Demos reales con aprobación humana visible; diario numerado durante el bootcamp |
| **N4 Departamento** | Caso con el negocio de un seguidor (188 K con 44 K subs), «monta tu agencia» (435 K), LinkedIn antihumo | Casos mexicanos con números, carrusel antihumo, LinkedIn de Roger para B2B |

### 5.4 Saturado frente a hueco
- **Saturado:** listicles de herramientas gratis; duelo ChatGPT/Claude/Gemini genérico; noticia diaria sin ángulo; miedo al empleo con tono alarmista; NotebookLM «segundo cerebro gratuito» (el mismo gancho en IG y TikTok).
- **Hueco:** bases de conocimiento como beneficio de dueño · costos reales en MXN · supervisión humana como diseño · MCP para no técnicos · agentes en Telegram · anuncios con IA con resultados · DFY visto desde el dueño · contenido por sector y temporada en México.

---

## 6. Tipos de post nuevos detectados (para añadir a la lista de Luis)
X1 Tutorial pantalla grabada · X2 Listicle «N herramientas» · X3 Comparativa o duelo · X4 Explicador con analogía · X5 Demo que se prueba a sí misma · X6 Curso largo gratis (YouTube) · X7 Sketch o humor · X8 Serie narrativa numerada · X9 Caso real o behind the scenes · X10 Contra-ángulo o mito roto · X11 Alerta de privacidad o riesgo · X12 Clip de podcast o entrevista.
Distribución en la muestra: X1 (51), X2 (19), X6 (17), X5 (14), L3 (12), X4 (10), X10 (9), X9 (7). Los tipos L1, L4, L7 y L9 de Luis **casi no aparecen** en el nicho de IA en español. Esa es una ventaja para AgenticOS: diferenciarse con «Yo antes / Yo ahora», el reel dibujado, el pantallazo de celular y el volteo de libro, que ya están probados en la cuenta de Luis y que aquí nadie usa.

---

## 7. Método y limitaciones

**Método**
1. Lectura de insumos (pilares, método LCSolarte, TENDENCIAS y BENCHMARKING) para no repetir competidores ya cubiertos.
2. **YouTube:** 48 búsquedas `ytsearch25` con yt-dlp (`--flat-playlist`, sin descargar video): 1.200 resultados. Metadatos completos de 131 videos (vistas, likes, comentarios, suscriptores, fecha) y 751 comentarios top de 12 videos para extraer dolores. Búsqueda de Shorts con 8 consultas (poco útil: el algoritmo de búsqueda devuelve pocos shorts en español).
3. **Nimble:** un Web Search Agent de esfuerzo alto con todas las subpreguntas (31 búsquedas, 217 extracciones, 61 fuentes) → `_raw/nimble_agent_output.md`. Un segundo agente para dolores en Reddit y foros → `_raw/nimble_dolores_hilos.md`. Además, 3 búsquedas `focus=creators` (Instagram y TikTok), 16 búsquedas `focus=social` por tópico y 1 búsqueda en LinkedIn.
4. Consolidación con `_raw/build_piezas.py` (reproducible): deduplicación por URL, asignación de pilar, tópico, nivel y tipo de post.

**Limitaciones**
- **Instagram, TikTok y LinkedIn sin inicio de sesión:** muchas piezas no muestran vistas o comentarios (`null`). Las métricas de Instagram y TikTok vienen del agente de Nimble o de las vistas previas, sin verificación manual pieza por pieza. Conviene verificar a mano las 20 principales antes de citarlas en público.
- **Sesgo de muestra:** YouTube domina (78 de 165 piezas) porque es la única plataforma con métricas completas por API pública. LinkedIn está poco representado (1 pieza + 4 citas de dolores).
- **Señales de pauta:** varias piezas con muchas vistas y muy pocos likes (Velocity Media 7,5 M/467 likes; NotebookLM de Daniel Carreón 5,8 M/816; BBVA 283 K/98) están marcadas como probable alcance pagado. No sirven como modelo orgánico.
- **Publi:** varias piezas grandes de Instagram son colaboraciones pagadas (Muse, Buzzy, plataformas agregadoras). El formato vale como referencia, pero el alcance no es solo orgánico.
- **Reddit:** el agente no pudo extraer comentarios (bloqueo sin login). Solo hay títulos de hilos, algunos de 2023–2024. Los dolores más fiables y recientes son los comentarios de YouTube, citados con enlace directo al comentario (`&lc=`).
- **YouTube con títulos auto-traducidos:** se pidió `lang=es` y se usa el título en español. Algunos canales en inglés con doblaje automático aparecen en las búsquedas (Anthropic, Metics Media, HeyGen) y se excluyeron o marcaron.
- **España frente a México:** muchos creadores grandes son de España. En México destacan Rodrigo de la Portilla, Mey Cuan, Jimena con jota, Juan Lombana, Stephano Brooke, Alan Valdez y Juan Carlos Salgado. Falta una cuenta mexicana grande y dedicada a agentes y sistemas: es la oportunidad de posicionamiento.
- Los creadores del brief sin perfil verificable con métricas públicas (Mónica Galán, Gerardo Torres, Luis Solarte, Miguel Baigts, Cristian Arteaga, Iván Turrubiates, etc.) no se incluyeron en `creadores.json`.
