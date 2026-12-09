# Verificación del paquete de investigación

Fecha: 8 de diciembre de 2026 · America/Cancun.

## Investigación

- Se inspeccionaron las dos URL solicitadas y se identificó el iframe público que contiene la oferta VIP.
- Se contrastaron homepage, texto del upgrade, términos, devoluciones y el script que calcula la fecha del training.
- La revisión visual de las páginas de origen se hizo en Chrome de escritorio mediante el árbol de accesibilidad y capturas. No se afirma una auditoría móvil del sitio original.
- El audio completo del mensaje de Jake se transcribió localmente. Se contrastó el precio de 997 USD con una segunda pasada del fragmento y el subtítulo incrustado a los 65 segundos.
- Se distinguieron resultados medidos del archivo —duración, streams y dimensiones— de afirmaciones comerciales. No se validaron resultados de clientes, precio contractual vigente o entrega del producto.
- Una revisión cruzada comprobó precios y cifras de mercado. Se corrigió la descripción de una pregunta de Wistia para no convertir una selección de varios problemas en un único problema principal.

## Prototipo

Comprobaciones realizadas por el agente de plantilla con Chromium headless, a **1365 × 1000** y **390 × 844**:

| Comprobación | Resultado |
|---|---|
| Desbordamiento horizontal en escritorio | No detectado |
| Desbordamiento horizontal en móvil, taller y upsell | No detectado |
| Errores JavaScript durante el recorrido | Ninguno registrado |
| Ejemplo interactivo | Cambia al panel de revisión |
| Registro con datos ficticios | Muestra simulación, limpia campos y no crea una reserva |
| Selector de taller / upsell | Cambia la vista y el título |
| Checkout de demostración | Abre diálogo; Escape lo cierra |
| Omitir upgrade | Muestra ruta gratuita de demostración |
| IDs y enlaces internos | Sin duplicados ni destinos ausentes en la revisión estática |
| Recursos externos, almacenamiento, pagos | No implementados |

Capturas revisadas también por el agente principal: [escritorio](template-desktop.png) y [móvil](template-mobile.png). El archivo HTML permanece como prototipo local con campos pendientes explícitos. El formulario solo se probó con datos ficticios.

No se ejecutó una auditoría exhaustiva de accesibilidad, prueba en todos los navegadores ni medición de rendimiento en producción. Los videos reales y un backend pueden cambiar carga, errores y comportamiento; deberán comprobarse al conectarlos.

## Documentos y cifras

- Enlaces locales de los Markdown comprobados contra archivos existentes.
- JSON de evidencia válidos.
- Referencias numéricas del digest verificadas contra `citation-ledger.json`; enlaces generados a partir de ese registro. El verificador asegura correspondencia de referencias, no verdad de cada afirmación.
- Scores CRO preservados tal como los devolvió el script, con explicación de falsos negativos y limitación de iframes.
- Cálculo A/B: 8.155 por variante, 16.310 total y 9 días teóricos para entradas hipotéticas. No son métricas observadas de una marca. Se recomienda fijar además la ventana operativa y completar ciclos semanales.
- Se unificó el denominador del experimento por visitante único dentro de una ventana definida. Las vistas de sesión quedan como métrica diagnóstica.
- El modelo económico mantiene horas, errores y consistencia como indicadores separados; no los suma como si compartieran unidades.

## Archivos de evidencia

| Archivo | Procedencia y uso |
|---|---|
| `benchmark-fuentes.csv` | Fuentes primarias de competidores y mercado; cada fila incluye fecha y limitación. La ruta interna de AgenticOS es relativa a esta carpeta. |
| `citation-ledger.json` | Registro de fuentes del digest y páginas centrales. |
| `html-fingerprints.json` | Tamaño y SHA-256 de HTML público inspeccionado. No se redistribuye el HTML completo. |
| `video-metadata.json` | Fuentes, hashes de los archivos descargados, ffprobe y método de ASR. |
| `jake-contact-sheet.jpg` | Muestra temporal de fotogramas, para revisión visual; no son todos los cuadros del clip. |
| `jake-precio-65s.jpg` | Fragmento visual que respalda la cifra del programa posterior. |
| `home-animacion-contact-sheet.jpg` | Cuatro momentos del video de portada. |
| `audit-home.json` | Resultado mecánico de homepage: 46/100. |
| `audit-landing.json` | Resultado del wrapper de training: 23/100. |
| `audit-landing-iframe.json` | Resultado del contenido VIP: 71/100. |
| `audit-notas.md` | Método, fuentes y limitaciones de auditoría. |
| `ejemplo-muestra-ab.json` | Calculador de la skill `ab-test-setup`, con supuestos pedagógicos. |
| `template-desktop.png`, `template-mobile.png` | Capturas del prototipo local. |
| `template-qa.json` | Resultado observado de la comprobación funcional, dimensiones y errores. |

Los archivos completos de los dos videos analizados se conservaron en `videos/`, a petición del usuario; los hashes de destino coinciden con las descargas analizadas. Ambos archivos pasaron una decodificación completa con `ffmpeg -v error -xerror` (código 0, sin errores).

No se hicieron compras, registros, envíos de mensajes ni publicaciones. Los cambios del proyecto se limitaron a la carpeta de investigación solicitada; no se modificaron las páginas originales.
