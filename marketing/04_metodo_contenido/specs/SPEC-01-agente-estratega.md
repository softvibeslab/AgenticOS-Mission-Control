# SPEC-01 · Agente Estratega del Dashboard de contenido

Estado: **borrador para aprobación** · 27-11-2026 · Rama: `dashboard_agentico` · Dashboard: https://mktagenticos.softvibes.art

## 1. Objetivo

Un botón flotante (abajo a la derecha) abre un chat con un agente Hermes especialista en AgenticOS y en las metodologías de los cerebros. El agente cumple cuatro papeles:

1. **Guía:** lleva al usuario por un plan de acción basado en las metodologías: diagnóstico → objetivo → estrategia → contenido → prueba → medición.
2. **Editor:** reformula pilares, tópicos, secciones, temas, parrillas, objetivos, metas y recursos del dashboard. **Propone; la persona aprueba.**
3. **Laboratorio:** investiga el mercado con fuentes confiables (deep research), diseña pruebas A/B y simula escenarios con cálculos deterministas, no inventados.
4. **Navegador:** sus respuestas llevan deeplinks que abren la pestaña, tópico o publicación citada. Además ve en qué parte del dashboard está el usuario.

Caso de referencia: *«Quiero planear una campaña de lanzamiento para Navidad».* El agente debe:
1. Preguntar lo mínimo: producto, presupuesto, fecha y buyer persona.
2. Investigar: anuncios activos en la Biblioteca de Meta, tendencias y competidores, citando fuentes.
3. Elegir la metodología (Startup Funnel MIFA, Método Definitivo o StorySelling) y explicar por qué.
4. Simular el funnel con 3 escenarios: pesimista, base y optimista.
5. Proponer una parrilla nueva con publicaciones, intención, buyer persona y pauta.
6. Diseñar 2 pruebas A/B.
7. Al aprobarla, la parrilla aparece en el calendario en tiempo real.

## 2. Alcance

### Dentro (v1 = MVP · v2 = completo)
| # | Capacidad | Versión |
|---|---|---|
| C1 | Botón flotante + popup de chat (respuesta en streaming, historial por conversación, nueva conversación) | v1 |
| C2 | Perfil Hermes `mktagenticos-estratega` con un SOUL destilado de los cerebros | v1 |
| C3 | Base de conocimiento consultable: proyecto + síntesis y fichas de los cerebros, con citas | v1 |
| C4 | Contexto de vista: cada mensaje lleva la pestaña, estrategia, filtros y elemento abierto | v1 |
| C5 | Deeplinks en las respuestas (`dash:` ver §5.3) que navegan y abren popups | v1 |
| C6 | Repositorio de fuentes con CRUD (URL, nota, archivo .md/.pdf/.txt), nivel de confianza y casilla «usar en contexto» | v1 |
| C7 | Propuestas de cambio con diff visible → Aprobar / Rechazar → el dashboard se actualiza en vivo | v2 |
| C8 | Estado editable: los datos del dashboard pasan a vivir en el VPS (JSON versionado, historial y deshacer) | v2 |
| C9 | Deep research con citas (toolset `web` de Hermes + skills de investigación) | v2 |
| C10 | Simulador de escenarios: ingeniería inversa del funnel, sensibilidad y Monte Carlo | v2 |
| C11 | Diseñador de A/B: hipótesis, variantes, métrica, tamaño de muestra y conexión con el tracker R1-R3 | v2 |
| C12 | Planes de acción guardados: el agente arma un plan por fases y lo marca en un panel | v2 |

### Fuera
- Publicar en redes, activar campañas en Meta o gastar dinero: el agente nunca lo hace.
- Edición multiusuario simultánea: un solo editor a la vez, con bloqueo optimista.
- Usar las skills de Claude Code de la Mac: se portan como skills de Hermes (§6.4).

## 3. Arquitectura

```
Dashboard (mktagenticos.softvibes.art, Basic Auth de Caddy)
  ├─ Botón flotante → popup de chat (chat.js, embebido en el HTML)
  └─ fetch/SSE mismo origen → /api/*
        Caddy: handle /api/* → reverse_proxy 127.0.0.1:18890   (hereda la Basic Auth)
           mktagenticos-agent.service  (FastAPI, usuario dedicado `mktagenticos`)
             ├─ /api/chat        cola SQLite + streaming SSE
             ├─ /api/state       estado del dashboard (JSON versionado)        [v2]
             ├─ /api/proposals   propuestas de cambio: aprobar/rechazar          [v2]
             ├─ /api/sources     CRUD del repositorio de fuentes
             ├─ /api/events      SSE: cambios de estado → el dashboard re-renderiza
             └─ worker → Hermes AIAgent (perfil mktagenticos-estratega)
                   ├─ toolset web (búsqueda y extracción)                   [v2]
                   ├─ MCP local «dashboard-mcp» (herramientas §6.2)
                   └─ skills de Hermes (investigación, A/B, lanzamientos)
KB: /srv/mktagenticos-kb  (FTS5: proyecto + cerebros + fuentes del usuario)
```

