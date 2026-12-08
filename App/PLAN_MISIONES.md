# Plan — Roadmap de misiones por nivel + motor dinámico (catálogo ↔ Marketplace ↔ Hermes ↔ Muse)

> v1 · 5 dic 2026 · Basado en el catálogo real de producción (41 ítems, 34 fichas con campo `mision`, 7 gaps con `regla_deteccion` y `cierra_con`) y en los mockups de Mi ruta (3/4/4/5 misiones por nivel) y Marketplace.

## 0 · Principio rector

**Una misión no es "leer algo": es poner en marcha una ficha del catálogo y que Hermes lo verifique.** La misión es el objetivo; la ficha es el medio. Cada misión tiene un *pool* de fichas elegibles y el motor elige cuál proponerle a ESTE usuario según su contexto (KB del survey + gaps detectados + integraciones conectadas). Así las misiones son dinámicas sin perder el roadmap fijo que se ve en "Mundos de aprendizaje".

Subir de nivel = misiones **verificadas** (escalera declarado → con artefacto → verificado), no encuestas contestadas. Esto implementa el "nivel provisional vs verificado" del mockup.

---

## 1 · Roadmap de misiones (16 = 3+4+4+5, como el mockup)

### Mundo Curioso — 3 misiones
| Misión | Objetivo | Pool de fichas | Elección dinámica |
|---|---|---|---|
| M-CUR-1 Descubre tu nivel | Survey completo + worksheet | ac-n1-001 | fija (es el survey) |
| M-CUR-2 Que la IA te conozca | Ficha de contexto en su bóveda | pl-n1-005 → pl-n1-007 | fija (cierra gap-007, el gap raíz) |
| M-CUR-3 Tu primera victoria | 1 plantilla N1 usada 3 días | pl-n1-001/002/003/004/006 | por gap: correo→001, agenda→002/006, ventas→003, aprendizaje→004 |

### Mundo Con contexto — 4 misiones
| Misión | Objetivo | Pool | Elección |
|---|---|---|---|
| M-CON-1 Enciende tu sistema | Instalar Muse + vincular MCP AgenticOS | (misión de infraestructura, sin ficha) | fija — **la primera tras el survey** |
| M-CON-2 Conecta tus canales | ≥2 integraciones Muse conectadas | (infraestructura) | Muse recomienda cuáles según la KB (ver §3) |
| M-CON-3 Una sola bandeja | Workflow de comunicación activo | wf-n2-001 / wf-n2-002 | gap-001 (WhatsApp) → 001; si no, 002 |
| M-CON-4 Tu negocio en datos | 1 workflow N2 de su mundo dominante | wf-n2-004/005/006/007/008/009/010, pl-n2-003 | por gap: 005→006, 006→008+pl-n2-003, 002→005, 004→007/010 |

### Mundo Autónomo — 4 misiones
| Misión | Objetivo | Pool | Elección |
|---|---|---|---|
| M-AUT-1 Tu primer flujo sin ti | 1 workflow programado corriendo 7 días | wf-n3-001 (digest) / wf-n3-008 | default digest 7am (usa lo ya conectado) |
| M-AUT-2 IA que trae clientes | Flujo autónomo de ventas | wf-n3-002/003/006 | gap-003→003, gap-001→002, gap-005→006 |
| M-AUT-3 Operación en piloto | Flujo autónomo de operación | wf-n3-005/007 | gap-006: cobranza→005, onboarding→007 |
| M-AUT-4 El negocio se reporta solo | Reporte/contenido autónomo | wf-n3-009 / wf-n3-004 / wf-n3-010 | gap-004→004/010; default→009 |

### Mundo Ecosistema — 5 misiones
| Misión | Objetivo | Pool | Elección |
|---|---|---|---|
| M-ECO-1 Tu primer departamento | 1 ecosistema del mundo dominante | ec-n4-001/002/003/004 | mundo con más misiones verificadas |
| M-ECO-2 El segundo departamento | Otro ecosistema complementario | los 3 restantes | el que cierre su siguiente gap |
| M-ECO-3 Nada se te escapa | Soporte o back-office activo | ec-n4-003 / ec-n4-004 | el que no haya elegido antes |
| M-ECO-4 Véndelo como tuyo | Fábrica white-label con 1 cliente | ec-n4-005 | fija (la escalera DIY/DWY/DFY) |
| M-ECO-5 Torre de control | Supervisa todo desde un panel | ec-n4-006 | fija (graduación) |

