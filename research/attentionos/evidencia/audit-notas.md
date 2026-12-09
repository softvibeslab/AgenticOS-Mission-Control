# Método y límites de la auditoría

Fecha de corte: **2026-12-08**, America/Cancun.

## Inspección

- Homepage leída mediante web y HTML público; contenido comercial, enlaces y medios inspeccionados.
- URL de training: el acceso inicial por web y por `urllib` devolvió error/403. Otro acceso público logró obtener su HTML. No se trató el documento de error como página comercial.
- El wrapper contiene un iframe a `https://jake-colton-webinar.vercel.app/jake/oto/`. El contenido del iframe se descargó y auditó por separado.
- El navegador confirmó los campos del formulario LeadConnector. No se envió el formulario y no se completó el checkout.
- `webinar-confirmation.js` calcula el siguiente domingo de 16:30 en America/New_York. La existencia de ese texto no acredita reserva real ni confirma la celebración del evento.
- Los medios se verificaron separadamente por el agente principal. El informe diferencia el bucle mudo de homepage del mensaje hablado de Jake.

## Análisis mecánico ejecutado

Herramienta: `/Users/rogergv/.agents/skills/page-cro/scripts/conversion_audit.py`.

```sh
python3 conversion_audit.py --file /tmp/attentionos-home.html --json
python3 conversion_audit.py --file /tmp/attentionos-landing.html --json
python3 conversion_audit.py --file /tmp/attentionos-landing-iframe.html --json
```

Los nombres de los archivos temporales indican el contenido exacto auditado; los HTML completos no forman parte del paquete entregado. Los JSON de salida sí están en esta carpeta.

| Salida | Documento | Score | Límite principal |
|---|---|---:|---|
| `audit-home.json` | Homepage | 46/100 | No reconoce clases utilitarias de CTA ni testimonios con la estructura presente; no inspecciona el iframe del formulario |
| `audit-landing.json` | Wrapper externo | 23/100 | No sigue el iframe; es una medición del contenedor vacío de contenido visible |
| `audit-landing-iframe.json` | Página VIP real | 71/100 | No evalúa checkout dinámico, exactitud de las promesas, fechas ni consistencia con el video |

El script usa un umbral de posición de elementos HTML para aproximar el primer pantallazo. No es una medición del viewport. Su señal de prueba social puede activarse por palabras sin que exista un testimonio. No equivale a Lighthouse, accesibilidad, rendimiento, usabilidad ni conversión.

## Formulario

Se leyó la skill `form-cro` y su script `form_field_analyzer.py`. No se ejecutó ese analizador sobre un formulario reconstruido: faltó acceso al HTML renderizado del proveedor. El HTML de homepage contiene el iframe, no los campos. Producir un score habría creado una precisión ficticia.

La auditoría manual usa observación del navegador y extracción de la URL pública del formulario. Campos visibles: nombre, teléfono y email, indicados como obligatorios; una casilla de SMS no marcada; botón genérico de envío. No se verificaron atributos nativos `required`/`autocomplete`, mensajes de error, estado tras envío ni comportamiento del backend.

## Distinciones que deben conservarse

1. Hecho observado en una web ≠ cumplimiento verificado del servicio.
2. Claim de un testimonio ≠ resultado típico ni garantía.
3. Código público gratuito ≠ implementación o mantenimiento incluidos.
4. Oferta DIY/VIP ≠ servicio DFY de la homepage.
5. Precio anunciado en página ≠ cargo probado en checkout.
6. Banner de confirmación ≠ registro real.
7. Score de patrones HTML ≠ tasa de conversión.

## Skills utilizadas

- [page-cro](/Users/rogergv/.agents/skills/page-cro/SKILL.md): siete dimensiones, auditoría mecánica, mejoras, experimentos y alternativas de copy.
- [form-cro](/Users/rogergv/.agents/skills/form-cro/SKILL.md): justificación de campos, fricción, errores, móvil y métricas.
- [marketing-psychology](/Users/rogergv/.agents/skills/marketing-psychology/SKILL.md): mecanismos de decisión, distinguiendo hechos e hipótesis.

Las afirmaciones genéricas numéricas del script de formularios no se presentan como datos de AttentionOS. No hubo analytics de la empresa, prueba A/B, compra ni inscripción real.
