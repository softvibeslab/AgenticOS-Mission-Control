# Plan y propuestas · Rediseño de agenticos.club + página de la app

> 5-dic-2026 · Basado en deep research de 3 frentes: diseño (Awwwards, Muzli, Mobbin, Apple Design Awards, tendencias AI 2026), UX/conversión (benchmarks Skool, webinars, waitlists, mercado PyME México) y barrido completo del ecosistema local (marketing, catálogo, App, SoftvibesSites).
> Mockups navegables en esta carpeta: `mockup-a-mission-control.html` · `mockup-b-desktop.html` · `mockup-app-quest.html`

---

## 1 · Resumen ejecutivo

El sitio actual ya es honesto y está bien construido, pero **vende el producto (cerebro + experto) antes que el camino**, usa los nombres viejos de los niveles y no proyecta nada del trabajo nuevo: ni el catálogo de 41 fichas, ni las 16 misiones, ni la app que ya está viva en `agenticapp.softvibes.cloud`.

El hallazgo central de la investigación de mercado: la barrera #1 de tu audiencia **no es que la IA sea difícil, es "ya uso ChatGPT y no sé qué sigue"** (62% de PyMEs no conoce casos de uso relevantes; solo 3% aprovecha la IA a fondo — SAP/Alegra/AWS 2025). Y el gap competitivo: las comunidades hispanas de Skool venden **cursos sueltos de herramientas**; nadie vende **un camino por niveles medible, con app propia**. Ese es exactamente tu activo.

**La tesis del rediseño: dejar de vender "un producto de IA" y vender la escalera.**
«ChatGPT es el nivel 1 de 4. Te enseñamos los otros tres.»

Dos propuestas para agenticos.club + una página nueva para la app:

| | Concepto | Riesgo/esfuerzo | Para qué sirve |
|---|---|---|---|
| **A · Mission Control** | Evolución premium tipo Linear/Vercel: el sitio muestra agentes trabajando en vivo, la escalera de niveles es la columna vertebral | Bajo · 2–3 días | Conversión y seriedad; lista antes del taller del 15-dic |
| **B · AgenticOS Desktop** | El sitio ES un sistema operativo: escritorio, ventanas, dock. El nombre lo pide | Alto · 1–2 semanas | Diferenciación radical, material de Awwwards, demo de capacidad |
| **App · Quest Board** | `/app`: Centro de Mando Personal con misiones, niveles y acceso anticipado por tandas + CTA a la comunidad | Medio · 1–2 días | Lista de acceso anticipado + alimentar la comunidad Skool |

Recomendación: **lanzar A antes del 15-dic** (es compatible con todo lo ya desplegado: formulario PHP, píxel, .htaccess) y construir B como evolución post-taller, reutilizando las secciones de A como contenido de las "ventanas".

---

## 2 · Lo que dijo la investigación (síntesis)

### Diseño (Awwwards / Muzli / Mobbin / Apple Design Awards / tendencias 2026)

- **Lo que gana en "app style" es el sitio que se comporta como software** (interfaces tipo OS como PouyaOS, mapas interactivos, demos vivas), no el sitio con screenshots estáticos.
- Patrones aplicables: hero que ES el producto (caja "pruébalo" tipo Lovable/Cursor), diagramas vivos con datos animados (Vercel), captura real del producto como protagonista (Linear/Raycast), escalera de niveles visible con candados (Duolingo), cuadrícula de insignias con bloqueadas + modal de desbloqueo (stoic., Opal en Mobbin), datos como espectáculo (Tide Guide, ADA 2026).
- **Quemado en 2026, prohibido en este proyecto:** gradiente morado→cian (la firma del "hecho con IA"), glassmorphism con glow por todos lados, bento de 6 tarjetas iguales, texto con gradiente, rebote en animaciones, 3D pesado que mata el LCP, mecánicas de culpa tipo racha perdida.
- Apple Design Awards 2026: gana la **personalidad fuerte con un solo concepto lúdico** (grug) y la **visualización de datos pulida** (Tide Guide). Los dashboards oscuros genéricos no ganan.

