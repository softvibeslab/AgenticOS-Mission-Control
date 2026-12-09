# Las 12 llaves · Laboratorio interactivo AgenticOS

Prototipo funcional de práctica, con siete páginas HTML. Diseño basado en el negro, verde y tipografía del brandbook local de AgenticOS. Sin librerías, fuentes remotas ni servicios externos.

## Abrir

Con el servidor de esta entrega activo: **http://127.0.0.1:8769/index.html**.

Para volver a abrirlo después:

1. Mantén todos los archivos de esta carpeta juntos.
2. En Mac, ejecuta `Abrir_AgenticOS.command`; abre el navegador y sirve solo esta carpeta en tu equipo.
3. Alternativa: ejecuta `python3 abrir.py` desde esta carpeta. Requiere Python 3.

También puedes abrir `index.html` directamente. El contenido y los juegos no requieren internet; para compartir el guardado entre las siete páginas de forma consistente, usa el servidor local. El almacenamiento de archivos `file://` depende del navegador. Una copia JSON permite mover el progreso entre navegadores u orígenes.

## Los siete espacios

| Archivo | Dinámica |
|---|---|
| `index.html` | Dashboard, filtros por nivel/búsqueda, XP, llaves, bitácora y copia/restauración de progreso |
| `retos.html` | 12 acertijos × cuatro pruebas: Descifra, Decide, Experimenta y El giro; pistas y cuaderno de aplicación |
| `boveda.html` | Ficha de ocho apartados, ejemplo ficticio, guardado explícito y exportación de contexto/prompt para Muse |
| `fuentes.html` | Tres expedientes para contrastar afirmaciones, resolver duplicados y elegir una tarifa vigente |
| `laboratorio.html` | Tres simuladores: disparador y frescura, recuperación sin duplicados y métricas de resultado |
| `ecosistema.html` | Tres simuladores: contratos entre agentes, objetivos compartidos y aislamiento entre negocios |
| `guiones.html` | 12 guiones, pistas, revelación, giro, storyboard, teleprompter y exportación de prompt para Hermes |

Las tres prácticas restantes se resuelven dentro de `retos.html`: contexto incompleto, criterios de aceptación y lectura efectiva de una conexión simulada. Así los doce acertijos tienen una dinámica en la fase Experimenta.

## Progreso y datos

- Cada fase concede **25 XP de práctica**, solo una vez. Máximo 100 por llave y 1,200 en el conjunto.
- Una llave requiere las cuatro fases. El nivel oficial y las 16 misiones no se modifican.
- Las decisiones cerradas y simulaciones se evalúan con reglas locales. No existe una evaluación automática de argumentos abiertos mediante IA.
- El cuaderno conserva notas y referencias como borradores pendientes de revisión externa. Guardar contexto o compartir más datos no concede XP.
- Los escenarios y sus resultados son ficticios. Siete días simulados no equivalen a siete días de ejecución real.
- El contexto y el progreso viven en `localStorage`, bajo `agenticos_12_llaves_v1`, dentro del mismo navegador/origen. No se envían a un servidor.
- «Mi progreso» permite exportar, restaurar o reiniciar con confirmación. Las copias incluyen el contexto y las notas guardadas.
- El estudio de guiones solo incluye contexto si el creador lo activa expresamente en App privada. Cambiar a Redes desactiva esa inclusión.
- No hay conexión activa con Muse, Hermes, cuentas del miembro ni la app de producción. Los botones preparan contenido para copiar o exportar.

## Archivos compartidos

- `assets.css`: sistema visual, navegación adaptable y movimiento reducido.
- `data.js`: copia editorial de los 12 acertijos del catálogo del directorio padre.
- `core.js`: navegación, almacenamiento, exportación, XP y utilidades.
- `quiz-data.js`: preguntas y criterios de los retos de práctica.
- Cada página tiene su JavaScript específico.

Este es un material de entrenamiento local: las respuestas se incluyen en el código y el estudio editorial las muestra de forma deliberada. Para una evaluación oficial se necesita un servicio de revisión de evidencia y estado de usuario confiable.

## Validación

Ver `VALIDACION.md` para las comprobaciones de navegador, progreso, móvil y límites. No se desplegó ni modificó la aplicación de producción.