Notas: el campo `mision` que ya traen las fichas (m-cur-001…m-eco-006) se conserva como id granular; `misiones.json` agrupa esos ids en las 16 misiones de ruta. Las 2 fichas de integración y los casos de éxito no son misiones: son apoyo del Marketplace.

## 2 · Sincronizar el catálogo con el Marketplace de la app

Hoy el Marketplace trae 4 ítems hardcodeados y `/templates/api/fichas` exige cookie. Cambios:

1. **Endpoint público read-only** en la torre de control: `GET /templates/api/public/catalogo` — sin auth, solo `estado=publicado`, con `ETag` + `Cache-Control: max-age=300`. (La edición sigue protegida.)
2. **Mapping ficha → card Marketplace**: `tipo` plantilla→"Template", workflow/ecosistema→"Automatización", integracion→"Integración"; `plan`→chip Free·Comunidad/Premium; CTA "Usar template" (copia prompt / abre misión) vs "Explorar" (detalle). Portada + iconos de apps: los mismos covers/icons del dashboard (URLs absolutas al mismo host).
3. **Destacados = las 4 tarjetas de MVP-07**: no curadas a mano — salen del motor de §4 (≥2 contra el gap principal, 1 del nivel, 1 victoria rápida). Mientras no haya usuario logueado, fallback: 4 con `validado_en_vivo`.
4. Deep link: card → `#/mision/<id>` si la ficha instancia su misión activa, si no → detalle de ficha.

## 3 · El pipeline dinámico completo (tu flujo, formalizado)

```
Survey (app) ─▶ Orquestador ─▶ Squad Análisis+Marketing ─▶ workflow (el tuyo*)
                                        │
                                        ▼
                              Bóveda/KB del usuario (user_id)
                                        │
             M-CON-1: instalar Muse + vincular MCP (código de un solo uso)
                                        │ evento muse_vinculado
                                        ▼
        MCP entrega a Muse el PROMPT DE ARRANQUE (lee KB → recomienda conexiones)
                                        │ usuario conecta IG/FB/Gmail… (M-CON-2)
                                        ▼
        Muse re-analiza presencia digital → tool `analisis_entregar` → Hermes
                                        │
                                        ▼
        MOTOR DE MISIONES (Hermes): KB + gaps + integraciones + catálogo
                                        │
                        ┌───────────────┴───────────────┐
                        ▼                               ▼
              Misión activa en Mi ruta        4 destacados en Marketplace
                        │ evidencia → verificación → nivel sube
                        └────────────── loop ───────────┘
```
\* El workflow del squad lo defines tú (pendiente — me lo cuentas y lo integro como caja negra con contrato de entrada/salida: entrada = respuestas del survey; salida = `analisis.json` que se guarda en la bóveda).

**Prompt de arranque para Muse** (se envía al completar la vinculación):

> Eres el copiloto AgenticOS de [nombre]. Acabo de darte acceso a su base de conocimiento vía las tools de AgenticOS (`boveda_buscar`). 1) Lee su análisis inicial (negocio, nicho, fricciones, presencia digital). 2) Recomiéndale máximo 3 integraciones de Muse que completen su contexto (ej. Instagram/Facebook si vive de redes, Gmail/Calendar si vive de citas), explicando qué ganará con cada una en una frase. 3) Cuando las conecte, analiza su presencia digital real con esas fuentes y entrega el resultado con la tool `analisis_entregar` — incluye: hallazgos, 3 oportunidades, y qué integraciones quedaron conectadas. No inventes datos; si una fuente está vacía, dilo.

## 4 · El motor de asignación (reproducible, SPEC-09)

Entradas: `nivel_verificado`, KB (survey + análisis de Muse), `integraciones` (Muse + Composio), `misiones.json`, catálogo, estado de misiones.