### UX y mercado

- **Un solo CTA dominante por página.** Hoy el hero compite entre comunidad y taller. Jerarquía correcta: taller primero (tiene fecha), comunidad segundo, app en su propia página.
- CTA en primera persona y de resultado: «Aparto mi lugar», «Quiero mi acceso anticipado».
- **Prueba social con 4 miembros, sin inventar:** el fundador ES la prueba (trayectoria Softvibes verificable) + framing de fundadores («únete a los primeros miembros fundadores que están moldeando AgenticOS») + prueba de artefactos (mostrar la app, el catálogo y el cerebro reales) + datos prestados («62% de las PyMEs no sabe por dónde empezar — SAP/Alegra 2025»).
- **Transparencia de etapa como táctica:** un bloque «Dónde estamos hoy» (comunidad abierta · taller 15-dic · app en piloto) desarma al escéptico anti-gurú y vuelve creíble el resto de la página.
- Show-up del taller: botón «Agregar a calendario» en la página de gracias (2× asistencia según Livestorm) + cadencia de WhatsApp. Meta: 55%+ (promedio industria 40–48%).
- Accesibilidad con la paleta: **texto negro sobre botón verde, nunca blanco sobre verde**; verde solo en acentos y CTAs (regla 70·20·10 del brandbook, que ya cumples); cuerpo de texto en blanco-hueso; `prefers-reduced-motion` respetado; LCP ≤2.5 s.
- Benchmarks para medir: registro al taller 20–40% tráfico tibio · waitlist app 10–20% visitante→correo · si el clic→unión en Skool cae bajo 20%, la fricción está en la página About de Skool, no en tu landing.

### Ecosistema local (lo que el sitio nuevo debe reflejar)

- **Niveles vigentes (ratificados 5-dic, `catalogo/niveles/NIVELES.md`): Curioso → Con contexto → Autónomo → Ecosistema.** El sitio actual dice Entender/Aplicar/Orquestar/Depto. de IA: hay que migrarlo.
- Catálogo: 34 fichas + 7 gaps en 6 mundos; misiones 3+4+4+5; criterios de ascenso verificables («un flujo corre ≥5 días sin que tú lo dispares»). Los **7 gaps son los dolores listos como copy** («Respondes WhatsApp a mano más de 1 hora al día», «La IA no te conoce — repites tu contexto en cada chat»…).
- App real y viva: Next.js 16 + Tailwind v4 en `agenticapp.softvibes.cloud`, con login, entrevista «Cuéntame tu proyecto», Playground v1 y pantallas listas para mockups (`App/entregables/Stitch_App_principal_2026-12-04/`, `App/design/*/screen.png`).
- Paleta vigente (Brand Book v1, ya en `site/assets.css`): negro `#070B0B`, grafito `#111817`, acero `#25302E`, niebla `#8E9C98`, blanco `#F5F7F4`, **verde `#2EF59B`**, menta `#82E596`, cristal `#C3F7E6`, esmeralda `#0B7A4B`, bosque `#0E3B2A`. Inter Tight 900 display + Inter texto + JetBrains Mono para estados de agente (la app ya la usa).
- Arco narrativo citable (ficha ec-n4-006): **«Curioso pregunta → Con contexto delega tareas → Autónomo delega flujos → Ecosistema gobierna.»**

---

## 3 · Decisiones de base (aplican a las tres piezas)