**Por qué así:**
- **Mismo origen.** El dashboard ya vive en el VPS detrás de Caddy, así que `/api` hereda la contraseña y no hace falta el proxy PHP de Hostinger que usa mifabrain.
- **Hermes con herramientas.** El chat de mifabrain corre Hermes sin herramientas; este agente sí necesita herramientas, y se le dan por MCP. Así el modelo no inventa números ni edita el estado directamente: llama herramientas que validan.

## 4. Experiencia de usuario

- **Botón:** circular de 56 px, verde de la marca (#2EF59B), abajo a la derecha, con el ícono del agente y el tooltip «Estratega AgenticOS». Atajo de teclado `/` o `Ctrl+K`.
- **Panel:** popup de 420×640 px en escritorio y pantalla completa en móvil. No tapa el popup de detalle de publicación: se acomoda a su lado. Tiene 3 pestañas internas:
  - **Chat.** Arriba, sugerencias según la vista («Reformula este tópico», «Simula este lanzamiento», «Diseña un A/B para esta sección»). Respuestas en Markdown con streaming. Cada respuesta tiene botones «Copiar» y «Volver a generar».
  - **Fuentes.** Lista con buscador, nivel de confianza (Oficial · Primaria · Secundaria · Opinión), etiquetas y la casilla «usar en contexto». Desde aquí se agregan URL, notas o archivos y se ven los cerebros conectados (solo lectura).
  - **Plan.** El plan de acción activo, con sus fases y casillas. [v2]
- **Propuestas** [v2]: una tarjeta con un diff legible («Tópico T2.3: nombre "X" → "Y"; +3 temas; −1 sección»), con botones **Aprobar** / **Editar** / **Rechazar**. Al aprobar, el dashboard se actualiza sin recargar y aparece «Deshacer» durante 30 s.
- **Deeplinks:** pills clicables dentro del texto. Al hacer clic, el dashboard navega, el elemento se ilumina 2 s y el chat sigue abierto.
- **Estados:** pensando / investigando (con las fuentes que va leyendo) / sin cuota / error. Hay botón «Detener».

## 5. Contratos

### 5.1 API
| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/chat` | `{conv_id?, mensaje, vista}` → `{job_id, conv_id}` |
| GET | `/api/chat/{job_id}/stream` | SSE con los eventos `token`, `tool` (nombre y estado), `cita`, `propuesta`, `fin`, `error` |
| POST | `/api/chat/{job_id}/cancel` | Detiene el trabajo |
| GET | `/api/convs` · `/api/convs/{id}` | Historial |
| GET/POST/PATCH/DELETE | `/api/sources[/{id}]` | CRUD de fuentes; el POST acepta un multipart con archivo |
| GET | `/api/state` · `/api/state/history` | Estado actual con `version` + historial [v2] |
| POST | `/api/proposals/{id}/approve` · `/reject` · `/api/state/undo` | Con `If-Match: version` [v2] |
| GET | `/api/events` | SSE con `state_changed {version, paths}` [v2] |

### 5.2 Contexto de vista (lo manda el frontend en cada mensaje)
```json
{"tab":"parrilla","estrategia":"B","vista":"cal","filtros":{"intencion":"","bp":""},
 "seleccion":{"tipo":"evento","id":"B:23"},"version_estado":42}
```

### 5.3 Deeplinks
- **Sintaxis en la respuesta del agente:** `[texto](dash:<ruta>)`.
- **Rutas válidas:**
  - `tab/<id>`
  - `pilar/P2` y `topico/T2.3`
  - `seccion/<slug>`
  - `parrilla/A` y `evento/A:12`
  - `persona/BP2`
  - `escalera/5`
  - `fuente/<id>`
  - `prueba/<slug>`
- **Validación:** el servidor valida cada ruta contra el estado. Si una ruta no existe, el enlace se convierte en texto plano, igual que las citas de nodo de mifabrain.
- **Citas:** `[título](fuente:<id>)` para fuentes del repositorio, y `[título](kb:<doc>#<ancla>)` para cerebros y documentos del proyecto.

### 5.4 Propuesta de cambio [v2]
```json
{"id":"prop_…","titulo":"Parrilla Navidad (estrategia C)","base_version":42,
 "ops":[{"op":"add","path":"/parrillas/-","value":{…}},
        {"op":"replace","path":"/pilares/1/topicos/2/nombre","value":"…"}],
 "justificacion":"…","fuentes":["fuente:12","kb:matias-devia-mifa/L21"]}
```
- Las operaciones son JSON Patch (RFC 6902), validadas contra un esquema del estado (JSON Schema).
- Si el estado cambió desde `base_version`, la propuesta se rebasa o se rechaza con un aviso.

## 6. El agente

### 6.1 SOUL (perfil `mktagenticos-estratega`)
Se compone de cuatro partes. Pesa unos 15–25 K tokens; el resto se consulta en la KB.

1. **Identidad y reglas de la casa:** las de AgenticOS: sin cifras ni testimonios inventados, lo ilustrativo va rotulado, una sola CTA, aprobación humana visible, español de México.
2. **Protocolo de trabajo:** diagnóstico → objetivo SMART → elección de metodología → plan → simulación → prueba → medición. Además:
   - Siempre propone; nunca da algo por aplicado.
   - Cita la fuente de cada dato duro.
   - Si un número no viene de una herramienta o de una fuente, lo dice.
3. **Mapa de metodologías:** una ficha corta por cerebro, con cuándo usarlo, sus reglas duras y sus números citables:

| Cerebro | Aporte al agente |
|---|---|
| `luis-solarte` | Método Definitivo: pilares, tópicos, secciones, R1-R3 y tipos de post. Motor de la estrategia A. |
| `matias-devia-mifa` | Startup Funnel: lanzamiento semilla, Meta Ads, WhatsApp, masterclass, rutas de métricas. Motor de la estrategia B. |
| `happpy-storyselling` | StorySelling: narrativa, ganchos y estructura de historias para copys y guiones. |
| `oier-triana` | Laboratorio de Agencias: oferta, ventas, operación y contratación. Apoyo para la escalera DFY y el servicio white label. |
| `velocity-despegue` | Incubadora y formatos pro de video y newsletter: distribución y formatos largos. |
| `sabrina-ramonov` | Automatización de contenido con IA y herramientas: producción a escala. |
| `judit-catala` | Marca personal y contenido. Su ficha se precisa en F1 tras leer la síntesis. |
| `agenticos` | El propio Skool: cursos, lecciones y brechas. |
| `roadmaps` | Rutas de agentes, IA, producto y SEO: guía de producto y temas técnicos. |

4. **Estado del proyecto:** marca, buyer personas, escalera, decisiones pendientes [DECIDIR] y KPI. Se regenera desde el estado en cada despliegue.

### 6.2 Herramientas (servidor MCP local `dashboard-mcp`)
| Herramienta | Qué hace | Escribe |
|---|---|---|
| `kb_buscar(q, cerebros?, k)` | FTS5 sobre la KB, devuelve fragmentos con ID citable | No |
| `estado_leer(ruta)` | Lee partes del estado del dashboard | No |
| `fuentes_listar / fuentes_leer(id)` | Fuentes marcadas «usar en contexto» | No |
| `fuente_agregar(url, nota, confianza)` | Guarda una fuente hallada en la investigación. Queda como «sugerida» hasta que el usuario la confirma | Sí (sugerida) |
| `propuesta_crear(titulo, ops, justificacion, fuentes)` | Crea la propuesta de cambio. **No aplica nada** | Sí (pendiente) |
| `simular_funnel(params)` | Ingeniería inversa MIFA y escenarios pesimista/base/optimista con rangos (Monte Carlo de 10.000 corridas) | No |
| `ab_disenar(metrica, base, mde, alfa, potencia)` | Tamaño de muestra y duración estimada; crea la prueba en el tracker como propuesta | Sí (pendiente) |
| `ads_biblioteca(termino, pais)` | Consulta los 1.306 anuncios ya capturados. En v2, una captura nueva bajo demanda | No |
| `plan_guardar(fases)` | Guarda o actualiza el plan de acción | Sí |

Más el toolset `web` de Hermes para el deep research (v2), con dominios bloqueados y un tope de páginas por pregunta.

### 6.3 Base de conocimiento
- **Origen:** `04_metodo_contenido/` (README, estrategia, destilados, informes, inventario de Skool), el `SINTESIS.md`, `README.md` y las fichas `04_kb/**` de cada cerebro, y las fuentes del usuario.
- **Exclusiones:** se excluyen `01_raw`, `03_frames` y `_secrets`. Las transcripciones completas solo entran si caben en el presupuesto de índice.
- **Índice:** `indexar.py` (patrón de `mifabrain/kb/indexar.py`) arma `kb.db` con FTS5. Cada fragmento lleva `doc`, `ancla`, `cerebro`, `confianza` y `fecha`.
- **Actualización:** `desplegar.sh --kb` sube con rsync solo los `.md` que entran al índice y reindexa. Se estiman entre 4.000 y 6.000 fichas.

### 6.4 Skills
- **Skills de Hermes que ya existen en el VPS y se habilitan:** `research/grounded-citations`, `research/competitor-news-monitor` y `web/blocked-page-recovery`.
- **Skills que se portan desde Claude Code**, adaptadas a español y a AgenticOS: `deep-research`, `ab-test-setup`, `launch-strategy`, `paid-ads`, `marketing-psychology`, `copywriting`, `pricing-strategy` y `content-strategy`.

## 7. Seguridad y límites

- **Acceso:** la Basic Auth de Caddy cubre el dashboard y la API. La API solo escucha en 127.0.0.1. El token interno vive en `/etc/mktagenticos/api.env`.
- **Escritura:** toda escritura al estado pasa por una propuesta aprobada en la interfaz. Queda una bitácora de auditoría (quién, cuándo, diff) y deshacer.
- **Inyección de instrucciones:** el contenido web y las fuentes del usuario se tratan como datos, no como instrucciones (regla del SOUL). El MCP no expone herramientas de shell ni de archivos.
- **Cuota:**
  - 40 mensajes/hora y 20 por conversación.
  - Deep research con tope de 3 por hora y 25 páginas por investigación.
  - 300 s de tiempo máximo por trabajo y cola de 5.
  - Si se agota la cuota, el chat muestra «sin cuota».
- **Privacidad:** los logs registran ID, estado y segundos; nunca el contenido.

## 8. Plan de ejecución

| Fase | Entregable | Criterio de salida | Esfuerzo |
|---|---|---|---|
| **F0 · Verificación** | Prueba de concepto en el VPS. Se comprueba: Hermes AIAgent con un MCP propio y el toolset `web` (y su proveedor de búsqueda); streaming de tokens; cuota de la credencial; puerto 18890 libre | Un script responde con una herramienta llamada y texto en streaming | 0,5 día |
| **F1 · SOUL + KB** | Destilado de cada cerebro (subagentes en paralelo, uno por cerebro) → `SOUL.md`. `indexar.py` y `kb.db` | 20 preguntas de evaluación con citas válidas ≥ 90 % | 1–1,5 días |
| **F2 · API v1** | FastAPI: chat con SSE, conversaciones, fuentes CRUD, validación de deeplinks y citas. systemd y Caddy `handle /api/*` | Pruebas de API en verde; 401 sin contraseña | 1 día |
| **F3 · Frontend v1** | Botón, panel, Chat y Fuentes, contexto de vista, deeplinks navegables, estados | Captura y QA manual en escritorio y móvil; el caso Navidad responde con plan y deeplinks | 1 día |
| **🚩 Entrega v1 (MVP)** | Guía + KB + fuentes + deeplinks | Roger lo prueba en producción | — |
| **F4 · Estado editable** | Migrar los datos de `estrategia.py` y `parrilla.py` a `estado.json` en el VPS con esquema, versiones, propuestas, aprobar/rechazar/deshacer y SSE de cambios. El dashboard lee `/api/state` | Aprobar una propuesta actualiza el calendario sin recargar; el deshacer funciona | 1,5 días |
| **F5 · Laboratorio** | `simular_funnel`, `ab_disenar`, deep research con el toolset `web` y las skills portadas, panel «Plan» | Caso Navidad completo de principio a fin | 1,5 días |
| **F6 · QA y documentación** | Evaluación automática (`qa/evaluar.py`), README de operación y reversión, memoria, commit y push en `dashboard_agentico` | Evaluación ≥ 90 %, documentación completa | 0,5 día |

Total estimado: **unos 7–8 días de trabajo**. La v1 (F0–F3) se entrega en 3,5–4.

## 9. Riesgos

| Riesgo | Mitigación |
|---|---|
| **Credencial compartida de Codex:** el deep research consume mucha cuota y puede tumbar a todos los perfiles, como ya pasó el 23-nov | Topes estrictos (§7). Lo recomendado: una credencial o API key propia para este agente (decisión D1) |
| El proveedor de búsqueda del toolset `web` necesita una llave (Firecrawl, Tavily…) | Se verifica en F0. Alternativa: herramienta propia con búsqueda vía Nimble o Decodo |
| Fuente de verdad doble: `estrategia.py` en Git y `estado.json` en el VPS | Decisión D3. Propuesta: el VPS manda; un `exportar_estado.py` regenera Excel y KB y hace commit cuando se pide |
| El agente reformula de más | Todo pasa por propuesta con diff, más un deshacer de 30 s y el historial |
| Contenido no confiable (inyección desde la web) | Las fuentes son datos; no hay herramientas destructivas; se aprueba en la interfaz |
| Desarrollo a ciegas en la rama | Cada fase se despliega primero en `mktagenticos.softvibes.art/staging/` |

## 10. Decisiones — RESUELTAS por Roger el 28-nov-2026

- **D1. Credencial: API key de OpenAI propia (proveedor `openai-api`).** Validada en el VPS el 28-nov: `hermes --provider openai-api -m gpt-5.2` responde. La key vive en `/root/.hermes/.env` (0600) y, para el servicio del agente, se copia a `/etc/mktagenticos/api.env`. La OAuth de Codex queda como lo que es: compartida y frágil (el 28-nov estaba otra vez en 429 con ~5 días de castigo). **Routing de modelos:** `gpt-5.2` para estrategia, propuestas y deep research; `gpt-5-mini` para triage, títulos y resúmenes de fuentes; `text-embedding-3-small` para la KB.
- **D2. Alcance: v1 + v2 de corrido** (F0→F6 sin pausa de entrega intermedia; el hito MVP queda como checkpoint de QA, no de espera).
- **D3. Fuente de verdad: el VPS** (`estado.json` versionado). `exportar_estado.py` regenera Excel/KB y hace commit a Git cuando se pida.
- **D4. Stack de investigación propio** (detalle y fuentes en `RESEARCH-01-herramientas-investigacion.md`): SearXNG self-hosted + Brave Search API + crawl4ai + trafilatura; **gpt-researcher** como motor de deep research (librería en el backend); Apify para Meta Ads (`igolaizola/facebook-ad-library-scraper`), TikTok y Instagram; trendspyg para Google Trends; yt-dlp para YouTube. El toolset `web` nativo de Hermes queda descartado como vía principal: todo pasa por herramientas del `dashboard-mcp` que validan, cachean y guardan en el CRUD de fuentes. **Hallazgo crítico:** el API oficial de Meta Ad Library no cubre anuncios comerciales fuera de UE/UK; para MX la vía es scraping/actors, y nunca se promete `spend` de anuncios comerciales.
- **D5. Cerebros: los 9**, vía sus `05_dataset/chunks.jsonl` (ya existen, normalizados con id/cerebro/título/url/timestamp) + `04_kb/**`. KB híbrida en el VPS: SQLite con FTS5 (BM25) + embeddings (`sqlite-vec`) + tabla de grafo nodos/aristas para expansión de contexto, espacios de nombres por cerebro. Nada de `01_raw`, `03_frames` ni `_secrets` sube al VPS.

## 11. Costos del modelo (API key propia, precios OpenAI al 28-nov-2026)

Precios por millón de tokens: gpt-5.2 $1,75 entrada / $0,175 entrada cacheada / $14 salida · gpt-5-mini $0,25 / $0,025 / $2 · embeddings small $0,02.

| Operación | Tokens típicos | Costo estimado |
|---|---|---|
| Mensaje de chat (SOUL ~20K cacheado + 5K contexto, ~800 salida) | ~26K | USD 0,02–0,05 |
| Mensaje con 3-5 herramientas | ~60-90K | USD 0,08–0,15 |
| Deep research (≤25 páginas + síntesis) | ~150-300K | USD 0,50–1,50 |
| Indexar los 9 cerebros (embeddings, una vez) | ~15M | ~USD 0,30 |
| **Mes típico** (600 mensajes + 30 investigaciones + reindexados) | — | **~USD 40–60** |

Lectura programática del gasto real: la key actual **no tiene el scope `api.usage.read`** (es key de proyecto). Para automatizarlo se necesita una **Admin API key** (platform.openai.com → Settings → Organization → Admin keys) con permiso de Usage; con ella, el endpoint `/v1/organization/costs` da el gasto diario y se puede montar un monitor con alerta. Mientras tanto, el gasto se mira a mano en platform.openai.com/analytics/spend. Salvaguarda recomendada: límite de gasto mensual (Budget) en el mismo panel.
