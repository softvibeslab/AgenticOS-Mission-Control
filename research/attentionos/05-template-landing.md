# Template de landing reutilizable

Fecha: 8 de diciembre de 2026. Abrir [template/index.html](template/index.html). Es un prototipo local y editable para estudiar la arquitectura de conversión, con un ejemplo propuesto para AgenticOS. No registra personas ni publica contenido.

## Qué contiene

- Hero con audiencia, resultado, control humano y una acción principal.
- Diagrama del proceso y ejemplo ilustrativo interactivo de entrada → borrador → revisión.
- Tres pasos, encaje, agenda propuesta, FAQ y registro de demostración.
- HTML, CSS y JavaScript dentro de un solo archivo, sin fuentes remotas, librerías, píxeles, cookies, almacenamiento ni llamadas de red.
- Diseño responsivo, navegación por teclado, estados de foco, etiquetas de formulario y aviso de resultado accesible.

El tratamiento visual es original: fondo claro, tipografía de sistema, acento verde y panel de proceso. No reutiliza logotipos, rostros, videos ni testimonios de AttentionOS. La referencia conceptual es la secuencia resultado → mecanismo visible → reducción de incertidumbre → CTA. No pretende reproducir cada bloque del sitio analizado.

## Abrir y editar

Abrir directamente el HTML en un navegador. Para compartirlo internamente basta copiar el archivo. Para probarlo mediante servidor local desde esta carpeta:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Después visitar `http://127.0.0.1:8765/template/`. Este comando es opcional; no publica el sitio en internet.

El ejemplo interactivo utiliza contenido fijo y está rotulado como ilustrativo. El formulario usa validación nativa del navegador y muestra una confirmación local de la simulación. No crea una reserva, no envía correo y no almacena los valores. Los enlaces legales se sustituyen por texto pendiente; no hay un consentimiento ficticio para un tratamiento inexistente.

## Variables que se deben completar

| Variable | Ejemplo o criterio | Estado en el prototipo |
|---|---|---|
| Marca | Nombre con derecho de uso | AgenticOS, propuesta interna |
| Audiencia | Un segmento y una tarea recurrente | Quien ya usa IA para contenido |
| Resultado | Salida que el producto realmente produce | Aprender a diseñar un proceso de contenido |
| Mecanismo | 3–4 pasos que se puedan demostrar | Elegir tarea → dar contexto → revisar |
| CTA | Una acción y un siguiente paso explícito | Registro simulado a un taller |
| Fecha y zona | Fecha absoluta; zona y horario local | `[FECHA]`, `[HORA Y ZONA]` |
| Duración | Duración confirmada de sesión | `[DURACIÓN]` |
| Precio | Gratis o importe, moneda y condiciones | `[COSTO CONFIRMADO]` |
| Video | URL o archivo propio + subtítulos + póster | Sin video; demostración ilustrativa |
| Prueba | Caso autorizado con resultado verificable | No se simulan testimonios |
| Responsable | Nombre y experiencia respaldados | Pendiente; no se inventa currículum |
| Formulario | Endpoint, doble envío, estados y privacidad | Demo, sin endpoint |
| Acceso | Qué recibe el usuario y en cuánto tiempo | Pendiente, descrito como simulación |
| Condiciones | Privacidad, términos y tratamiento real | Pendientes antes de lanzamiento |

## Orden de bloques y función

| Orden | Bloque | Duda que resuelve | Regla de adaptación |
|---:|---|---|---|
| 1 | Audiencia + hero | ¿Esto me sirve y qué obtengo? | Un solo resultado; evitar lista de herramientas. |
| 2 | CTA y logística | ¿Qué tengo que hacer y cuándo? | Si hay fecha, mostrarla sin ambigüedad. |
| 3 | Ejemplo de proceso | ¿Cómo se ve en la práctica? | Demo real para publicación; ilustración marcada en prototipo. |
| 4 | Fricción actual | ¿Entienden mi trabajo? | Usar voz de cliente cuando existan entrevistas. |
| 5 | Tres pasos | ¿Cómo voy de aquí al resultado? | Separar trabajo de persona y de asistente. |
| 6 | Agenda y encaje | ¿Qué incluye y qué requiere de mí? | No convertir beneficios en promesas de resultados. |
| 7 | FAQ | ¿Qué me podría impedir participar? | Herramientas, alcance, requisitos y siguiente paso. |
| 8 | Formulario | ¿Cómo accedo? | Pedir únicamente los datos necesarios para entregar el acceso. |
| 9 | Pie | ¿Quién responde y bajo qué condiciones? | Completar datos reales y enlaces legales antes de publicar. |

## Dos usos posibles

**Educación / comunidad (ejemplo actual).** El visitante aprende a definir, probar y revisar una tarea. La demo muestra un proceso que podrá intentar. El éxito inicial se mide por participación y ejercicio completado, además del registro.

