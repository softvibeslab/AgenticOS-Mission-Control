# Roadmaps (roadmap.sh) — ficha de referencia técnica

Fuente: cerebro `skool_agency/cerebros/roadmaps/` (104 roadmaps catalogados, 18 investigados con fuentes citadas).
Dossier: `cerebros/roadmaps/00_perfil/DOSSIER.md` · Índice: `cerebros/roadmaps/04_kb/README.md` · Síntesis: `04_kb/SINTESIS.md`.

## Qué es este cerebro y para qué le sirve al agente

Es el catálogo de roadmap.sh convertido en wiki local y priorizado para SoftvibesLab: 18 roadmaps investigados a fondo, cada uno con veredicto, mejores recursos y plan de estudio. Para el agente es la referencia para no decir burradas técnicas (qué está vigente, qué caducó, qué es consenso) y para ordenar rutas de aprendizaje cuando el contenido promete "aprende X paso a paso".

## Conceptos de agentes de IA que el agente puede usar en contenido

Del roadmap ai-agents (`04_kb/01-ai-agents.md` + mapa `skool_agency/roadmaps_wiki/wiki/ai-agents/index.md` y sus temas):

- **Agente de IA** — software que persigue un objetivo ciclando: observa, decide, actúa con herramientas y revisa el resultado.
- **Bucle del agente (agent loop)** — ese ciclo observar→decidir→actuar→reflexionar repetido; es lo que le da "autonomía".
- **LLM / transformer** — modelo entrenado para predecir la siguiente palabra; de ahí sale todo lo demás.
- **Ventana de contexto** — la "memoria de trabajo" del modelo: lo que no cabe ahí, el modelo no lo ve.
- **Precio por token** — los modelos cobran por fragmento de texto que entra y sale; por eso el costo se diseña, no se descubre.
- **Herramienta (tool)** — función que el agente puede llamar (buscar, consultar una base, mandar un correo), descrita para que sepa cuándo y cómo usarla.
- **MCP (Model Context Protocol)** — estándar abierto para conectar agentes con sistemas y datos sin hacer una integración a medida por herramienta; el cerebro lo marca como "el estándar indiscutible".
- **Memoria del agente** — lo que recuerda entre turnos o sesiones: corta (la conversación) y larga (hechos, preferencias del usuario).
- **Embeddings y búsqueda vectorial** — convertir textos en números para encontrar "lo que se parece en significado", no solo la palabra exacta.
- **RAG** — darle al modelo documentos relevantes recuperados al vuelo para que responda con tu información, no solo con lo que memorizó.
- **ReAct** — patrón donde el agente alterna pensar y actuar, ajustando el plan con lo que va viendo en vez de planear todo de golpe.
- **Planner–executor** — dividir el agente en dos roles: uno planea los pasos y otro los ejecuta y reporta.
- **Multiagente** — varios agentes coordinados; el cerebro advierte: empieza con uno solo, multiagente cuesta ~15× tokens y solo paga si la tarea se paraleliza de verdad.
- **Prompt injection** — texto malicioso escondido que hace que el agente obedezca al atacante; no se arregla con filtros sino con diseño (sandbox, mínimo privilegio).
- **Sandbox y permisos** — darle al agente solo los accesos mínimos aprobados; la base del "agente supervisado".
- **Human in the loop** — una persona revisa o aprueba las acciones delicadas del agente; aparece como criterio de evaluación en el propio roadmap.

Claves del veredicto (`04_kb/01-ai-agents.md`): lo que separa demo de producción son evals, observabilidad, coste/latencia y seguridad de herramientas; las evals se construyen desde 20–50 errores reales antes de optimizar nada.

## Ruta de aprendizaje tipo para la audiencia de AgenticOS (no técnico → orquestador)

**Adaptación**: este orden es ensamblaje mío a partir de los veredictos y planes del cerebro; los roadmaps originales asumen perfil técnico.

1. **Dirigir antes que programar** — fluidez con IA y prompting vigente: guías oficiales por modelo, no trucos de 2023 (`04_kb/10-prompt-engineering.md`, `04_kb/14-ai-marketing-ops.md`).
2. **Conceptos de agentes** — el vocabulario de arriba + guía *Building Effective Agents* de Anthropic y curso gratuito de Hugging Face como ruta mínima (`04_kb/01-ai-agents.md`).
3. **Segundo cerebro / datos propios** — RAG, embeddings y memoria: por qué el agente necesita TU contexto (`04_kb/01-ai-agents.md`; en marketing: "el contexto del cliente es el producto", `04_kb/14-ai-marketing-ops.md`).
4. **Agentes supervisados** — evals desde errores reales, revisión humana, sandbox y mínimo privilegio (`04_kb/01-ai-agents.md`, `04_kb/04-ai-red-teaming.md`, `SINTESIS.md`: "seguridad por diseño, no por filtros").
5. **Departamento de IA** — patrón Anthropic/Ramonov: voz de marca en skills + subagentes + conectores MCP a datos reales + revisión humana antes de publicar (`04_kb/14-ai-marketing-ops.md`); gestionar calidad con evals como especificación (`04_kb/09-product-manager.md`).

