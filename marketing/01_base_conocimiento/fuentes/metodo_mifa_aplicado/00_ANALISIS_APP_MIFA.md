# Análisis de la app MIFA (app.metodomifa.com) aplicado a AgenticOS

Captura del 2026-11-23, en solo lectura, con la sesión de Roger. Datos crudos (JSON, texto y capturas por página) en `_raw/app-mifa/`. Recrawl: `~/.venvs/hotmart/bin/python _scripts/app_mifa_crawl.py --headless [rutas]`; necesita una sesión válida en `cerebros/_secrets/mifa_app_profile`.

## Qué es la app
Es una plataforma Laravel + Inertia que convierte el método en software: diagnóstico → match de fondos → documentos guiados → agentes de IA que trabajan sobre esos documentos → base de fondos e inversores. Tiene 637 usuarios. Las membresías son Gratis, Starter y Pro, y se venden packs de tokens de USD 9, 19 y 39.

| Sección | Qué hay dentro | Estado del proyecto AgenticOS | Cómo usarla para AgenticOS |
|---|---|---|---|
| **Comunidad** | Feed con 3 categorías (General, Recursos, Casos de éxito) y sesiones en vivo | Sin publicaciones nuestras | Publicar la presentación con la meta de 90 días; más adelante, el caso de la primera sala |
| **Academia** | 6 niveles: 1 Explora (Parte aquí, CORFO en 7 min) · 2 Workshops (Sercotec, Proyecto Ganador en 9 módulos, CORFO paso a paso, grabaciones jun-oct) · 3 Crea tu producto con IA · 4 Validación comercial (Escala tu Startup) · 5 Levantamiento de capital · 6 Círculo Interno (Playbook Comercial) | Progreso 0 %. Los cursos de los niveles 3-6 no exponen módulos con esta membresía | Ya está digerido en `_kb/`. En la app solo hay que marcar el avance de "Escala tu Startup", que es lo que el mentor ve |
| **Ejecución / Mi proyecto** | Proyecto, avance del Builder y documentos activos | Builder al 100 %, documentos 0 % | Subir los 3 documentos (borradores en `02_DOCUMENTOS_BORRADOR.md`) |
| **Cerebro (Documentos)** | Documento de Negocio (8 cajas), de Nicho (16 cajas) y de Oferta (7 cajas), versionados, con comentarios del mentor | Vacíos | Es lo que lee la IA. El agente "Investigar" (7 pasos) usa el de Negocio y "Complementar" llena el de Nicho |
| **Agentes IA** | 13 agentes: MIFA Builder, MIFA Review, MIFA SUP (Start-Up Chile), MIFA Lab, Marketing, Consultor, Formulador, Evaluador, Validador de postulación, Responder formulario, Constructor de pitch, Analista comercial | 1 conversación (Formulador). Tokens: 2,2 M usados del millón mensual; quedan 1,8 M comprados (vencen el 22/11/2027) | Orden recomendado abajo |
| **Fondos** | 28 convocatorias activas, todas chilenas (CORFO, Sercotec, Start-Up Chile, regionales) | 7 match: EIP 2026, Start-Up Chile Build, Ignite y Growth 13, DFL-15 Arica | Ver "Fondos" abajo |
| **Inversores** | Ángeles (3.602), aceleradoras (1.676), VC (2.036) y family offices (1.000), con filtros por país, salidas e inversiones | Filtro México: 3 ángeles (Karl Jacob, Ricardo Weder, Simon Borrero), 6 family offices (Incipio Ventures con 14 inversiones, AITAX, Asenza, Carr, Grupo FAME, Rodina) y 0 VC | Fuente de prospectos para cuando haya tracción; no antes |
| **Pitch Decks** | 959 decks reales, filtrables por industria y etapa | EdTech: 23 (por ejemplo AceUp, Seed, USD 1,7 M) | Referencias para armar el deck de Sales Academy (coaching de ventas, EdTech/SaaS) |

## Fondos: lectura honesta
- **Start-Up Chile Build 13** (hasta 15 M CLP, 4 meses, desarrollo comercial desde el 03/11/2025) e **Ignite 13** (hasta 30 M CLP, con MVP y video demo, cofinanciamiento del 80 %). Aceptan una persona natural extranjera que sea fundadora de una persona jurídica extranjera, pero piden que el líder viva en Chile con dedicación exclusiva y una base tecnológica desarrollada por el equipo. **Cierran el 24/11/2026 a las 13:00 de Chile.**
- **DFL-15 Arica y Parinacota:** es regional chileno y no aplica.
- **EIP 2026 (Global Entrepreneurship Festival):** hasta 35 M CLP. Falta revisar las bases; es el único que podría no exigir operación en Chile.
- **México:** la app no cubre fondos mexicanos. Antes de prometerlos como gancho de AgenticOS hay que investigar qué programas existen hoy y con qué requisitos.

## Orden recomendado de los agentes de la app (para cuidar tokens)
1. **Investigar → Complementar** (Documentos), después de subir el Documento de Negocio. Usa nuestro texto como base.
2. **MIFA Review** sobre el Proyecto Ganador ya escrito: devuelve qué falta y qué corregir.
3. **Evaluador** para tener un puntaje base antes de cambiar nada, y otra vez después.
4. **Analista comercial** con los datos reales del piloto: VPG, cierres y costo por tour.
5. **Constructor de pitch**, **Validador** y **Responder formulario** solo cuando haya un fondo elegido.
6. **MIFA SUP**, solo si se decide postular a Start-Up Chile.

## Cómo se conecta con lo que ya tenemos
| MIFA | App MIFA | Nuestro activo |
|---|---|---|
| Documento de Negocio, Nicho y Oferta | Documentos (cerebro) | `02_DOCUMENTOS_BORRADOR.md` (el JSON `borradores.json` está listo para subir) |
| Proyecto Ganador | MIFA Builder (7 módulos, ya lleno) | `03_BUILDER_REVISION.md` |
| Consultas del método | Agentes de la app (con tokens) | Perfiles Hermes `mifa-agenticos` y `mifa-salesacademy` en el VPS: la misma metodología, con toda la base citada y sin gastar tokens de la app |
| Seguimiento | Comentarios del mentor por caja | Reunión 1 a 1 → `01_PREP_REUNION_1A1.md` |
