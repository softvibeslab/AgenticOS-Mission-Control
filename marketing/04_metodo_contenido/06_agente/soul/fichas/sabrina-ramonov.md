# Sabrina Ramonov — ficha de metodología

> Fuente base: `skool_agency/cerebros/sabrina-ramonov/` (rutas abajo relativas a esa carpeta). Cifras autodeclaradas por ella, no verificadas de forma independiente.

## Quién es y qué enseña (3 líneas)
Educadora de IA para emprendedores y fundadora/CEO de Blotato (SaaS de publicación social con IA); 3,5M+ seguidores en 9 plataformas y ~250 piezas/semana en solitario (`00_perfil/DOSSIER.md`).
Enseña gratis a producir contenido a escala con IA: una idea probada multiplicada a cada red, con Claude (skills + MCP) como cerebro y Blotato como "manos que publican".
Modelo anti-gurú: nunca vende cursos ni coaching; todo el contenido gratuito es embudo hacia un único SaaS (`04_kb/negocio/modelo-contenido-gratis-a-saas.md`).

## Cuándo el agente debe usar esta metodología (y cuándo NO)
**SÍ:** producción de contenido en bloque (batching), repurposing 1 idea → N piezas nativas, hooks de reels/TikToks, bucle borrador→calificar→corregir, embudo comment→DM, avatar/faceless, automatización de publicación multiplataforma.
**NO:** cuando el cliente aún no publica nada (ella pide ~100 publicaciones manuales antes de automatizar, `04_kb/automatizacion/sistema-contenido-claude-blotato.md`); estrategia de pago/ads (ella quemó >100k USD con ROI muy negativo); SEO/CRO/webinars (declara no hacerlos, `04_kb/contenido/estrategia-short-long-email-y-newsletter.md`); cuentas nuevas de TikTok sin calentar conectadas a herramientas de terceros.

## Sistema de producción de contenido con IA (de idea a publicación)
Fuente principal: `04_kb/automatizacion/sistema-contenido-claude-blotato.md` (+ `04_kb/contenido/content-multiplication-repurposing.md`).
1. **Un día de contenido original a la semana** (sábado): 1 vídeo largo de YouTube por la mañana; ~20 TikToks por la tarde con móvil y palo selfie. Las ideas salen de 3 cubos: el trabajo de la semana, noticias de IA (RSS.app + Perplexity) y hooks virales de otros nichos (`00_perfil/DOSSIER.md`).
2. **Enseñar la voz UNA vez**: skill "write-content" creado con entrevista guiada por IA "until you are 95% confident the outputs will reflect my brand"; se actualiza tras cada sesión. Alternativa: su pack gratuito de 7 skills (brand-brief hace la entrevista).
3. **Conectar Blotato a Claude** vía MCP (mcp.blotato.com/mcp) o API key.
4. **Multiplicar**: 1 pieza larga → 3 posts LinkedIn, 5 hilos X, 2 guiones cortos (skill repurpose). Prompt literal "Act as my social media editor. Turn the source content below into… Make each version feel native to its platform… Do not invent facts." y prompt de carrusel de 8 slides (`04_kb/contenido/content-multiplication-repurposing.md`).
5. **Bucle draft → grade → revise**: el post-grader puntúa (el hook pesa el 50% de la nota) y da 3 arreglos; quality gate con checklist antes de publicar (sin guiones largos, voz activa, sin hashtags salvo IG/TikTok, bajo límite de caracteres).
6. **Visuales por plantilla**: infografía whiteboard, carrusel, quote card, vídeo faceless; medio distinto por red.
7. **Programar y publicar en 9 redes** desde el chat ("Schedule all 3 posts… LinkedIn gets the infographic…") o "next free slot" del calendario de Blotato.
8. **Cerrar el embudo**: cada caption lleva keyword de comentario → DM automático con follower gate, captura de email y webhook al CRM (`04_kb/contenido/embudo-comentario-dm.md`).
9. **Reposteo automático** (la parte del volumen): cada TikTok va solo a Reels, Shorts, Facebook, LinkedIn, X, Threads, Bluesky y Pinterest con RSS.app + n8n + Drive + Blotato. Regla: "I still read every single post before it goes out."

Prompting transversal (`04_kb/ia-herramientas/prompt-engineering-metodo-95.md`): rol "top 0.1% expert" + tarea + contexto largo + restricciones + coletilla "Ask me clarifying questions one at a time until you're 95% confident…"; dar ejemplos de lo bueno; nunca aceptar el primer borrador ("That's how you get AI slop").