1. **Niveles:** usar Curioso → Con contexto → Autónomo → Ecosistema en todo el sitio. Es el único juego de nombres ratificado.
2. **Lema:** hero de marca con «Menos prompts, más sistemas» (tagline oficial); «Personas + IA, creando juntas» queda para la app (ya es su H1). Eliminar la tercera variante.
3. **Jerarquía de CTA:** `/` → taller (primario) + comunidad (secundario) · `/taller` → solo registro · `/app` → acceso anticipado (primario) + comunidad (secundario).
4. **Comunidad:** el CTA apunta a https://www.skool.com/emprendedores-con-ia-6640/about (verificado: es la comunidad "AgenticOS", gratuita, Chris admin). ⚠️ El `.htaccess` actual redirige `/comunidad` a `skool.com/agenticos` — **verificar que ese slug llegue a la misma comunidad; si no, corregir la redirección.**
5. **Reglas anti-humo (de la estrategia maestra):** cero testimonios/contadores/escasez falsos, cero promesas de ingresos, etiquetar la app como «Acceso anticipado · piloto» en todo el sitio, y quitar del FAQ el curso gratis de avatar (tiene 0 módulos).
6. **Stack:** HTML estático + `assets.css` evolucionado + el mismo `registro.php`, píxel 967875526176150 y `.htaccess`. Sin frameworks: es lo que exige el LCP ≤2.5 s y lo que ya sabe desplegar `hosting_deploy`.
7. **DESIGN.md antes de generar:** las reglas anti-slop quedan escritas (un solo acento verde, un gradiente máximo por página, nada de morado, nada de glow generalizado) para que cualquier agente que toque el sitio las respete.

---

## 4 · Propuesta A — «Mission Control»

**Concepto:** agenticos.club como el centro de mando de un equipo de agentes que ya está trabajando. No ilustraciones: el producto en vivo. Evolución directa del sitio actual — mismo ADN, tres vueltas de tuerca: demo viva en el hero, la escalera como columna vertebral, y el ecosistema completo (catálogo + app + comunidad) proyectado.

**Dirección visual:** dark premium tipo Linear/Raycast con la paleta vigente. Fondo `#070B0B`, tarjetas cristal (ya existen en `assets.css`), verde `#2EF59B` SOLO en CTA, estados activos y nodos (≤10% de la superficie). Inter Tight 900 con tracking negativo para display; **JetBrains Mono para todo lo que "dice" un agente** (estados, logs, resultados) — ese contraste sans/mono es lo que hace que el producto se sienta real. Motion: líneas que se dibujan, nodos que se encienden, números que cuentan; easing suave, nada de rebote; todo desactivable con `prefers-reduced-motion`.

**Mapa de secciones (copy listo para usar):**

| # | Sección | Contenido | Fuente |
|---|---|---|---|
| 1 | **Hero** | Kicker: `AGENTICOS BY SOFTVIBES · CANCÚN, MX`. H1: **«De usar ChatGPT a dirigir tu propio equipo de IA.»** Sub: «Sin programar. Con tu conocimiento, tus reglas y tu aprobación. Para dueños de negocio y profesionales en México y LATAM.» CTA 1: **«Aparto mi lugar · taller gratis 15 dic»** · CTA 2 (fantasma): «Conocer la comunidad». A la derecha: **panel de agentes en vivo** — 3 filas tipo terminal (Resumen diario de correos ▸ listo 7:00am · Radar de clientes ▸ 2 prospectos nuevos · Reporte semanal ▸ esperando tu aprobación ✋). La última fila es la regla de oro hecha interfaz. | Ángulos A2/A5; catálogo N3 |
| 2 | **El problema, con nombre** | «Ya usas ChatGPT. ¿Y ahora qué?» + dato prestado: «El 62% de las PyMEs no sabe por dónde empezar con IA (SAP/Alegra 2025). No es falta de herramientas: es falta de camino.» | Research UX |
| 3 | **La escalera** (columna vertebral) | «ChatGPT es el nivel 1 de 4.» Los 4 niveles como escalera interactiva con el arco: **Curioso pregunta → Con contexto delega tareas → Autónomo delega flujos → Ecosistema gobierna.** Cada nivel: qué sabes hacer al terminarlo (en lenguaje de negocio) + su criterio verificable («subes cuando un flujo corre 5 días sin que tú lo dispares»). Nivel actual iluminado en verde, siguientes con candado sutil. | NIVELES.md |
| 4 | **¿Te suena?** (los 7 gaps) | Grid de 7 tarjetas-dolor del catálogo («Respondes WhatsApp a mano más de 1 hora al día»…) y al voltear/expandir: la ficha que lo cierra y su `tiempo_valor` («10 min de setup → ~30 min/día»). CTA: «Este es mi caso → taller». | catalogo/gaps/ |
| 5 | **El producto (prueba real)** | Se conserva del sitio actual: cerebro 3D con +280 notas, experto que cita fuentes, 01/02/03. Reemplazar captura si hay demo V1 grabada. | site actual |
| 6 | **La regla de oro** | «Leen y proponen. Lo sensible lo apruebas tú.» — se queda, es el diferenciador anti-humo. | site actual |
| 7 | **La app** (teaser) | «Tu centro de mando personal» + captura real A01 + etiqueta `ACCESO ANTICIPADO · PILOTO`. CTA → `/app`. | App/entregables |
| 8 | **Dónde estamos hoy** | Transparencia de etapa: ✅ comunidad abierta (gratis, miembros fundadores) · ✅ taller 15-dic · 🔄 app en piloto por tandas · 🔜 cohorte fundadora (si se aprueba la oferta). Sin cifras infladas. | Research UX |
| 9 | **Fundadores** | Roger (agentes en producción en Softvibes Lab) + Chris (15 años formando equipos de ventas en Cancún). **Pendiente de ti: fotos reales y video de 60–90 s** — es la pieza de mayor conversión para comunidad nueva. | marketing |
| 10 | **Próximo taller** | Fecha/hora/zona, 3 promesas, countdown honesto → `/taller`. | site actual |
| 11 | **FAQ de objeciones** (técnica de reversión) | «No sé programar» → «Si sabes escribirle a ChatGPT, sabes lo suficiente para el nivel Curioso.» · «No tengo tiempo» → «Misiones de 15 minutos. El punto es que la IA te devuelva horas.» · «Ya uso ChatGPT y me basta» → «Perfecto: ese es el nivel 1 de 4.» · «¿Otro gurú de IA?» → sin contraataque: etapa transparente, gratis hoy, caras reales, cero promesas de dinero. ❌ Quitar el curso de avatar del FAQ. | Research UX |
| 12 | In English + footer | Se conservan. | site actual |

