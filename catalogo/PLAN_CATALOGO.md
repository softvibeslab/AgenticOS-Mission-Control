# Plan — Catálogo AgenticOS: casos de uso, plantillas, workflows, gaps y activos

Fecha: 2026-12-05 · Estado: propuesta para ratificar por Roger
Cumple: SPEC-09 (catálogo normativo versionado + ranking reproducible) y MVP-07 (las 4 tarjetas, "la cereza").

---

## 1. Qué es este repositorio

Una sola fuente de verdad, versionada, con **todo lo que un miembro de AgenticOS puede aplicar hoy** según su nivel de conciencia de IA. Cada pieza es una **ficha** (un archivo markdown con frontmatter) que se exporta como JSON para alimentar tres superficies:

1. **La App** → Marketplace (Templates / Integraciones / Gaps / Activos) y las misiones de los Mundos de aprendizaje.
2. **Hermes** → la herramienta `mis_casos_de_uso` (las 4 tarjetas) rankea sobre este catálogo, nunca inventa.
3. **Muse** → cada ficha incluye el prompt/skill listo para pegar en el Muse del usuario (vía Composio para las apps conectadas).

Regla SPEC-09 que gobierna todo: **nunca recomendar una automatización sin accesos** — toda ficha con integraciones lleva su `alternativa_sin_conexion` (versión manual o de datos pegados).

## 2. Los 4 niveles (taxonomía de la app)

| # | Nivel (app) | Pirámide Rouhiainen | Qué puede ejecutar | Integraciones típicas |
|---|---|---|---|---|
| 1 | **Curioso** | Usuario puntual (90%) | Prompts con plantilla; lectura de 0–1 fuente | ninguna o solo lectura |
| 2 | **Con contexto** | Asistente personalizado (9%) | Muse con su contexto; 1–3 apps, lectura + escritura simple | Gmail, Calendar, Sheets, Docs |
| 3 | **Autónomo** | Agentes autónomos (<1%) | Flujos que corren sin él: triggers, crons, multi-paso | + WhatsApp/2Chat, Notion, Canva, Firecrawl, Maps |
| 4 | **Ecosistema** | Multiagente (0.01%) | Varios agentes coordinados sosteniendo un proceso; white-label para clientes | todas + CRM/pagos (HubSpot, Stripe, Calendly) |

Nota pendiente (spec §9.4): los nombres internos propuestos eran Explorador/Operador/Delegador/Orquestador; la app usa Curioso/Con contexto/Autónomo/Ecosistema. **Ratificar uno solo** y mapearlo en `niveles/NIVELES.md`.

## 3. Tipos de ficha (= categorías del Marketplace)

| Tipo | Qué es | Ejemplo del mockup |
|---|---|---|
| `plantilla` | Prompt/documento listo para usar en Muse, sin conexiones obligatorias | "Generador de Propuestas desde Minutas" (Free·Comunidad) |
| `workflow` | Automatización con integraciones Composio, pasos y trigger definidos | "Sincronización Automática Google Workspace" (Premium) |
| `integracion` | Conector empaquetado: auth + herramientas + primer caso | "Conector WhatsApp Business + CRM" (Premium) |
| `gap` | Hueco detectable entre lo que el usuario hace a mano y lo que podría delegar; cada gap apunta a las fichas que lo cierran | "Respondes WhatsApp manualmente >1 h/día" |
| `caso_exito` | Historia real de un miembro aplicando una ficha, con métricas | "Lucía ahorró 5 h/sem con el digest diario" |
| `activo` | Entregable digital reutilizable: checklist, worksheet, dashboard, kit | Worksheet "Los 3 niveles de IA" |

## 4. Esquema de ficha (frontmatter obligatorio)

