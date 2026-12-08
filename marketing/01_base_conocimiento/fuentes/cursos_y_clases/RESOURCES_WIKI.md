# Recursos y Wiki AgenticOS para creación del curso

Uso: cada recurso debe contestar: qué aporta, en qué área ayuda, cómo se conecta con el curso y cuál es la siguiente acción.

## Prioridad de implementación

- **Ahora:** Community Canvas + course-builder + free-ai-resources-x + ai-course-creation-tools. Diseñar el curso y biblioteca sin meter infraestructura pesada.
- **Esta semana:** Skool MCP + MCPMarket Skool + guía Claude Code. Spike controlado: leer datos de Skool; no publicar/editar hasta validar auth y riesgos.
- **Después:** LearnHouse + 101.school + PalmPoweredCourseGenerator. Solo si Skool queda corto o necesitamos generador propio de lecciones.

## Recursos

### LearnHouse
- URL: https://github.com/learnhouse/learnhouse
- Tipo: LMS open-source
- Área: Plataforma de curso
- Aporta: Referencia fuerte para alojar cursos: lessons, CMS/headless, API, React/Python, self-host.
- Cómo se relaciona con el curso: No migrar todavía; usarlo como benchmark de estructura: curso → módulos → lecciones → comunidad → progreso. Considerar self-host si Skool limita la experiencia.

### GitHub topic: ai-courses
- URL: https://github.com/topics/ai-courses
- Tipo: Repositorio índice
- Área: Investigación curricular
- Aporta: Mapa vivo de repos y cursos de IA.
- Cómo se relaciona con el curso: Revisar semanalmente para detectar temarios, proyectos y recursos que podamos adaptar al curso AgenticOS.

### awesome-ml-courses
- URL: https://github.com/luspr/awesome-ml-courses
- Tipo: Awesome list
- Área: Curriculum
- Aporta: Cursos gratuitos de ML/AI con videos, buen benchmark de temario.
- Cómo se relaciona con el curso: Tomar secuencia pedagógica y prerequisitos, no copiar profundidad técnica innecesaria.

### free-ai-resources-x
- URL: https://github.com/CelaDaniel/free-ai-resources-x
- Tipo: Directorio AI
- Área: Biblioteca de recursos
- Aporta: Herramientas, APIs, datasets y rutas por nivel.
- Cómo se relaciona con el curso: Convertir en biblioteca curada para alumnos: herramientas gratuitas por misión del curso.

### awesome-ai-courses
- URL: https://github.com/Jasonlee1995/awesome-ai-courses
- Tipo: Awesome list
- Área: Investigación curricular
- Aporta: Cursos de AI en YouTube por categoría.
- Cómo se relaciona con el curso: Fuente para módulos complementarios y playlist de aprendizaje opcional.

### All AI Coursera Courses
- URL: https://github.com/mirzayasirabdullahbaig07/All-AI-Coursera-Courses
- Tipo: Ruta de certificaciones
- Área: Credibilidad / rutas
- Aporta: Mapa de cursos/certificaciones AI, ML, MLOps y GenAI.
- Cómo se relaciona con el curso: Inspirar rutas por nivel: principiante, builder, avanzado.

### pcuo1404/skool
- URL: https://github.com/pcuo1404/skool
- Tipo: Análisis Skool
- Área: Comunidad / pricing
- Aporta: Resumen de features, pricing y lógica de Skool.
- Cómo se relaciona con el curso: Checklist para configurar comunidad: courses, gamification, posts, pricing, engagement.

### 101.school
- URL: https://github.com/maccman/101-school
- Tipo: AI course generator
- Área: Generación de cursos
- Aporta: App TypeScript para cursos generados con IA.
- Cómo se relaciona con el curso: Referencia para flujo: prompt → outline → lessons → assets. No clonar hasta necesitar app propia.

### AI course creation tools
- URL: https://github.com/lndbs091/ai-course-creation-tools
- Tipo: Comparativo herramientas
- Área: Producción curso
- Aporta: Lista de Coursebox, Mindsmith, iSpring, Courseau, Teachable, etc.
- Cómo se relaciona con el curso: Seleccionar herramientas por etapa: guion, slides, quiz, LMS, video.

