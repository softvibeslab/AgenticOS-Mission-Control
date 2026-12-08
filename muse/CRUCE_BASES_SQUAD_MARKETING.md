# Cruce de bases — Squad de marketing de AgenticOS (3 agentes)

*Análisis encargado por Roger, 5 dic 2026. Fuentes: (1) ZIP `Agenticos_database` (base de conocimiento de AgenticOS), (2) repo público `softvibeslab/SoftvibesSites` — rutas `playbook-mvp/` y ejemplos, clon local en `~/workspace/analisis-agenticos-db/`, (3) página de Notion «Método Definitivo Para Crear Contenido» (barrido de Notion del 5 dic 2026). Regla aplicada: lo no verificable se marca [PENDIENTE]; no se mezclan datos de clientes.*

---

## 1. Mapa de conocimiento — qué sabe cada fuente y para qué sirve

| Fuente | Qué sabe | Para qué sirve en el squad |
|---|---|---|
| **ZIP · `fuentes/classroom_skool/`** (39 archivos) | La metodología AgenticOS de trabajo con agentes: tesis «tú diriges, la IA ayuda», 4 puertas (Entender·Aplicar·Orquestar·Integrar), ciclo de 6 pasos con revisión humana, **Ficha de mi ayudante v3**, curso de grafos con evidencia F1–F4 | Corpus pedagógico central: cómo se trabaja con un agente sin inventar; la Ficha v3 es el formato de encargo |
| **ZIP · `cursos_y_clases/`** | Clase pilar «Los 3 niveles de IA» (LLM responde → agentes ejecutan → ecosistemas) con plantillas de diagnóstico por nivel y puente SER→HACER→TENER; 14 prompts listos; curso avatar IA; reto 7 días | Marco de niveles técnicos + prompts copiables |
| **ZIP · `producto_y_comunidad/`** | Segmentación canónica: **4 niveles de conciencia** del usuario (entender → aprovechar → orquestador → depto. IA white label); spec del Agente Content Builder (9 piezas por idea); cómo opera Hermes (profiles, skills, kanban, MCP) | Clasificación de usuarios nuevos; puente operativo con Hermes |
| **ZIP · `marca/` + `redes_y_video/`** | Voz de marca (mexicana, directa, cero humo), tagline, biblia audiovisual, plan de redes **de AgenticOS** (5 pilares de campaña, 20 ganchos, calendario 28-nov→19-dic) | Voz y tono de toda salida; ejemplo APLICADO de planificación de contenido (no el método) |
| **ZIP · resto** (embudo, MIFA aplicado, créditos, networking) | Planes, bitácoras e hipótesis con fecha; MIFA aplicado es **de Sales Academy** | Contexto humano/estratégico. NO corpus de agentes (precios [DECIDIR], datos fechados, otro producto) |
| **SoftvibesSites · `playbook-mvp/`** | El sistema de producción: taxonomía de **8 nichos**, contrato `analisis.schema.json`, **17 fugas → gaps gap-001…007** (verificado), `render.py` determinista (config → landing + análisis + links), 4 nichos construidos (inmobiliaria, salud, restaurante, marca-personal), regla de oro: *fugas específicas y verificables, nunca genéricas* | El motor del análisis: contrato de datos con evidencia obligatoria y render que separa juicio (LLM) de estructura (código) |
| **SoftvibesSites · la skill `/chamba`** (fuera del repo) | El workflow real de investigación en 9 pasos: captura → verificación de fugas → benchmark → landing → análisis → outreach → QA → pausa humana → deploy | Es el procedimiento que el agente (c) debería ejecutar — pero **no vive en el repo** y no es auditable desde el clon |
| **Notion · Método Definitivo Para Crear Contenido** | El método editorial completo: 6 pasos, estructura 4×4 (pilares × tópicos), 16 secciones, 34 tipos de post, ritmo de prueba R1–R3, prompts, matriz en Sheets; adaptación crítica de medición + banco de ~160 ideas | El corpus del agente (b). **No está en el ZIP** — vive solo en Notion |
| **Notion · Programa High Ticket / «Despertando al Nómada Digital»** | La metodología Softvibes Ser/Hacer/Tener desarrollada completa (Ser 1 módulo, Hacer 4, Tener bienestar+legalidad) + «Avatar Perfecto» + «Claridad es Poder» + temario «Metodologia Softvibes» | El corpus de metodología del agente (a). En el ZIP solo aparece el puente de 1 sección en la clase de los 3 niveles |

**Lectura del mapa:** las dos bases son mitades complementarias. El ZIP sabe *enseñar y pensar* (metodología de agentes, niveles, voz); SoftvibesSites sabe *producir análisis* (contrato, fugas, render). Ninguna de las dos contiene los dos corpus que Roger quiere especializar: el Método Definitivo y Ser/Hacer/Tener completos viven hoy **solo en Notion**.