Reglas, en orden:
1. Evaluar las `regla_deteccion` de los 7 gaps contra la KB → gaps activos con score.
2. Misión activa = la primera no verificada del nivel actual, instanciada con la ficha del pool que (a) cierra el gap de mayor score y (b) solo usa apps ya conectadas — si ninguna cumple (b), la misión propone primero conectar la app que falta (sub-paso "falta conectar X", como el checklist del mockup).
3. 4 destacados Marketplace: 2 fichas contra el gap top (escalera `cierra_con`), 1 del nivel actual, 1 victoria rápida (`tiempo_valor` corto + apps ya conectadas).
4. Toda recomendación lleva su porqué ("porque dijiste que pierdes 1h/día en WhatsApp") — sale de la señal del gap, no de texto libre.
5. Nivel sube cuando las misiones del mundo están verificadas (3/4/4/5). "Provisional" = declarado; "Verificado" = artefacto o verificación de Hermes.

## 5 · Piezas técnicas nuevas

| Pieza | Dónde | Qué es |
|---|---|---|
| `catalogo/misiones/misiones.json` | repo catálogo (lo genera build) | las 16 misiones: pool, regla_eleccion, criterio_verificacion |
| Endpoint público catálogo | torre de control (server.js) | §2.1 |
| Tools MCP nuevas | MCP AgenticOS | `mision_actual`, `mision_completar(evidencia)`, `analisis_entregar`, `integraciones_reportar`, `survey_guardar` |
| Estado por usuario | VPS `usuarios/<user_id>/estado.json` | nivel, misiones (estado+evidencia), integraciones vistas |
| Evento `muse_vinculado` | MCP (al canjear código) | dispara el prompt de arranque |
| Contrato squad | por definir contigo | survey → `analisis.json` en bóveda |

## 6 · SPECs

- **MIS-01** Toda misión se cumple con una ficha publicada del catálogo (salvo M-CUR-1, M-CON-1, M-CON-2, que son de infraestructura).
- **MIS-02** El motor nunca propone una ficha cuyas apps no estén conectadas sin antes proponer conectarlas (el checklist "falta 3" del mockup).
- **MIS-03** La elección dentro del pool es reproducible: misma KB + mismas integraciones ⇒ misma ficha (reglas, no vibras).
- **MIS-04** Verificado requiere artefacto en bóveda o comprobación de Hermes; declarado solo marca "provisional".
- **MIS-05** El Marketplace lee exclusivamente del endpoint público; cero ítems hardcodeados.
- **MIS-06** El análisis del squad y el de Muse se guardan versionados en la bóveda (`analisis/v1`, `analisis/v2-muse`) — el motor usa el más reciente pero no borra.
- **MIS-07** Cada recomendación expone su regla (`porque: gap-001 señal "whatsapp >1h"`) para auditoría y para el copy de la app.

## 7 · Fases

| Fase | Entregable | Depende de |
|---|---|---|
| R1 | `misiones.json` v1 (las 16 con pools y reglas) + validación en build | nada — ya tengo los datos |
| R2 | Endpoint público + Marketplace de la app consumiendo el catálogo real | R1 |
| R3 | Motor de asignación como módulo puro (entra KB+integraciones, sale misión+4 cards) con tests sobre 3 usuarios sintéticos | R1 |
| R4 | MCP: vinculación + tools de misiones + prompt de arranque a Muse | arquitectura M1-M2 |
| R5 | Integrar el workflow del squad (survey → análisis → bóveda). **Resuelto:** el squad es `/chamba` (pasos 0-2: captura + fugas + benchmark + gancho); contrato y mapeo fugas→gaps en `SoftvibesSites/playbook-mvp/PLAN_TEMPLATES_NICHOS.md` §4 | plan de templates T1/T4 |
| R6 | Loop completo E2E con tu cuenta real (survey → Muse → misión → verificación) | R2-R5 |

**Pendientes que te tocan:** (1) contarme el workflow del squad de análisis y marketing para definir su contrato de salida; (2) validar los nombres/copy de las 16 misiones; (3) confirmar que M-CON-1 (vincular Muse+MCP) viva en nivel 2 como lo puse, o si la quieres como cierre del nivel 1.