```yaml
id: wf-n3-004                 # tipo-nivel-correlativo
tipo: workflow                # plantilla|workflow|integracion|gap|caso_exito|activo
nombre: Digest diario 7am
nivel: 3                      # 1=Curioso 2=Con contexto 3=Autónomo 4=Ecosistema
mundo: comunicacion           # mundo del juego al que pertenece la misión
problema: >                   # en lenguaje del usuario, 1 frase
  Empiezas el día abriendo correo, WhatsApp y calendario por separado.
resultado: Un solo resumen con prioridades, cada mañana, sin pedirlo.
tiempo_valor: 20 min de setup → ahorra ~45 min/día
apps: [gmail, googlecalendar, whatsapp]          # slugs Composio
herramientas: [GMAIL_FETCH_EMAILS, GOOGLECALENDAR_EVENTS_LIST]  # tools Composio exactas
requisitos: [gmail conectado, calendar conectado]
alternativa_sin_conexion: >   # regla SPEC-09, obligatoria si apps ≠ []
  Pega tus últimos 10 correos y tu agenda; el prompt genera el mismo digest.
canal: [muse, hermes, app]    # dónde se ejecuta/entrega
plan: premium                 # free_comunidad | premium
mision: m-con-002             # id de misión si la ficha es parte de una
metricas_exito: [digest recibido 5 días seguidos, usuario reporta ahorro]
version: 1.0.0
estado: borrador              # borrador | revisado | publicado
```

Cuerpo de la ficha: **Pasos** (numerados, con captura o comando Composio por paso), **Prompt/skill para Muse** (bloque listo para copiar), **Cómo lo verifica Hermes** (declarado / con artefacto / verificado, según SPEC-08) y **Siguiente ficha sugerida** (la escalera al siguiente nivel).

## 5. Estructura de carpetas

```
catalogo/
├── PLAN_CATALOGO.md          # este documento
├── CATALOGO.md               # índice generado (no editar a mano)
├── esquema/
│   └── ficha.schema.json     # validación del frontmatter
├── niveles/NIVELES.md        # rúbrica nivel ↔ diagnóstico (una sola, versionada — corrige el choque 0-7 vs 0-8)
├── integraciones/            # 1 ficha por app Composio: auth, tools clave, límites
│   ├── gmail.md
│   ├── whatsapp.md
│   └── ...
├── fichas/
│   ├── n1-curioso/
│   ├── n2-con-contexto/
│   ├── n3-autonomo/
│   └── n4-ecosistema/
├── gaps/                     # fichas tipo gap (transversales a niveles)
├── casos-exito/
├── activos/
└── scripts/
    └── build_catalogo.py     # valida esquema → genera CATALOGO.md + catalogo.json (app/Hermes)
```

`catalogo.json` es el contrato de datos: la app lo consume para el Marketplace y los mundos; Hermes lo carga para rankear las 4 tarjetas. Mismo patrón que ya usas en cerebros (contrato de datos + build).

## 6. Catálogo semilla (40 fichas, solo con apps YA conectadas en tu Muse)

### Nivel 1 — Curioso (plantillas; 0–1 conexión, pura victoria rápida)

| id | Ficha | Apps | Valor |
|---|---|---|---|
| pl-n1-001 | Resumen diario de correos (el caso insignia del spec) | gmail (o pegar) | Tu primera delegación real en 10 min |
| pl-n1-002 | Mi agenda explicada: briefing del día con prioridades | googlecalendar | Deja de abrir el calendario 20 veces |
| pl-n1-003 | Investiga a tu competencia en 15 min | tavily/serpapi | Informe con fuentes, sin tabs infinitas |
| pl-n1-004 | De video de YouTube a apuntes accionables | youtube | Aprende 3× más rápido |
| pl-n1-005 | Tu ficha de contexto (los 8 apartados del pilar) | googledocs | El documento que hace que la IA te conozca |
| pl-n1-006 | Clasificador de ideas sueltas → Google Tasks | googletasks | Vacía tu cabeza en 5 min |
| pl-n1-007 | Respuestas con tu tono: banco de 10 respuestas tipo | — | Nunca más responder desde cero |
| ac-n1-001 | Worksheet "¿En qué nivel de IA estás?" (activo) | — | Autodiagnóstico provisional, alimenta MVP-04 |

### Nivel 2 — Con contexto (asistente personalizado; 1–3 apps, lectura+escritura)