**Sticky CTA móvil** («Taller gratis · 15 dic») tras pasar el hero.

---

## 5 · Propuesta B — «AgenticOS Desktop»

**Concepto:** si el producto se llama Agentic**OS**, el sitio es el OS. La página es un escritorio: barra de menú arriba, **ventanas** como secciones y un **dock** abajo como navegación. El visitante no "lee una landing": entra a tu sistema operativo y ve a los agentes trabajar. Es la apuesta Awwwards (patrón ganador 2026: interfaz-como-OS tipo PouyaOS) y a la vez una demo de capacidad: «esto lo construyó el mismo equipo que te va a enseñar».

**Dirección visual:** mismo brand (negro/verde/cristal) pero con vocabulario de OS: barra de menú con reloj real, ventanas `#111817` con barra de título, traffic-lights en verde/menta/cristal, tipografía mono para todo contenido "de sistema". Verde = foco de ventana activa y cursor. Un solo fondo: la retícula de 44px que ya existe en `assets.css` como "wallpaper".

**Composición:**

1. **Barra de menú:** ` AgenticOS ▾ · Agentes · Catálogo · Comunidad · ⏻` + reloj en vivo CDMX (guiño al taller 19:00).
2. **Ventana 1 · `bienvenida.md`** (foco inicial): el H1 y los CTA dentro de una ventana de editor. «Menos prompts, más sistemas.»
3. **Ventana 2 · `agentes — en ejecución`**: terminal con log animado (líneas que aparecen cada 2 s): `07:00 resumen-correos ✓ enviado · 09:14 radar-clientes → 2 prospectos · 11:02 reporte-semanal ⏸ esperando aprobación de Roger`. La regla de oro como evento del sistema.
4. **Ventana 3 · `tu-nivel`**: el diagnóstico como app de sistema — las 4 opciones de nivel como radio buttons de OS; al elegir, muestra la ruta y las misiones de ese nivel (datos de `misiones.json`).
5. **Ventana 4 · `catálogo`**: finder/grid con fichas reales por mundo (covers SVG ya existentes), las Premium con candado.
6. **Ventana 5 · `app — piloto`**: la pantalla A01 real dentro de un marco de ventana, botón «Pedir acceso anticipado».
7. **Dock:** Taller (con badge «15»), Comunidad (Skool), App, Catálogo, WhatsApp. Hover con magnificación suave.
8. Al hacer scroll las ventanas se apilan/enfocan en secuencia (scroll-driven, CSS `animation-timeline` con fallback estático). **Modo estático completo para `prefers-reduced-motion` y móvil**: en pantallas chicas las ventanas se vuelven tarjetas apiladas normales — el truco del OS es solo desktop.

