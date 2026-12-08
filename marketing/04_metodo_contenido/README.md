# Método de contenido AgenticOS

Estrategia de contenido y ventas de AgenticOS by Softvibes: cómo se aplicaron dos metodologías externas al catálogo de Skool, qué se generó y cómo se mantiene y publica.

- **Dashboard publicado:** https://mktagenticos.softvibes.art (protegido con usuario y contraseña; pídeselos a Roger).
- **Fuente única:** `05_entregables/_src/`. Los artefactos (`.xlsx`, `.html`, `BASE_CONOCIMIENTO_AGENTICOS.md`) se generan; no se editan a mano.

## 1. Qué hay aquí

| Carpeta | Contenido |
|---|---|
| `00_insumos/` | Plantilla Excel de Luis Solarte, resumen de su «Método Definitivo para Crear Contenido», borrador de pilares y el destilado del **Startup Funnel de Matías Devia** (`METODO_MIFA_STARTUP_FUNNEL.md`, 35 fichas del cerebro MIFA citadas por número). |
| `01_skool/` | Inventario de los 16 cursos y 81 lecciones de skool.com/agenticos, leídos con el MCP de Skool en solo lectura. Una lección por archivo Markdown + `inventario_skool.json`. |
| `02_metodo_lcsolarte/` | Método destilado, 34 tipos de post (T1–T9 del PDF 035 + B1–B25) y cruce con niveles de conciencia y DIY/DWY/DFY. |
| `03_research_ads/` | Biblioteca de Anuncios de Meta: 1.306 anuncios de IA en español activos en México, 69 curados por pilar y tópico. |
| `04_research_viral/` | 165 piezas virales y 43 creadores hispanos de referencia. |
| `05_entregables/` | Dashboard, matriz Excel, base de conocimiento, estrategia y las fuentes en `_src/`. |

No están en Git (se quedan locales): `03_research_ads/_raw/` (161 MB de capturas) y `03_research_ads/_work/all_ads_raw.json` (4 MB intermedio).

## 2. Entregables

| Archivo | Qué es |
|---|---|
| `DASHBOARD_CONTENIDO.html` | Dashboard autocontenido de 7 pestañas (detalle abajo). |
| `MATRIZ_CONTENIDO_AGENTICOS.xlsx` | Las 4 hojas de la plantilla de Luis llenas (matriz, secciones y temas, iteración R1-R3, seguimiento) + 9 hojas de apoyo. |
| `BASE_CONOCIMIENTO_AGENTICOS.md` | Cada curso de Skool conectado con pilar, sección, nivel, buyer persona y peldaño de la escalera, con brechas. |
| `ESTRATEGIA_CONTENIDO_AGENTICOS.md` | La estrategia narrada para Chris y Roger, con decisiones pendientes [DECIDIR]. |

### Pestañas del dashboard

1. **Inicio y método:** cifras, los 6 pasos del método, prompt maestro y palabras clave (SISTEMA, CEREBRO, AGENTE, FLUJO, DIAGNÓSTICO).
2. **Parrilla y calendario:** dos estrategias con vista de calendario y de lista, filtros por intención y buyer persona, y un **popup de detalle** por publicación. El popup trae formato, nivel, buyer persona, plantilla, CTA, prompt de producción y pauta recomendada. Al final, la tabla de campañas de anuncios recomendadas.
3. **Pilares · tópicos · secciones:** 4 pilares × 4 tópicos × 16 secciones con 10 temas cada una. Cada tópico trae prompts, dolores, anuncios activos y piezas virales de referencia.
4. **Escalera de valor y buyer personas:** niveles N1–N4, Lucía (DIY), Diego (DWY) y Patricia (DFY), y la escalera 0–8.
5. **Tipos de post:** 24 formatos, cada uno con su prompt.
6. **Pruebas e iteración:** tracker R1-R3. Los datos se guardan en el navegador (localStorage) y se pueden exportar a JSON.
7. **Referencias:** creadores y archivos fuente.

## 3. Las dos parrillas

**Estrategia A · Método Definitivo (orgánica), 30-nov → 26-dic-2026:** 48 publicaciones generadas desde `PLAN_PRUEBAS`.
- Cada semana se prueban 4 secciones (una por pilar). Cada sección sale tres días seguidos (R1-R3) a la misma hora: P1 y P2 de lunes a miércoles, P3 y P4 de jueves a sábado, a las 08:30 o a las 19:00.
- Embudo: palabra clave → taller del 15-dic → Cohorte Fundadora (cierre el 19-dic) → Sprint del 12-ene.
- Pauta: solo el top orgánico, con USD 10.