**Servicio de implementación.** Reescribir agenda como alcance, responsabilidades, onboarding y criterios de aceptación. Añadir mantenimiento, propiedad de activos, permisos y precio cuando estén confirmados. Si el siguiente paso es una llamada de diagnóstico, cambiar todos los CTA y el formulario de forma coherente. No mezclar “hazlo tú” con “lo hacemos por ti” sin explicar la transición.

## Antes de convertirlo en página pública

1. Confirmar producto, agenda, fecha, coste y entregables; quitar cada placeholder.
2. Grabar y validar la demostración. Sustituir el ejemplo fijo por video o capturas propias sin datos de terceros.
3. Conectar el formulario y probar alta correcta, errores, duplicados, confirmación y entrega de acceso. Un mensaje visual de éxito no prueba que un lead haya llegado.
4. Añadir privacidad y términos reales; explicar si hay comunicaciones comerciales o paso a WhatsApp.
5. Retirar `noindex, nofollow` solo si procede indexar; añadir canonical de producción, imagen social propia y metadatos reales. En un prototipo local no se inventa un dominio ni datos estructurados de un evento inexistente.
6. Medir en móvil y con teclado. Revisar contraste, zoom, desbordamiento y funcionamiento con JavaScript desactivado.
7. Medir rendimiento del sitio ya alojado y del video elegido. No se atribuyen métricas Lighthouse ni Core Web Vitals sin ejecutarlas en ese entorno.

## Medición propuesta

| Evento | Definición | Propósito |
|---|---|---|
| `landing_view` | Vista válida de la landing | Denominador por fuente de tráfico |
| `demo_start` | Inicio voluntario de demo real | Interés por el mecanismo |
| `cta_click` | Clic en CTA, indicando ubicación | Comparar visibilidad y momento de decisión |
| `registration_success` | Alta confirmada por servidor | Conversión real, no solo clic |
| `access_delivered` | Acceso entregado por canal acordado | Control de cumplimiento |
| `attended` | Asistencia según criterio definido | Calidad del registro |
| `exercise_completed` | Primer ejercicio entregado y válido | Valor educativo observado |

El prototipo no emite esos eventos. Para un experimento, cambiar una variable relevante, acordar periodo y métrica antes de lanzar, y segmentar por tráfico comparable. No se recomienda un tamaño de muestra sin conversión base y efecto mínimo de interés.

## Skills aplicadas y límites

- `copywriting`: una idea por sección, acción concreta, anotaciones, alternativas y revisión mecánica de titulares con sus límites de idioma.
- `landing-page-generator`: hero, proceso, FAQ, CTA, metadatos y revisión de presentación. Se adapta su salida de TSX a HTML autónomo para que el archivo se pueda abrir sin instalar un proyecto.
- La propuesta se alinea con el brief local de AgenticOS. Las fechas y precios del brief contienen decisiones pendientes; el template no los convierte en compromisos.

## Segunda vista: OTO / upsell posterior

El selector superior del HTML permite abrir una **propuesta de upsell** además de la landing de registro. Esta segunda vista responde a la función observada en la URL de training: un upgrade posterior al acceso gratuito. Son dos páginas del embudo, no dos ofertas mezcladas en una misma experiencia de producción.

| Elemento | Implementación del prototipo | Requisito para producción |
|---|---|---|
| Confirmación previa | Aviso rotulado como simulación | Consultar estado de registro; no confirmar una plaza inexistente. |
| Beneficio adicional | Sesión guiada propuesta | Definir incremento real respecto al taller inicial. |
| Comparación | Acceso inicial vs. upgrade | Completar entregables y condiciones aprobados. |
| Precio | Placeholder visible | Total, moneda, modalidad de cobro e impuestos aplicables. |
| CTA | Abre explicación local de checkout | Proveedor real, producto correcto y confirmación por servidor. |
| Skip | Muestra salida gratuita de demostración | Conservar acceso inicial sin obligar a pagar. |
| Urgencia | No existe contador | Solo usar plazo/capacidad que se pueda comprobar. |

El blueprint OTO conserva la independencia de la oferta de entrada. No se implementa un cargo, una reserva ni un checkout real. La vista abre un diálogo explicativo para revisar el flujo. El video de upsell propuesto se encuentra al final del documento 04.

## Verificación realizada

Se abrió el HTML con Chromium headless y se comprobaron ambas vistas a 1365 px y 390 px de ancho. No hubo desbordamiento horizontal ni errores JavaScript. Funcionaron el cambio de paso del ejemplo, el formulario de demostración con datos ficticios, el selector taller/OTO, el diálogo de checkout simulado y la salida al acceso inicial. Se revisaron visualmente las capturas de escritorio y móvil. También se verificaron IDs únicos, destinos internos existentes, sintaxis JavaScript y ausencia de recursos o acciones externas. Estas comprobaciones no sustituyen una auditoría completa de accesibilidad ni una medición de rendimiento en producción.