**Riesgos y mitigación:** peso de carga (nada de 3D ni librerías: solo CSS + ~150 líneas de JS vanilla), SEO (el contenido sigue siendo HTML semántico dentro de las ventanas), y novelty que distrae de la conversión (el dock siempre muestra «Taller» con badge; sticky CTA en móvil). Por eso B es post-taller: no conviene estrenar un experimento 10 días antes de tu evento.

---

## 6 · Página de la app — «Quest Board» (`agenticos.club/app`)

**Objetivo:** lista de acceso anticipado (primario) + comunidad Skool (secundario). La app NUNCA se presenta como disponible: `ACCESO ANTICIPADO · PILOTO` visible siempre.

**Concepto:** la página se lee como un tablero de misiones. Gamificación honesta del plan real: aquí **el progreso son misiones verificadas, no XP vacío** (PLAN_MISIONES.md prohíbe las barras ficticias — y eso mismo es un claim de marketing: «Aquí no hay barras infladas: subes de nivel cuando tu flujo corre solo 5 días»).

**Mapa de secciones:**

1. **Hero:** Kicker `LA APP DE AGENTICOS · ACCESO ANTICIPADO`. H1: **«Personas + IA, creando juntas.»** Sub: «Tu centro de mando personal: una bóveda privada con tu contexto, misiones basadas en tu negocio real y un asistente que te conoce.» A la derecha, mockup móvil real (A01). Campo de correo + CTA: **«Quiero mi acceso anticipado»**. Microcopy: «Abrimos por tandas pequeñas para acompañar a cada persona. Sin spam; solo tu invitación.» (escasez honesta tipo Linear: la limitación real convertida en exclusividad).
2. **Los 3 pilares** (copy ya escrito en `App/web/src/app/page.tsx`): Tu bóveda privada · Tu ruta por niveles («Avanza de Curioso a Ecosistema con misiones prácticas basadas en tu propio trabajo») · Tu asistente, conectado.
3. **El tablero de misiones:** muestra de 4 misiones reales de `misiones.json` (Descubre tu nivel → Que la IA te conozca → Tu primera victoria → Enciende tu sistema) como tarjetas de quest con estados `Declarado / Con evidencia / Verificado`. Las de niveles superiores, con candado y teaser («Torre de control — supervisas, no operas»).
4. **Insignias de nivel:** los 4 niveles como medallas — la del Curioso encendida, las otras 3 bloqueadas en gris con su criterio de desbloqueo real debajo (patrón Mobbin: cuadrícula con bloqueadas visibles).
5. **Tu podcast personal:** tarjeta de audio con player (estados reales: generando / listo / descargar). «Un episodio de 3–5 min sobre TU negocio, no un curso genérico.»
6. **Cómo funciona (4 pasos):** Cuéntame tu proyecto → Elige una tarea útil → Configura tu asistente → Prueba y registra.
7. **Datos bajo tu control:** bloque de privacidad (exportar, borrar, nada se ejecuta sin permiso) — ya escrito en la portada de la app.
8. **Puente a la comunidad (CTA secundario):** «¿No quieres esperar la tanda? La comunidad ya está abierta. Las misiones nacen ahí, con acompañamiento en vivo.» → **«Entrar a la comunidad (gratis) →»** https://www.skool.com/emprendedores-con-ia-6640/about
9. **FAQ corto:** ¿cuándo me llega el acceso? (por tandas, te avisamos por correo) · ¿cuánto cuesta? (el piloto es gratuito; los planes se anunciarán — sin inventar precios) · ¿necesito la comunidad? (no, pero es donde está el acompañamiento).

