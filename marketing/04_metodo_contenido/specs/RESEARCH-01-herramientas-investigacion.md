# RESEARCH-01 · Herramientas para deep research, scraping y fuentes confiables

28-nov-2026 · Investigación con agente web (Nimble, 16 búsquedas, 80 fuentes leídas, 55 citadas) para el módulo de investigación del SPEC-01. Resumen operativo; las URLs de cada afirmación están al final.

## Decisión de stack (lo que se instala)

| Rol | Herramienta elegida | Licencia / precio | Por qué |
|---|---|---|---|
| Búsqueda web gratuita | **SearXNG** self-hosted (Docker) | AGPL · gratis | Meta-buscador de ~270 motores, JSON API, ~1-2 GB RAM. Muy activo (commits diarios). Riesgo: pocas consultas/minuto o los motores bloquean la IP |
| Búsqueda de calidad | **Brave Search API** | USD 5/1.000 búsquedas, USD 5 de crédito gratis/mes | Índice propio (no re-scrapea Google), parámetros country/lang para español, endpoint «LLM Context». Requiere tarjeta |
| Retriever de los frameworks | **Tavily** | 1.000 créditos gratis/mes; ~USD 0,008/crédito | Integración por defecto de gpt-researcher |
| Crawling con JavaScript | **crawl4ai** (librería Python) | Apache-2.0 · gratis | Python async nativo, v0.9.6 (nov-2026), 88K ★. Ojo: usar como librería, NO exponer su Docker server (11 advisories corregidos); cada Chromium ≈ 0,5-1 GB RAM |
| Extracción de texto | **trafilatura** | Apache-2.0 · gratis | El mejor extractor para artículos en español (detección de idioma), CPU-only, 0,9-1,4 s/página, v2.4.0 (nov-2026). Patrón: crawl4ai renderiza → trafilatura extrae |
| Motor de deep research | **gpt-researcher** | Apache-2.0 · `pip install gpt-researcher` | 30,6K ★, librería async que encaja directo en FastAPI, usa OPENAI_API_KEY + TAVILY_API_KEY. STORM (MIT, `knowledge-storm`) como segundo generador para reportes largos con citas |
| Anuncios de Meta | **Apify `igolaizola/facebook-ad-library-scraper`** | desde USD 0,30/1.000 anuncios | Ver hallazgo crítico abajo. Alternativa premium: `apify/facebook-ads-scraper` (oficial, ~USD 3,40/1.000, campos de anunciante más ricos). Open source gratis: `lombazz/meta-ads-scraper` (MIT, Playwright, activo may-2026) asumiendo mantenimiento del parser |
| Google Trends | **trendspyg** (`flack0x/trendspyg`) | gratis, activo oct-2026 | pytrends está MUERTO (archivado abr-2025, devuelve 429). Fallback pagado: actor Apify `datafabrik/google-trends-scraper` (USD 1/1.000) |
| TikTok | Apify **`hyperbach/tiktok-creative-center-scraper`** (USD 0,45-0,70/1.000, sin login) y **`automation-lab/tiktok-trends-scraper`** (cubre México) | — | Creative Center ya no publica songs/creators/keyword insights |
| YouTube | **yt-dlp** (metadatos con `--simulate`) | Unlicense · gratis | Release 2026.11.23; exige Python ≥ 3.11 |
| Instagram | Apify **`apify/instagram-scraper`** | pago por resultado | No hay librería open source estable; los scrapers self-hosted de IG se bloquean |

## Hallazgo crítico: el API oficial de Meta Ad Library NO sirve para MX

El API oficial (`ads_archive`) solo devuelve **todos** los tipos de anuncio para UE/UK; fuera de ahí, solo anuncios políticos/sociales. Para anuncios comerciales en México la vía real es el sitio público → scrapers/actors (riesgo ToS asumido por el actor). Los campos de gasto e impresiones solo existen para anuncios políticos o UE/UK: **nunca prometer "spend" de anuncios comerciales MX en el dashboard**.

## Contexto de mercado 2026

- Bing Search API: retirado (ago-2025). Google Custom Search API: cerrado a clientes nuevos. Por eso las opciones serias son SearXNG/Brave/Tavily/Serper.
- Serper (SERP de Google): el más barato a volumen (USD 0,30-1,00/1.000) pero los créditos expiran a los 6 meses y re-scrapea Google.
- Firecrawl: solo si hace falta anti-bot pesado; su anti-bot es cloud-only y el core es AGPL. No lo necesitamos de inicio.

## Cómo encaja en el SPEC-01

- `dashboard-mcp` gana estas herramientas (todas pasan por el backend FastAPI, nunca el LLM directo):
  - `buscar_web(q, pais, idioma)` → SearXNG primero, Brave si hace falta calidad.
  - `leer_pagina(url)` → crawl4ai + trafilatura → markdown limpio + metadatos.
  - `investigar(pregunta, profundidad)` → gpt-researcher como job asíncrono; el reporte con citas aterriza como FUENTE sugerida en el CRUD.
  - `ads_biblioteca(termino|page_id, pais)` → caché local primero; refresco bajo demanda vía Apify (con tope de gasto).
  - `tendencias(keyword, geo)` → trendspyg (+ caché 24 h).
- El CRUD de fuentes guarda cada resultado con: categoría (ads-meta, tendencia, competidor, noticia, estudio, interno), confianza (Oficial·Primaria·Secundaria·Opinión), origen (manual/agente), fecha de captura y payload crudo.
- Requisitos de cuentas: TAVILY_API_KEY (gratis), BRAVE_API_KEY (tarjeta), APIFY_TOKEN (gratis USD 5/mes de crédito). Van en `/etc/mktagenticos/research.env`.

## Fuentes principales

Meta: facebook.com/ads/library/api · adlibrary.com/guides/facebook-ad-library-api · github.com/lombazz/meta-ads-scraper · apify.com/igolaizola/facebook-ad-library-scraper · apify.com/apify/facebook-ads-scraper
Deep research: github.com/assafelovic/gpt-researcher · github.com/stanford-oval/storm · pypi.org/project/knowledge-storm · github.com/langchain-ai/open_deep_research
Crawling/búsqueda: github.com/unclecode/crawl4ai · github.com/adbar/trafilatura · github.com/searxng/searxng · brave.com/search/api · docs.tavily.com/documentation/api-credits · serper.dev · firecrawl.dev/pricing
Tendencias: github.com/flack0x/trendspyg · github.com/anassk01/pytrends-ng · apify.com/hyperbach/tiktok-creative-center-scraper · apify.com/automation-lab/tiktok-trends-scraper · github.com/yt-dlp/yt-dlp
