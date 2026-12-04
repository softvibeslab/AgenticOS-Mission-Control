# Análisis deepresearch — AgenticOS / Softvibes

Fuentes analizadas:
- `/Users/rogergv/Documents/SoftvibesLab/Mentoria/Plan Maestro para la Creación de la Comu.md`
- `/Users/rogergv/Documents/SoftvibesLab/Mentoria/Plan Skool AgenticOS Softvibes.md`

## Veredicto

Sí aporta valor, pero no como plan nuevo.

El segundo documento ya está muy alineado con el proyecto actual y debe quedar como fuente estratégica principal.
El primer documento aporta profundidad, lenguaje de autoridad y arquitectura técnica, pero viene demasiado cargado para MVP. Conviene extraer piezas, no implementarlo completo.

## Valor nuevo real

### 1. Identidad más fuerte del miembro

Usar la identidad:

**System Builder / Constructor de Sistemas**

Mejora el posicionamiento porque deja de vender “curso de IA” y vende pertenencia a una categoría nueva.

Aplicación inmediata:
- About de Skool.
- Ritual de bienvenida.
- Niveles/gamificación.
- Copy de comunidad founder.

### 2. Valores diferenciadores

Del deepresearch conviene adoptar estos 3:

- Rigor técnico: no “IA de un clic” sin entender el sistema.
- Open collaboration: compartir prompts, workflows, MCPs y configuraciones.
- Soberanía del creador: usar agentes para liberar carga creativa/operativa.

Esto sí diferencia frente a comunidades genéricas de prompts.

### 3. Ritual de entrada más selectivo

Aporta valor pedir 3 preguntas de entrada antes de aceptar miembros:

1. ¿Qué quieres construir con IA en los próximos 30 días?
2. ¿Qué tarea repetitiva quieres automatizar o delegar a un agente?
3. ¿Qué puedes compartir con la comunidad: prompt, workflow, caso, herramienta o aprendizaje?

Esto filtra curiosos pasivos y ayuda a detectar leads DWY/DFY.

### 4. Arquitectura de contenido más vendible

El framework correcto queda:

Avatar IA → Content Agent → Sales/CRM Agent → Ecosistema Agentic

No empezar con ecosistemas complejos. Usarlo como visión aspiracional.

### 5. Pitch más potente

Frase rescatable:

“La mayoría enseña prompts en una ventana de chat. Nosotros enseñamos a construir agentes que trabajan con archivos, herramientas, video, CRM y procesos reales.”

Versión Softvibes:

“No vienes a coleccionar prompts. Vienes a construir sistemas que producen, venden y operan contigo.”

## Qué NO meter todavía

- Automatización profunda de Skool con JWT o endpoints internos.
- Skool MCP no verificado como dependencia crítica.
- Premiere Pro MCP como requisito del curso inicial.
- Higgsfield/Kling/Soul Character como base obligatoria.
- Tool Search / arquitectura MCP avanzada en el MVP.
- Mastermind complejo antes de tener miembros activos.

Razón: sube fricción, soporte y riesgo técnico antes de validar demanda.

## Validación rápida de herramientas citadas

Verificado por HEAD/curl:
- La mayoría de repos GitHub citados responden 200.
- Las páginas públicas de Skool responden 403 por protección, no significa que no existan.
- `https://docs.heygen.com/` respondió 404 en HEAD/curl; revisar URL final desde navegador antes de ponerla en material público.

## Cambios recomendados al proyecto actual

### Agregar al About

- Identidad: “Constructor de Sistemas”.
- Valores: construir > consumir, sistemas > prompts, colaboración abierta.
- Promesa: pasar de avatar a agente y de agente a sistema vendible.

### Agregar al onboarding

- 3 preguntas de entrada.
- Primer post obligatorio: “qué voy a construir esta semana”.
- Canal o etiqueta: `build-in-public`.

### Agregar al dashboard

Nueva tarea:

**Onboarding System Builder**

Subtareas:
- Preguntas de entrada.
- Post de bienvenida.
- Reglas de colaboración.
- Criterios de miembros activos.

### Agregar al stack, pero como “después”

- Skool automation research.
- Premiere/CapCut automation research.
- HeyGen CLI starter kit.

## Prioridad mínima

1. Actualizar About con identidad System Builder.
2. Crear preguntas de entrada.
3. Convertir el reto 7 días en ritual de publicación de wins.
4. Dejar Skool automation como backlog técnico, no dependencia de lanzamiento.

## Decisión

Sí usar el deepresearch como capa estratégica.
No usarlo como roadmap técnico inmediato.

MVP sigue igual:
- Skool About.
- Curso Avatar IA.
- Reto 7 días.
- Oferta founder $29/mes.
- Office hours + wins.

Todo lo demás se agrega cuando haya miembros activos pidiendo más profundidad.