---

## 2. Huecos — qué falta para que un agente genere análisis + estrategia + pilares + parrilla de un negocio nuevo solo con página + redes + nombre + descripción

**Bloqueantes (sin esto, el agente rellena sin evidencia y viola la regla de oro del playbook):**

1. **Los dos métodos no están en ninguna base portable.** El Método Definitivo y Ser/Hacer/Tener hay que exportarlos de Notion a archivos (como se hizo con el classroom de Skool) antes de asignarlos como corpus.
2. **La capa de captura vive fuera del sistema.** La investigación real (extraer cifras, verificar fugas, benchmark) la hace `/chamba`, que no está en el repo; tiene huecos declarados (LinkedIn y YouTube sin extractor, FB sin sesión devuelve vacío, scripts hardcodeados por cliente). Sin esa capa accesible, el insumo mínimo (página+redes+nombre+descripción) no alcanza para el contrato, que exige cifras verificadas y ≥3 hallazgos con evidencia.
3. **No existe un ejemplo dorado del contrato extendido.** Los campos nuevos para AgenticOS (`nicho_detectado`, `avatar_probable`, `inventario_activos[]`, `fuga_tipo`/`gap_ref` por hallazgo) no los usa **ni el config de referencia** (Karla Duarte valida contra el esquema viejo). Un agente no tiene qué imitar ni contra qué validarse.
4. **Estrategia y parrilla no existen como artefactos del sistema.** No hay esquema, template ni generador de estrategia (objetivos, canales, ángulos por avatar, secuencia 30/60/90); los `pilares_contenido` están declarados en cada `nicho.config.json` pero **ningún template ni render.py los consume**; y no hay parrilla en ninguna parte. El puente Método Definitivo ↔ `analisis.json` (pilares del nicho + avatar + fugas → parrilla 4×4) no está definido.

**Importantes:**

5. **Detección de nicho sin reglas.** `nicho_detectado` es un campo a llenar sin clasificador ni heurísticas documentadas; hoy es 100% juicio del LLM sin criterio de desempate.
6. **4 de 8 nichos sin template** (belleza, creador, comercio, b2b): el enum los acepta, el render no tiene molde para ellos.
7. **Inconsistencia viva de contrato:** el config de marca-personal declara `"nicho": "marca-personal"` pero los esquemas usan el enum `"consultor"`. Rompería cualquier validación automática.
8. **El estándar de evidencia S01–S07 no está en el clon** [PENDIENTE]: la carpeta `jose-fuentes-baldwin/` no viene en este repo; el estándar se cita («análisis basado en evidencia S01–S07») pero su artefacto no se pudo verificar. Si el agente (c) debe seguirlo, hay que recuperarlo y destilarlo a regla (cómo se numeran y citan fuentes en `hallazgos[].evidencia`). Tampoco están en el clon `grupo-zamna-realty/` ni `cisne-negro-cerveceria/` (los renders de inmobiliaria y restaurante quedan [PENDIENTE] de re-verificación).
9. **Validación no automática:** render.py no valida contra los esquemas; el outreach usa sintaxis `{{ }}` incompatible con el motor `[[ ]]` (se llena a mano); los CTA de tiers apuntan a un WhatsApp de Softvibes hardcodeado en el script.
10. **Adaptador a la bóveda (fase T4 del plan) sin construir:** el análisis termina en HTML para prospecto; no hay contrato `analisis/v1` que la app/bóveda del usuario consuma.
11. **Activos visuales manuales:** fotos, retratos y screenshots del «antes/ahora» no tienen pipeline dentro del sistema.
12. **Contradicciones internas del ZIP a resolver antes de usarlo como corpus:** tres taxonomías de «niveles» conviviendo (3 niveles técnicos / 4 de conciencia / 4 puertas); tagline con 3 versiones; precio de comunidad en 3 versiones (USD 19–29/mes · USD 300/año sin aprobar · Free); dos grupos de Skool; la clase de los 3 niveles duplicada en versión pobre dentro del EPIC; textos de fondos con el nombre viejo «AgenticVibes».

---

## 3. Corpus por agente (los 3 que Roger va a crear en Hermes)

### (a) Especialista en metodología Softvibes — análisis de presencia digital, fugas verificables, benchmark