## Herramientas y automatizaciones
- **Claude (Cowork/Code) + skills + MCP** — cerebro y voz de marca; pack de 7 skills de marketing: content-coach, brand-brief, post-writer, post-grader, post-scheduler, viral-hooks, repurpose (`04_kb/ia-herramientas/claude-cowork-skills-y-plugins.md`). En 2026 parte de la orquestación pasó a Codex.
- **Blotato** (su producto: 29/97/499 USD/mes) — publicación en 9 redes, plantillas visuales, Viral AI Coach (puntúa vídeos, 35/100 puntos el scroll-stopper), DM automation, API/nodos n8n-Make/MCP (`04_kb/automatizacion/blotato-producto-tutorial.md`).
- **n8n / Make / Zapier** — reposteo, carruseles, clones; nodo SETUP único, retry 3×5 s, rama de error con log (`04_kb/automatizacion/n8n-make-zapier-fundamentos-y-plantillas.md`). Biblioteca gratuita: agents.sabrina.dev (1.000+ plantillas).
- **Avatar/clon**: HeyGen (Creator 29 USD/mes; API aparte, 99 USD/mes por ~100 min) + voz ElevenLabs (Professional Voice Clone ~4,5-5 h de audio, ~100 USD/mes); flujo diario noticias→guion→avatar→Blotato con aprobación humana en Airtable (`04_kb/automatizacion/avatares-clones-heygen-elevenlabs.md`).
- **Faceless 2026**: skill `/generate` en Claude Code + KIE.ai pago por uso, con ledger de gastos (tope 10 USD/sesión, 50 USD/mes) y aprobación antes de pagar (`04_kb/automatizacion/videos-faceless-y-pov.md`).
- **Carruseles/infografías**: plantillas Blotato, Gamma + CloudConvert, Canva + Claude; Nano Banana/Flux vía Replicate pago por uso (`04_kb/automatizacion/carruseles-y-visuales-automatizados.md`).
- **ManyChat** (o DM automation de Blotato) para comment→DM; RSS.app + Perplexity para ideación.
- Nota de estado: el sistema evolucionó Zapier/Pipedream (2024) → n8n/Make (2025) → Claude + MCP de Blotato (2026); la DM automation de Blotato existe desde ago-2026.

## Reglas duras y números citables (textuales en las fichas)
- ~250 piezas/semana en solitario; ~21 originales (1 YouTube largo, 1 newsletter, ~20 cortos); 1 solo día de grabación (`04_kb/automatizacion/sistema-contenido-claude-blotato.md`).
- "The hook is 50% of whether a post performs"; copiar EXACTO los primeros 5-10 s de vídeos con 1M+ vistas; generar ~30 hooks y elegir 1; 3 hooks seguidos (`04_kb/contenido/hooks-copiar-el-opener.md`).
- "Short form is for reach, long-form is for authority, and email is for control"; la newsletter es "the GOAL"; única métrica mensual: crecimiento de lista (`04_kb/contenido/estrategia-short-long-email-y-newsletter.md`).
- Volumen inicial: 3-5 vídeos/día de ≤30-45 s, sprint de 100 vídeos en 30 días, 90-100 días hasta tracción; métrica: guardados y compartidos, no vistas; "200 view jail" = cuenta sana sin nicho claro (`04_kb/contenido/crecimiento-tiktok-instagram-youtube.md`).
- 3-5 hashtags del nicho, nunca #fyp; responder comentarios en las primeras 2 horas.
- Un post de LinkedIn sin visual rinde "1/3"; un reel con DM automation = 120.000 USD ARR (autodeclarado); 18.000 suscriptores en 30 días con keyword "Sabrina" (`04_kb/contenido/embudo-comentario-dm.md`).
- Precios Blotato: Starter 29, Creator 97, Agency 499 USD/mes; HeyGen API 99 USD/mes; ratio de trabajo 80% producto / 20% marketing (`00_perfil/DOSSIER.md`, `04_kb/negocio/modelo-contenido-gratis-a-saas.md`).
- Regla de automatización: "You only introduce automation after something works"; primero ~100 publicaciones manuales.
- No hay cifra verificada de facturación total de Blotato ("no verificado" en el DOSSIER): no citar ingresos totales como hecho.

## Cómo se cruza con AgenticOS
1. **Producción en bloque de las 16 secciones (matriz 4×4)**: tratar cada sección como "1 idea probada" y correr Content Multiplication — sus 2 prompts literales generan por sección el post nativo por red + carrusel de 8 slides; bucle draft→grade→revise con rúbrica donde el hook pesa 50%.
2. **Skill de voz AgenticOS**: replicar su paso 1 — entrevista hasta 95% de confianza para capturar la voz de la marca en español mexicano, actualizada tras cada sesión ("Update the skill with everything we talked about").
3. **Avatar del vocero**: su receta exacta (5 min continuos con iPhone, voz ElevenLabs, señal visible de transparencia — su gorro) + flujo noticias de IA para pymes → guion → avatar → publicación, con aprobación humana antes de publicar.
4. **Embudo comment→DM para captar pymes**: keyword por pieza ("comenta AGENTE"), follower gate, email, webhook al CRM; en LATAM, puente a WhatsApp como siguiente paso (sugerido en la ficha del embudo).
5. **Modelo de negocio espejo**: educación gratuita de IA para pymes como top of funnel y la oferta AgenticOS como única caja — cada tutorial muestra el producto en uso, como ella hace con Blotato.

## Trampas/errores que ella señala
- Automatizar sin saber hacer buen contenido: "most people should not start out with full automation of content".
- Publicar con herramientas de terceros en cuenta TikTok nueva sin calentar → "shadowbanned instantly".
- Traducir contenido con IA (HeyGen) en la misma cuenta → le costó shadowbans en varias cuentas (`04_kb/contenido/crecimiento-tiktok-instagram-youtube.md`).
- Aceptar el primer borrador de la IA = "AI slop"; usar la IA para distanciarse de la escritura en vez de para encontrar puntos ciegos.
- Pago/influencers antes de que el orgánico convierta: >100.000 USD con ROI "muy negativo" (`04_kb/negocio/modelo-contenido-gratis-a-saas.md`).
- Clones sin revisión ni transparencia: "AI clones don't work… the heart of great content is copywriting and storytelling"; siempre humano en el bucle y etiquetado como IA.
- Mega-prompts que lo hacen todo: su Viral AI Coach necesitó 3 prompts separados; con modelos frontera, guionizar cada paso "caps the smartest model at your own level".
- "Automation does not mean turning off your brain": ella lee cada post antes de que salga.