| id | Ficha | Apps | Valor |
|---|---|---|---|
| wf-n2-001 | **Bandeja unificada: correo + WhatsApp + IG** (la misión activa del mockup) | gmail, 2chat/whatsapp | Un solo lugar para todo lo que te escriben |
| wf-n2-002 | Inbox cero asistido: etiquetas + borradores con tu tono | gmail | 1 h/día recuperada |
| pl-n2-003 | **Generador de propuestas desde minutas** (ya en mockup, Free) | googledocs, drive | De reunión a propuesta en 10 min |
| wf-n2-004 | CRM de arranque en Sheets: leads desde correo | gmail, googlesheets | Deja de perder prospectos |
| wf-n2-005 | Agenda inteligente: Calendar + Tasks → plan Eisenhower del día | googlecalendar, googletasks | El insumo del podcast personal (SPEC-10) |
| wf-n2-006 | **Asistente de análisis de presencia digital** (ya en mockup, Free) | firecrawl, serpapi, googlemaps | 5 mejoras priorizadas vs tu competencia |
| wf-n2-007 | Banco de contenido en Notion → borradores de posts con tu voz | notion | Nunca más "no sé qué publicar" |
| wf-n2-008 | Minuta automática: notas de reunión → Doc ordenado + acuerdos | googledocs, googlecalendar | Cada reunión deja rastro |
| wf-n2-009 | Investigación de cliente antes de la llamada | tavily, firecrawl, gmail | Llega a cada call sabiendo todo |
| wf-n2-010 | Moodboard exprés para pitch | canva, figma | De idea a visual en 20 min |

### Nivel 3 — Autónomo (corre sin ti: triggers, crons, multi-paso)

| id | Ficha | Apps | Valor |
|---|---|---|---|
| wf-n3-001 | Digest diario 7am (correo+agenda+pendientes → mensaje/podcast) | gmail, googlecalendar, googletasks, whatsapp | El día llega resumido antes del café |
| wf-n3-002 | **Conector WhatsApp Business + CRM** (ya en mockup, Premium) | 2chat/whatsapp, googlesheets | Califica prospectos y registra seguimientos solo |
| wf-n3-003 | Radar de clientes: prospección semanal por zona | googlemaps, firecrawl, googlesheets | 20 prospectos calificados cada lunes |
| wf-n3-004 | Publicador de contenido: Notion → Canva → redes | notion, canva, postiz | Tu parrilla sale sola |
| wf-n3-005 | Cobranza amable: pendientes de pago → recordatorios | googlesheets, gmail, whatsapp | Cobra sin incomodarte |
| wf-n3-006 | Monitor de marca y competencia con alertas | tavily, whatsapp | Te enteras antes que nadie |
| wf-n3-007 | Onboarding de cliente nuevo: carpeta + contrato + kickoff + bienvenida | drive, googledocs, googlecalendar, gmail | De "sí acepto" a proyecto andando en 5 min |
| wf-n3-008 | **Sincronización Google Workspace** (ya en mockup, Premium) | drive, googlecalendar, gmail | Archivos organizados y citas agendadas sin tocar nada |
| wf-n3-009 | Reporte semanal del negocio: Sheets → Doc → correo al dueño | googlesheets, googledocs, gmail | Números claros cada viernes |
| wf-n3-010 | Clipping de video: YouTube largo → guiones de clips | youtube, notion | Reusa cada video 5 veces |

### Nivel 4 — Ecosistema (multiagente; procesos completos; white-label)

| id | Ficha | Apps | Valor |
|---|---|---|---|
| ec-n4-001 | Departamento de contenido: investigador + redactor + diseñador + publicador + analista | tavily, notion, canva, postiz, googlesheets | Contenido como sistema, no como esfuerzo |
| ec-n4-002 | Máquina de ventas: prospección → enriquecimiento → outreach → CRM → agenda → propuesta | googlemaps, firecrawl, gmail, whatsapp, googlesheets, googlecalendar | El pipeline completo, de punta a punta |
| ec-n4-003 | Soporte 24/7 con escalamiento humano: WhatsApp + bóveda Hermes | 2chat, hermes | Respuestas con TU conocimiento, no genéricas |
| ec-n4-004 | Back-office automático: facturación + cobranza + reportes | googlesheets, googledocs, gmail, whatsapp | La administración deja de ser tu cuello de botella |
| ec-n4-005 | Fábrica white-label: replica cualquier flujo n3 para TUS clientes | (todas) | El nivel "departamento IA" del nicho — tu nuevo producto |
| ec-n4-006 | Torre de control: dashboard semanal de todos tus agentes | googlesheets, gmail | Supervisas, no operas |

### Gaps (detección → recomendación; alimentan el diagnóstico y el ranking)