**Su corpus:**
- De SoftvibesSites: `playbook-mvp/PLAN_TEMPLATES_NICHOS.md`, `playbook-mvp/README.md` (regla de oro + anatomía del análisis), `templates/README.md` (el contrato), `templates/esquemas/` completo (análisis, nicho, **mapeo 17 fugas → gaps**), los 4 `nicho.config.json` (fugas típicas, fuentes prioritarias, queries de benchmark, avatares, KPIs) y `karla-duarte-cirujana/cliente.config.json` como ejemplo de rigor de hallazgos con evidencia.
- De Notion (exportar primero): «Programa High Ticket» (Ser/Hacer/Tener completo), «Avatar Perfecto», «Claridad es Poder», temario «Metodologia Softvibes».
- Del ZIP: `CLASE_LOS_3_NIVELES_DE_IA.md` (puente Ser→Hacer→Tener + diagnóstico por nivel) y `nicho_niveles_conciencia_ia.md` (los 4 niveles de conciencia para clasificar al usuario).
- **Excluido por diseño:** todo `metodo_mifa_aplicado/` y la mitad de Sales Academy en `PLAN_MIFA_A_B.md` (otro producto; el propio brief prohíbe mezclarlos).

**Su función en el squad:** consejero de método — dado un negocio, dice qué fugas buscar, con qué fuentes verificarlas, contra quién hacer benchmark y en qué nivel (Ser/Hacer/Tener y conciencia) está el negocio. No produce la entrega final.

### (b) Especialista en el Método Definitivo Para Crear Contenido

**Su corpus:**
- De Notion (exportar primero — hoy no existe en archivo): la página completa del Método (6 pasos con prompts), «Prompt Contenido», la adaptación crítica de medición y el banco editorial de ~160 ideas.
- Del ZIP, como ejemplo aplicado y material de apoyo: `PLAN_REDES_SOCIALES.md` (pilares, 20 ganchos, plantillas — es el método *en uso* sobre AgenticOS, no el método), `PRIMER_AGENTE_CONTENIDO.md` (spec del Content Builder: 1 idea → 9 piezas), `PROMPTS.md` #4 y #12 (prompt de agente creador de contenido), `GUIONES_Y_PROMPTS_AGENTICOS.md` (producción de video).

**Su función:** consejero editorial — dados los pilares del nicho + el avatar + las fugas del negocio, define la matriz 4×4 (pilares × tópicos), las 16 secciones, los tipos de post aplicables y el ritmo de prueba R1–R3 de la parrilla. No investiga al negocio: recibe el análisis hecho.

### (c) Analista-orquestador — ejecuta la investigación y centraliza las entregas

**Su corpus (es procedimiento + contratos, no teoría):**
- El contrato: `analisis.schema.json` completo (es su formato de salida obligatorio) + el mapeo fugas→gaps.
- El procedimiento: los 9 pasos de `/chamba` documentados como su protocolo (hay que extraerlos de la skill y escribirlos como documento del squad; hoy viven fuera del repo).
- Las reglas de clasificación: 4 niveles de conciencia (ZIP) + taxonomía de 8 nichos y sus `nicho.config.json` (para detectar nicho y avatar probable).
- Las reglas de evidencia: regla de oro del playbook, disciplina `[PENDIENTE]` (lo no verificable se marca, no se rellena), pausa humana antes de publicar, y el estándar S01–S07 **cuando se recupere** [PENDIENTE].
- La Ficha v3 (formato de encargo/validación con el humano) y la voz de marca (`BRAND.md`, `BRAND_ASSETS.md`).
- Acceso de consulta a (a) y (b): (a) le dice qué buscar y cómo juzgarlo; (b) convierte su análisis en pilares y parrilla.

**Su flujo:** recibe página + redes + nombre + descripción → captura y verifica (con la capa de extracción disponible) → consulta a (a) para fugas/benchmark/nivel → llena el `analisis.json` contra el esquema → render determinista (landing + análisis + links) → consulta a (b) para pilares y parrilla → entrega el paquete a la bóveda del usuario para validación humana con el agente guía.

**Lo que el flujo necesita y hoy no existe** (del §2): ejemplo dorado del `analisis.json` extendido, esquema de estrategia, esquema de parrilla, puente método↔config, adaptador `analisis/v1` a la bóveda, y los 4 nichos faltantes si se quiere cobertura total.

---

## 4. Orden sugerido de construcción (para decidir con Roger)

1. **Exportar de Notion a archivos** el Método Definitivo completo y Ser/Hacer/Tener (sin esto, los agentes (a) y (b) no tienen corpus propio).
2. **Arreglar el contrato:** enum marca-personal/consultor + construir el **ejemplo dorado** del `analisis.json` extendido (un cliente existente re-expresado con los campos nuevos).
3. **Recuperar el estándar S01–S07** de la carpeta original de José Fuentes [PENDIENTE de acceso] y destilarlo a regla de evidencia.
4. **Definir los dos artefactos faltantes:** esquema de estrategia y esquema de parrilla + el puente pilares del nicho → matriz 4×4 del método.
5. Recién entonces: crear los 3 perfiles en Hermes con estos corpus y correr la primera prueba con un negocio real.
