# AttentionOS: investigación, digest y plantillas

**Fecha:** 8 de diciembre de 2026 · America/Cancun. Investigación de [attentionos.ai](https://attentionos.ai/) y [training.attentionos.ai/opt-in-jake](https://training.attentionos.ai/opt-in-jake), con propuestas originales para AgenticOS.

## Lo esencial

AttentionOS hace comprensible la automatización al presentarla como un equipo con funciones y puntos de aprobación humana. Ese patrón merece estudiarse. Sin embargo, la revisión encontró **ofertas y condiciones desalineadas**: conviene adaptar su claridad de proceso y corregir esas incoherencias en cualquier versión propia.

1. **La homepage vende operación gestionada.** Su precio total no es público. La FAQ y los términos difieren sobre la cuota mensual. [Detalle](02-analisis-paginas-y-funnel.md).
2. **La URL llamada opt-in muestra un upsell de 97 USD.** El texto vende una masterclass grupal y un PDF; incluye una fecha del 30 de noviembre, ya pasada al revisar. [Oferta inspeccionada](https://jake-colton-webinar.vercel.app/jake/oto/).
3. **El video vende otro paquete.** En 81,56 segundos, Jake ofrece procedimientos, orientación comercial y una llamada individual; menciona un crédito hacia un programa de 997 USD. No se confirmó cuál oferta está vigente. [Digest y evidencia](01-digest-video.md).
4. **La animación de portada no es una clase.** Dura ocho segundos y carece de audio. La formación de 90 minutos mencionada por Jake no fue accesible en esta revisión. [Alcance de video](01-digest-video.md).
5. **La oportunidad para AgenticOS es mostrar una tarea completa y controlable.** La adaptación propuesta conserva el enfoque educativo del proyecto y distingue formación, acompañamiento e implementación. [Benchmark](03-mercado-y-benchmark.md).

## Entregables

| Archivo | Para qué sirve |
|---|---|
| [videos/jake-vip-upgrade.mp4](videos/jake-vip-upgrade.mp4) | Video completo de Jake, 81,56 segundos, con audio. |
| [videos/homepage-factory-loop.mp4](videos/homepage-factory-loop.mp4) | Animación completa de portada, 8 segundos, sin audio. |
| [01-digest-video.md](01-digest-video.md) | Resumen en español, mapa temporal, análisis visual, estructura persuasiva y diferencias con la página. |
| [02-analisis-paginas-y-funnel.md](02-analisis-paginas-y-funnel.md) | Anatomía de ambas páginas, recorrido comercial, CRO, formulario, objeciones, prioridades y alternativas de copy. |
| [03-mercado-y-benchmark.md](03-mercado-y-benchmark.md) | Seis alternativas, precios publicados, comparación de responsabilidades, señales de mercado y oportunidades para AgenticOS. |
| [04-guion-y-copy.md](04-guion-y-copy.md) | Guion de página, VSL original, versión breve de upgrade, titulares, CTA y FAQ adaptables. |
| [05-template-landing.md](05-template-landing.md) | Especificación editable de bloques, variables y versiones de registro/upsell. |
| [template/index.html](template/index.html) | Prototipo visual local, responsivo y editable. Las interacciones son demostraciones; no envía registros ni cobra. |
| [06-plan-de-aplicacion.md](06-plan-de-aplicacion.md) | Secuencia de implementación, eventos, validación de comprensión y plan de experimento. |
| [evidencia/](evidencia/) | Fuentes, metadatos, muestras visuales y resultados de los scripts utilizados. |

**Lectura sugerida:** digest → auditoría → benchmark → guion y prototipo. Para decidir qué construir primero, empezar por el plan de aplicación.

## Cómo abrir y reutilizar la plantilla

Abrir `template/index.html` en el navegador. El prototipo funciona localmente y no requiere instalar dependencias. Revisar [05-template-landing.md](05-template-landing.md) antes de sustituir textos o conectar herramientas.

Antes de publicar, completar fecha, precio, agenda, prueba real, términos de la oferta y destino del registro. Un mensaje de confirmación debe aparecer únicamente después de un registro real. Las propuestas no constituyen una oferta oficial de AgenticOS ni incluyen promesas de resultados.

## Método y evidencia

Se combinaron navegación pública, lectura de HTML y scripts, inspección visual en Chrome, análisis de metadatos de video y transcripción automática local del audio completo de Jake. Las conclusiones distinguen texto observado, promesas del proveedor e interpretación. La revisión no incluye analytics privados, compras, registros, asistencia al webinar ni validación de resultados de clientes.

El benchmark compara **Vyral Marketing, Vidpros, OpusClip, Castmagic, Repurpose.io y Predis.ai**. Distingue un servicio que ejecuta de una licencia que el comprador debe operar. No se inventa tamaño de mercado ni conversión de estas páginas; las oportunidades en México/LATAM son hipótesis para validar.

Los scores automáticos de CRO —46, 23 y 71— se conservan con sus limitaciones: el detector no sigue iframes y omite elementos presentes. **No son tasas de conversión ni una clasificación de calidad.** El cálculo de muestra A/B utiliza supuestos explícitos, no datos de AttentionOS.

### Skills aplicadas

| Skill | Aporte al trabajo |
|---|---|
| [page-cro](/Users/rogergv/.agents/skills/page-cro/SKILL.md) | Auditoría de propuesta, CTA, evidencia, objeciones y fricción. |
| [form-cro](/Users/rogergv/.agents/skills/form-cro/SKILL.md) | Revisión de campos, esfuerzo, consentimiento y flujo de registro. |
| [marketing-psychology](/Users/rogergv/.agents/skills/marketing-psychology/SKILL.md) | Interpretación de control, tangibilidad, prueba y compromiso gradual. |
| [copywriting](/Users/rogergv/.agents/skills/copywriting/SKILL.md) | Guiones y copy originales, sin trasladar promesas ajenas. |
| [landing-page-generator](/Users/rogergv/.agents/skills/landing-page-generator/SKILL.md) | Estructura y prototipo reutilizable. |
| [competitive-product-benchmarking](/Users/rogergv/.agents/skills/research/competitive-product-benchmarking/SKILL.md) | Clasificación y comparación normalizada de alternativas. |
| [market-research](/Users/rogergv/.agents/skills/market-research/SKILL.md) | Segmentación, señales de demanda y límites de dimensionamiento. |
| [grounded-citations](/Users/rogergv/.agents/skills/research/grounded-citations/SKILL.md) | Registro de fuentes y verificación de referencias del digest. |
| [ab-test-setup](/Users/rogergv/.agents/skills/ab-test-setup/SKILL.md) | Hipótesis, métricas, asignación y cálculo ilustrativo de muestra. |

Se aplicaron las skills pertinentes al encargo. No se activaron habilidades ajenas al análisis, como publicación, envíos comerciales o compra de herramientas.

### Límites que importan

- Los precios y páginas pueden cambiar después de esta fecha.
- No se comprobó cuál de las ofertas VIP contradictorias se entrega hoy.
- La transcripción es automática, con revisión de los fragmentos y cifras principales; no es una transcripción oficial.
- Las capturas del video se incluyen como evidencia de análisis, no como activos para una campaña propia.
- La revisión original fue de escritorio; la comprobación del prototipo y sus límites se registran en [evidencia/validacion-entregables.md](evidencia/validacion-entregables.md).
