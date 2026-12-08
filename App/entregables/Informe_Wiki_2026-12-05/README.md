# Dashboard de informe y wiki — AgenticOS

## Abrir

Abre `dashboard.html` en Chrome, Edge, Firefox o Safari. Es un archivo HTML5 autocontenido: estilos, código, contenido y fuentes Inter/Inter Tight están incrustados. No requiere servidor, instalación ni conexión para leerlo. Los enlaces externos a la app y ClickUp sí requieren internet.

Publicado por autorización de Roger en https://wikiagenticos.softvibes.art/ (5 dic 2026). Contiene documentación interna de producto y operación, pero la URL es pública, sin contraseña. Se envía noindex/nofollow/noarchive; esto no impide acceso ni garantiza confidencialidad. No contiene contraseñas, tokens, respuestas de miembros ni el domicilio del responsable.

## Qué contiene

- Resumen ejecutivo y recomendación de siguiente entrega.
- Inventario con estados y límites por capacidad.
- Próximos pasos por fase, dependencias y criterios de cierre.
- Wiki de uso, arquitectura, contexto, seguridad y operación.
- Evidencias, riesgos y fuentes rastreables.
- Búsqueda/filtros y opción de impresión del informe completo.
- Descarga Markdown; también se entrega `INFORME_Y_WIKI.md`.

Los estados corresponden al corte indicado; no hay conexión automática a producción ni ClickUp. Operativo no significa producto completo ni aprobación legal. Los responsables no confirmados se muestran como propuestas. No hay porcentajes de avance, ventas o métricas de adopción inventadas.

## Actualizar

1. Verificar cambios contra código, pruebas y operación; no copiar especificaciones como si fueran hechos implementados.
2. Editar `contenido.json`, actualizar corte y fuentes.
3. Si cambió el diseño, editar `dashboard.template.html` respetando Brand Book v1.0.
4. Desde la raíz del repositorio, ejecutar:

```sh
python3 App/entregables/Informe_Wiki_2026-12-05/build.py
```

El generador produce `dashboard.html` y `INFORME_Y_WIKI.md` desde la misma fuente. No edites los generados directamente: se sobrescriben al regenerar. Conserva una copia fechada para cada nuevo corte si necesitas historial.

## Fuentes principales

`App/web/ONBOARDING.md` y el bloque vigente de `App/web/DEPLOYMENT.md`, código de la app y pruebas, especificación (solo para intención), Brand Book y tarea legal de ClickUp. La sección histórica de DEPLOYMENT y la descripción antigua de la tarea de Chris pueden mencionar onboarding pendiente; el código y la actualización vigente prevalecen.