**Confirmación post-registro:** posición en la lista + botón a la comunidad + agregar al calendario del taller si aún no pasa. (Mecánica de referidos «sube de lugar invitando» = fase 2, requiere backend; la app Next.js puede alojarla después.)

**Dirección visual:** mismo brand oscuro para no fragmentar la marca, pero con los componentes de quest (medallas, sellos de verificación, tarjetas de misión con borde esmeralda). El informe de diseño sugería un contrapunto claro tipo papel; queda descartado por consistencia — si algún día la app adopta modo claro, se revisa.

---

## 7 · Plan de implementación

| Fase | Qué | Esfuerzo | Cuándo |
|---|---|---|---|
| 0 | Decidir propuesta (ver §9) y escribir `DESIGN.md` del sitio con las reglas anti-slop | 1 h | ya |
| 1 | **Propuesta A en `site/`**: nuevo index con niveles vigentes, gaps, teaser de app, FAQ corregido. Conservar `/taller`, `registro.php`, píxel, `.htaccess` | 2–3 días | antes del 10-dic |
| 2 | **`/app` (Quest Board)** + alta del correo de acceso anticipado (mismo `registro.php` adaptado o lista en la app Next.js) | 1–2 días | antes del 12-dic |
| 3 | QC: formulario, píxel (Lead), redirección `/comunidad` → URL Skool correcta, móvil, LCP ≤2.5 s, contraste AA, reduced-motion | ½ día | 12–13 dic |
| 4 | Deploy con `hosting_deploy` (⚠️ respaldar antes `taller/_datos/registros.csv` a `skool_agency/cerebros/_secrets/agenticos_registros/`) | 1 h | 13-dic |
| 5 | Añadir «Agregar a calendario» en `/taller/gracias` (palanca #1 de show-up) | 1 h | con fase 1 |
| 6 | **Propuesta B** como evolución: construir el shell de OS y meter dentro las secciones de A | 1–2 sem | enero, post-taller |
| 7 | Fase 2 de `/app`: contador honesto de lista, referidos, dominio `app.agenticos.club` | — | con el piloto |

**Métricas de éxito:** registro al taller ≥25% tráfico tibio · show-up ≥55% · waitlist app ≥10% · clic→unión Skool ≥20%.

---

## 8 · Qué necesito de ti (bloqueadores reales)

1. **Elegir propuesta** para el 15-dic (mi recomendación: A ahora, B en enero).
2. **Fotos reales y video de 60–90 s** tuyo y de Chris — la prueba social #1 con comunidad de 4 miembros.
3. **Confirmar el slug de Skool:** ¿`skool.com/agenticos` y `emprendedores-con-ia-6640` son la misma comunidad? El CTA debe apuntar a la que esté viva.
4. La **oferta fundadora sigue sin firmar** (USD 29/mes · 297/año, 30 cupos, cierre 18-dic): sin eso no se publica `/membresia` ni precios en ningún lado.
5. Decisión sobre **Instagram** (`@agenticos.mx` choca con InnovaBlack) — el footer enlaza redes.

---

## 9 · Fuentes

Informes de los 3 agentes de investigación (en el historial de esta sesión). Locales clave: `catalogo/niveles/NIVELES.md`, `catalogo/gaps/`, `catalogo/misiones/misiones.json`, `marketing/01_base_conocimiento/AGENTICOS_BRIEF.md`, `marketing/02_estrategias/{ESTRATEGIA_MAESTRA,LANZAMIENTO_TALLER_15DIC,PROPUESTA_OFERTA_FUNDADORA}.md`, `App/web/src/app/page.tsx`, `App/entregables/Stitch_App_principal_2026-12-04/`, `agenticos-club/site/assets.css`, `brandbook/AgenticOS-BrandBook-v1.pdf`. Externas: en los informes (Tools4Skool, Livestorm, LandingDoctors, SAP/Alegra, Awwwards App Style, Mobbin, Apple Design Awards 2026, smoothui.dev/ai-design-slop, entre otras).