| id | Gap detectable | Cierra con |
|---|---|---|
| gap-001 | Respondes WhatsApp a mano >1 h/día | wf-n2-001 → wf-n3-002 |
| gap-002 | Tu agenda vive en tu cabeza | pl-n1-002 → wf-n2-005 |
| gap-003 | Prospectas solo cuando no tienes clientes (montaña rusa) | wf-n3-003 → ec-n4-002 |
| gap-004 | Publicas contenido "cuando hay tiempo" | wf-n2-007 → wf-n3-004 |
| gap-005 | No sabes qué dicen de ti ni de tu competencia | wf-n2-006 → wf-n3-006 |
| gap-006 | Cada cliente nuevo te cuesta 3 h de papeleo | wf-n3-007 |
| gap-007 | La IA no te conoce: repites tu contexto en cada chat | pl-n1-005 → bóveda Hermes |

Cada gap lleva su `regla_deteccion` (señales del grafo/entrevista que lo disparan) — así el ranking de las 4 tarjetas es **reproducible**, como exige SPEC-09: ≥2 fichas contra tareas que quitan tiempo + 1 del nivel actual o siguiente + 1 victoria rápida.

## 7. Integraciones: conectadas hoy vs siguientes

**Ya activas en Muse (19)** — cubren el 100% del catálogo semilla: Gmail, Calendar, Sheets, Docs, Drive, Tasks, Notion, GitHub, YouTube, WhatsApp Business, 2Chat, Canva, Figma, Tavily, SerpApi, Firecrawl, Browserbase, Google Maps, Ngrok.

**Siguientes a conectar (por demanda del catálogo, no antes):**
1. **Postiz** (publicación en redes) — desbloquea wf-n3-004 y ec-n4-001.
2. **Calendly o Cal** — agendamiento self-service para ec-n4-002.
3. **Stripe** — cobros reales en wf-n3-005 / ec-n4-004.
4. **HubSpot o Attio** — cuando el CRM en Sheets se quede corto (upgrade natural n3→n4).
5. **Slack/Telegram** — canal de notificación alterno a WhatsApp.

## 8. Fases de ejecución

**Fase 0 — Ratificar (Roger, 30 min):** nombres de niveles, tipos de ficha, esquema §4 y el semilla §6. Esto desbloquea también la decisión abierta §9.4 del spec de la app.

**Fase 1 — Fundación (1–2 días):** crear estructura §5, `ficha.schema.json`, `NIVELES.md` (rúbrica única) y las 19 fichas de `integraciones/`. Escribir las **12 fichas prioritarias** (las 8 de n1 + las 3 del mockup + wf-n3-001) completas, con prompt de Muse probado en vivo con tus conexiones Composio reales.

**Fase 2 — Catálogo completo (3–5 días):** las 40 fichas del semilla + 7 gaps, cada una validada ejecutándola una vez (regla de Hermes: declarado ≠ verificado). `build_catalogo.py` genera `CATALOGO.md` + `catalogo.json`.

**Fase 3 — Conexión a las 3 superficies (1 semana):**
- **App**: Marketplace lee `catalogo.json` (reemplaza los 4 ítems hardcodeados del mockup); cada mundo mapea sus misiones a fichas (`mision` ↔ ficha).
- **Hermes**: `mis_casos_de_uso` rankea sobre `catalogo.json` con las reglas de gaps — cierra MVP-07.
- **Muse**: los prompts de cada ficha se empaquetan como skills entregables (documento de instrucciones, según SPEC-07: skill ≠ código instalado).

**Fase 4 — Vivo (continuo):** casos de éxito reales de miembros (con métricas y permiso), tropicalización por nicho (variantes de ficha: coach, agencia, e-commerce, consultorio), y pipeline de contribución comunidad → revisión → publicado. Versionado semántico del catálogo en cada release.

## 9. Riesgos y reglas heredadas del spec

- **No prometer automatización sin accesos** → `alternativa_sin_conexion` obligatoria.
- **No inventar casos** → si el grafo no tiene evidencia para rankear, las tarjetas quedan "pendiente", nunca simuladas.
- **Skill entregada = documento**, no código que se autoejecuta en cualquier Muse (SPEC-07).
- **Progreso verificable**: cada ficha define su artefacto de éxito; "lo hice" sin artefacto cuenta como declarado.
- **Privacidad**: las fichas nunca piden claves; toda conexión va por OAuth de Composio del propio usuario.