**Estrategia B · MIFA Startup Funnel (lanzamiento semilla), 4-ene → 8-feb-2027:** 32 eventos en 6 fases.

| Fase | Fechas | Qué pasa |
|---|---|---|
| Planificación | 4–10 ene | Preparación de la campaña |
| Captación | 11–22 ene | Campaña ABO de clientes potenciales, 5 anuncios × USD 10/día, México, Colombia y Chile |
| Calentamiento | 22–25 ene | Guion de WhatsApp D1–D3, 2 videos al día |
| Masterclass | martes 26-ene, 19:00 | Evento en vivo |
| Carrito | 26–30 ene | Ventas con cierre inamovible |
| Medición | desde el 1-feb | Se elige Ruta 1 (escalar duplicando cada 14 días) o Ruta 2 (volver al nicho) |

- Oferta: Comunidad fundadora anual a USD 297, con el Sprint como bono.
- Ingeniería inversa: USD 3.000 ≈ 10 compradores, ≈ 100 asistentes, ≈ 650 inscritos y ≈ USD 650 de pauta.
- Aviso: la frase «MRR de USD 5.000–10.000» no está literal en las fichas. Lo que dicen es «10 mil dólares mensuales» (L35) y «5.000–10.000 USD por lanzamiento» (L21).

La intención de cada publicación se clasifica como Atraer, Captar, Nutrir, Convertir o Preparar. 📣 marca las publicaciones con pauta recomendada. Ninguna campaña se activa sola: todas necesitan el OK de Chris y Roger, el píxel y presupuesto aprobado.

## 4. Cómo editar y regenerar

| Quiero cambiar… | Edito |
|---|---|
| Pilares, tópicos, secciones, temas, buyer personas, escalera, plan de pruebas | `_src/estrategia.py` |
| Textos de los prompts | `_src/prompts.py` |
| Las parrillas, sus fechas, horas, fases y campañas | `_src/parrilla.py` |
| El diseño y las pestañas del dashboard | `_src/dashboard_template.html` |
| El mapa curso → contenido de la base de conocimiento | `MAPA` en `_src/build_kb.py` |

```bash
cd marketing/04_metodo_contenido/05_entregables
bash _src/build_all.sh      # regenera Excel, dashboard y base de conocimiento
bash _src/publicar.sh       # regenera y publica en mktagenticos.softvibes.art
```

## 5. Publicación (infraestructura)

| Pieza | Detalle |
|---|---|
| DNS | Registro A `mktagenticos.softvibes.art` → `2.25.231.154`, TTL 300, zona softvibes.art en Hostinger. |
| Servidor | VPS de Hermes (alias SSH `hermes-vps`), Caddy 2.11. Archivo servido: `/srv/mktagenticos/index.html`. |
| Caddy | Bloque `mktagenticos.softvibes.art` al final de `/etc/caddy/Caddyfile`: HTTPS automático (Let's Encrypt), `basic_auth` (usuario `agenticos`, contraseña en hash bcrypt), `noindex` y HSTS. Respaldo previo: `/etc/caddy/Caddyfile.bak-20261127T233058Z-mktagenticos`. |
| Credenciales | Solo en la Mac de Roger: `~/.config/softvibes/mktagenticos_basicauth.txt`. Nunca van al repo. |

**Para quitar la contraseña:** borrar el bloque `basic_auth { … }` del Caddyfile, correr `caddy validate` y luego `systemctl reload caddy`.

**Para cambiar la contraseña:** generar un hash nuevo con `caddy hash-password --plaintext '<nueva>'` en el VPS y reemplazarlo en el bloque. Si editas el Caddyfile por shell, ojo: el hash contiene `$`, así que hay que evitar heredocs sin comillas.

## 6. Decisiones pendientes [DECIDIR]

1. Tripwire de USD 10 o menos (no existe).
2. Precio del Sprint DWY: entre USD 300 y 1.000.
3. Diagnóstico N4: gratis o de pago acreditable.
4. Publicar en Skool los 3 cursos en borrador.
5. Quién da la cara en cada sección.
6. Choque con `03_redes_y_contenido/publicaciones/calendario.py` en la semana del 8 al 14 de diciembre.
7. Cómo conviven las estrategias A y B. Recomendación: la A en diciembre y la B en enero, usando como creativos los ganadores de diciembre.

## 7. Restricciones que se respetaron

- Skool se leyó solo en modo lectura con el MCP. No se leyeron cookies ni credenciales del disco.
- No hay cifras ni testimonios inventados: lo ilustrativo va rotulado.
- No se activó ninguna campaña ni se publicó contenido en redes.