Hueco que valida el negocio (`SINTESIS.md`): casi no existe formación ni comunidad en español sobre agentes, su seguridad ni marketing con agentes → oportunidad directa para una comunidad Skool hispana.

## Prompt engineering: reglas del roadmap citables en contenido

De `04_kb/10-prompt-engineering.md`:

- "Prompt engineering" ya se llama **context engineering**: el trabajo no es la frase mágica, es decidir qué entra en el contexto, cuándo y en qué formato.
- Las mejores guías son las **oficiales de cada laboratorio y caducan con cada modelo**: cada prompt de producción va ligado a su modelo y pasa evals al migrar.
- **Trucos de 2023 que hoy dañan o fallan**: "piensa paso a paso" en modelos de razonamiento, amenazas y propinas, "actúa como un experto", MAYÚSCULAS y "CRITICAL: MUST", pedir JSON "por favor".
- Menos es más: Anthropic recortó **más del 80 % del system prompt de Claude Code** sin perder calidad en sus evals.
- Lo que más rinde en 2026 es la **optimización automática con evals** (DSPy/GEPA): con 20–100 ejemplos supera a los prompts escritos a mano.

## SEO y producto: ideas aplicables al contenido/Skool de AgenticOS

SEO (`04_kb/11-seo.md`):
- Con AI Overviews el CTR de la posición 1 cae ~58 % y el 68 % de búsquedas en EE. UU. acaba sin clic → el contenido debe ganar también en respuestas de IA, no solo en Google.
- El "GEO" que funciona es SEO bien hecho + **menciones de marca fuera de tu web** (correlación 0,664 vs 0,218 de backlinks) → tema recurrente: construir marca, no solo keywords.
- Ya se mide la visibilidad en ChatGPT/Perplexity/Gemini (Search Console "Generative AI", Brand Radar, Profound) → contenido tipo "¿te recomienda la IA?".

Producto (`04_kb/09-product-manager.md`, `04_kb/03-ai-product-builder.md`):
- **Los evals son la especificación** de un producto de IA (consenso Anthropic, OpenAI, Torres): ángulo de contenido "cómo saber si tu agente funciona".
- Construir ya no es el cuello de botella: la ventaja es elegir un dolor demostrable (The Mom Test), cobrar desde el día 1 y medir retención, no registros.
- El pricing de IA en 2026 es **híbrido** (suscripción + créditos/uso), con margen objetivo 50–65 %, no el 80 % del SaaS clásico.
- La trampa nº 1 de los MVP "vibe-coded" es la seguridad (RLS desactivado en Supabase) → gancho perfecto para "por qué necesitas supervisión adulta de tu IA".

## Qué otros roadmaps existen en el cerebro (18 en `04_kb/`)

- **ai-engineer** — canon Chip Huyen + evals de Husain/Shankar; prompt caching como palanca de coste nº 1.
- **ai-red-teaming** — seguridad de agentes; la prompt injection se resuelve con diseño, no filtros; auditorías de 8–25k USD.
- **api-design** — APIs y herramientas para agentes; "una herramienta por tarea", no un endpoint = una herramienta.
- **claude-code** — docs oficiales + skills/plugins; Claude Code como runtime donde empaquetar agentes.
- **forward-deployed-engineer** — el ingeniero que vive en el cliente: discovery → prototipo → evals → producción.
- **full-stack** — TypeScript punta a punta (React/Next + Node + Postgres) para la fábrica.
- **system-design** — monolito modular + Postgres primero; ejecución duradera para trabajo largo de agentes.
- **vibe-coding** — spec → tests → agente → revisión humana; el 45 % del código IA falla tests OWASP.
- **ai-marketing-ops** — sistemas de marketing con agentes medidos y supervisados; AI Act art. 50 desde ago-2026.
- **content-social** — "corto para alcance, largo para autoridad, email para control"; originalidad nativa por plataforma.
- **growth-cro** — investigación → hipótesis → experimento con rigor; loops y North Star como lenguaje.
- **marketing-analytics** — medir con consentimiento (Consent Mode v2, sGTM, CAPI) y pasar de atribución a incrementalidad.
- **paid-media** — el media buyer ya "alimenta máquinas": señales, creatividad y economía; MCP oficiales de Google/Meta.

Regla de uso: cuando un dato técnico importe, citar el veredicto de la ficha correspondiente en `cerebros/roadmaps/04_kb/`; si no está ahí, no afirmarlo.
