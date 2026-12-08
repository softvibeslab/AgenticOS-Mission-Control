# Validación del dashboard

Fecha: 5 de diciembre de 2026. Archivo final: `dashboard.html`.

## Contenido
- JSON válido; IDs únicos y referencias de fuente existentes.
- 18 capacidades: 10 operativas, 3 demostraciones y 5 pendientes.
- 12 próximos pasos, 13 artículos de wiki y 13 fuentes.
- Informe Markdown de 755 líneas generado desde el mismo contenido.
- Corte explícito, sin porcentajes de avance ni métricas de adopción inventadas.
- Comprobación HTTP/estado de contenedor realizada para el informe; las pruebas históricas de la app se identifican como tales, no se reportan como ejecutadas nuevamente.

## Interacción y presentación
- JavaScript validado con `node --check`; consola de vista previa sin errores observados.
- Conteos renderizados correctos, fuentes incrustadas cargadas y ningún script/CSS externo requerido.
- Filtro de demostración: 3 resultados. Filtro combinado con Muse: 1. Consulta sin coincidencias muestra estado vacío. Restablecer devuelve los 18.
- Búsqueda de wiki sin acentos, filtro Datos con 2 resultados, expandir/contraer y recuperación de estado vacío comprobados.
- Todos los enlaces internos apuntan a IDs existentes.
- Generación de Blob de descarga comprobada: Markdown con título, wiki, próximos pasos y fuentes. No se escribió una descarga en una carpeta del usuario.
- Impresión: beforeprint abre 13 artículos e ignora filtros; afterprint restaura el estado previo. Emulación print comprobada: fondo Blanco Señal, texto Negro Sistema y navegación oculta. No se generó ni validó un PDF paginado completo.
- Escritorio a 1440 px: navegación sticky, sin desbordamiento.
- Móvil a 390 px: las seis secciones sin desbordamiento, incluidos 13 artículos expandidos. Se corrigió el ancho mínimo de la cuadrícula de wiki.
- prefers-reduced-motion: animación desactivada comprobada.

## Límites

No es una auditoría completa WCAG ni una prueba cruzada de todos los navegadores. Dashboard estático, sin monitoreo o sincronización automática. No publicado en el VPS ni incorporado a la app. El HTML se abre localmente y no depende del servidor temporal usado en las pruebas.