### YouTube: AI Engineering Academy / Skool build
- URL: https://www.youtube.com/watch?v=H8MBk6qbdHs
- Tipo: Video benchmark
- Área: Comunidad / oferta
- Aporta: Caso de construcción de comunidad/academia AI en Skool.
- Cómo se relaciona con el curso: Extraer estructura de oferta, onboarding, promesa y lecciones para founder community.

### PalmPoweredCourseGenerator
- URL: https://github.com/mmuddinhamza/PalmPoweredCourseGenerator
- Tipo: Generador Flask
- Área: Automatización contenido
- Aporta: Genera contenido educativo dinámico desde un tema usando LLM.
- Cómo se relaciona con el curso: Patrón mínimo para generador interno de lecciones: tema → explicación → quiz → output markdown.

### course-builder
- URL: https://github.com/klausners/course-builder
- Tipo: Claude Code course generator
- Área: Research → curso
- Aporta: Generador research-driven que lee artículos reales y crea cursos.
- Cómo se relaciona con el curso: Muy relevante: usar como inspiración para pipeline AgenticOS: fuentes → síntesis → módulos → fact-check → markdown.

### GitHub topic: skool-community-analytics
- URL: https://github.com/topics/skool-community-analytics
- Tipo: Repositorio índice
- Área: Analytics comunidad
- Aporta: Pocos recursos; detectado scraper de posts/cursos Skool.
- Cómo se relaciona con el curso: Vigilar si aparecen herramientas para métricas de comunidad. No depender de scraping frágil.

### Community Canvas
- URL: https://community-canvas.org/
- Tipo: Framework comunidad
- Área: Diseño de comunidad
- Aporta: Framework para identidad, experiencia y estructura de comunidades significativas.
- Cómo se relaciona con el curso: Base para reglas, rituales, onboarding, valores, roles, métricas y belonging de AgenticOS.

### worldmonitor
- URL: https://github.com/koala73/worldmonitor
- Tipo: Dashboard inteligencia
- Área: Inspiración UX/dashboard
- Aporta: Dashboard de monitoreo con inteligencia en tiempo real.
- Cómo se relaciona con el curso: Referencia visual/operativa para futuras pantallas: señales, alertas, feeds, status y command center.

### MCPMarket Skool API Client
- URL: https://mcpmarket.com/es/server/skool
- Tipo: MCP / API Skool
- Área: Automatización Skool
- Aporta: Acceso programático a miembros, posts, cursos y notificaciones.
- Cómo se relaciona con el curso: Evaluar para automatizar publicación, lectura de comunidad y reportes; requiere auth y revisar límites/riesgos.

### Claude Code + Skool guide
- URL: https://havstock.com/post/claude-code-skool-complete-guide
- Tipo: Guía
- Área: MCP / Claude Code
- Aporta: Guía práctica para conectar Claude Code con Skool.
- Cómo se relaciona con el curso: Tomar pasos operativos si configuramos Skool MCP con Hermes/Claude Code.

### louiewoof2026/skool-mcp
- URL: https://github.com/louiewoof2026/skool-mcp
- Tipo: MCP server
- Área: Automatización Skool
- Aporta: Servidor MCP TypeScript para interactuar con Skool.
- Cómo se relaciona con el curso: Candidato principal para pruebas: conectar como MCP aislado y validar herramientas antes de automatizar acciones.

### Skool MCP open-source post
- URL: https://www.skool.com/ai-agent-academy-6994/skool-mcp-server-now-open-source?p=67b99654
- Tipo: Post Skool
- Área: Automatización Skool
- Aporta: Anuncio y contexto del servidor MCP para Skool.
- Cómo se relaciona con el curso: Referencia de capacidades y comunidad detrás del MCP; útil para troubleshooting.

## Pipeline recomendado

1. Curar fuentes y frameworks.
2. Convertir cada fuente en módulos/lessons.
3. Generar guiones, ejercicios, quizzes y assets.
4. Publicar en Skool.
5. Medir engagement y preguntas frecuentes.
6. Usar Hermes para reportes semanales y backlog automático.

