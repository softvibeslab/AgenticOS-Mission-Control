Documentación de producto de AgenticOS. Índice: [Home](Home).

# Base de conocimiento del MVP

Resumen de producto a partir de la KB del MVP (tesis, niveles, mercado 4D, taller de 90 min y arquitectura propuesta). Las cifras vienen de investigación asistida y **no** se verificaron una por una. Esto es contexto, no un compromiso de alcance.

La app que existe hoy cubre identidad, entrevista, bóveda de contexto, Playground y MCP de solo lectura. Varias piezas de esta KB todavía no están en el código.

## Tesis

La brecha ya no es solo de acceso a la IA. Es de criterio, de sistemas y de higiene de entregables. La IA amplifica; sin barandillas produce texto vacío.

Fórmula de trabajo: **agente en producción = modelo + arnés + contexto gobernado**.

AgenticOS forma a la persona para pasar de prompts sueltos a sistemas. Softvibes, en la narrativa de la KB, quita fricción operativa.

## Dos escaleras que no hay que mezclar

**Escalera técnica** (qué herramienta usa la persona):

| Nivel | Nombre | Techo |
| --- | --- | --- |
| 1 | Chat sin contexto propio | Consumo reactivo |
| 2 | Contexto gobernado y prompts estructurados | Sintetiza; no ejecuta flujos externos |
| 3 | Arnés de agente persistente | No conoce solo las reglas del negocio |
| 4 | Colmena de varios agentes | Memoria, reglas y trazabilidad compartidas |

**Ruta de 4 Grados** (qué competencia demuestra), alineada a marcos UNESCO/OCDE en la KB:

| Grado | Cambio | Entregable |
| --- | --- | --- |
| 1 · Entender | De la IA como juguete a entender límites | Mapa personal y primer cerebro de notas propias |
| 2 · Aplicar | De pedir respuestas a usar la IA como sparring | Flujo reproducible, sin workslop |
| 3 · Orquestar | De operar prompts a diseñar contexto y permisos | Agente o integración revisada por pares |
| 4 · Departamento de IA | De herramientas sueltas a una colmena | Sistema en producción o colaborador certificado |

La app demo usa **Curioso / Con contexto / Autónomo / Ecosistema**. La spec antigua usa **Explorador / Operador / Delegador / Orquestador**. El sitio público y la KB usan **Entender / Aplicar / Orquestar / Departamento de IA**. Elegir un solo catálogo es una [decisión abierta](Decisiones-abiertas).

## Modelo 4D y seis avatares

El diagnóstico propuesto puntúa cuatro ejes de 1 a 4:

| Eje | Qué mira |
| --- | --- |
| C · Conciencia | Cómo entiende la IA |
| H · Habilidad | Qué tan lejos llega sin ayuda |
| E · Empresa | Tamaño y rol profesional |
| M · Mindset | Consumidor, atajos, creador u orquestador |

Seis avatares de trabajo (A1 a A6) van del profesional abrumado al directivo escéptico. A1/A2 encajan en un programa creador; A3/A4/A6 piden conversación de implementación; A5 es perfil builder.

El diagnóstico conversacional propuesto tiene cuatro preguntas: contexto, superpoder, fuga de energía y meta a 30 días. La rúbrica todavía no está versionada ni cableada a REQ-015. Faltan reglas de puntaje, desempate de avatar y un eje de mindset bien alimentado.

## Taller de 90 minutos

Guion de producto, no un flujo ya construido:

1. **0–20 min.** Mindset, ciclo 10-80-10, activar antes de la caída de atención.
2. **20–35 min.** Instalar el asistente, diagnóstico breve, ruta de conectores.
3. **35–75 min.** Tres mini-misiones: presencia, tiempo y correo, un activo real con revisión humana.
4. **75–90 min.** Límites del asistente personal y dos llamadas a la acción (comunidad y siguiente escalón).

Ciclo **10-80-10**: la persona pone criterio al inicio, la IA hace el trabajo repetible, la persona revisa el cierre.

Hay Plan B para quien no tenga Muse: el mismo diagnóstico y prompts exportables a otro asistente. El taller asume piezas que hoy no existen en la app: portal de entrada, diagnóstico guardado, telemetría y, en la propuesta amplia, podcast y cerebro visual.

## Alcance propuesto frente al código

| Pieza de la KB | Hoy en la app | REQ |
| --- | --- | --- |
| Login Google y enlace | Existe | REQ-001, 002 |
| Entrevista de contexto | Existe | REQ-003 |
| Diagnóstico 4D | No existe | REQ-015 |
| Mi ruta real | Demo | REQ-005 |
| Bóveda de contexto | Existe; sin archivos | REQ-006, 017 |
| Playground | Borradores; sin ejecutar | REQ-007, 016 |
| MCP de miembros | Solo lectura | REQ-010 |
| Portal del taller y kit estático | No existen | Fuera de los 18 REQ |
| Cerebro visual, experto con citas, podcast | No existen | Fase posterior |
| PostgreSQL / búsqueda vectorial | SQLite | REQ-018 |
| Comunidad | Sin integración | Fuera de los 18 REQ |
| Marketplace con cobro | Demo sin cobro | REQ-008 |

Lectura práctica: el taller completo de la KB depende de REQ-015 a 018 y de piezas nuevas. Un primer corte puede quedarse en la app actual más un diagnóstico mínimo, si el dueño de producto lo decide.

## Qué no entra en este resumen

Costos, proyecciones comerciales, datos de contacto, esquemas con secretos de cohorte y riesgos operativos detallados se quedan en la KB interna. Las decisiones de alcance están en [decisiones abiertas](Decisiones-abiertas).
