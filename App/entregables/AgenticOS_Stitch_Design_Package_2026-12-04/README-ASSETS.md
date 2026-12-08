# Assets para Stitch

Este paquete conserva los originales del kit de marca y extrae los símbolos embebidos del brandbook a archivos utilizables. Los archivos fuente no se modificaron.

## Qué usar primero

- Logo de cabecera oscura: `assets/logos/svg/agenticos-horizontal-by-color-sobre-oscuro.svg`. Su PNG equivalente está en `assets/logos/png/`.
- Fondo claro: variante `color-sobre-claro`, que cambia el verde a esmeralda para legibilidad.
- Referencia visual general: `assets/references/og-image-1200x630.png`.
- Bóveda: `assets/references/obj-boveda.jpg` y `cover-boveda.png`.
- Grafo: `assets/references/obj-cerebro.jpg` y `cover-cerebro.png`.
- Tipografías: Inter Tight para títulos, Inter para interfaz/cuerpo. Se incluyen ambos TTF y sus licencias OFL. JetBrains Mono se menciona como tipografía de apoyo en el brandbook pero no estaba en los archivos locales; no se incluye una fuente sustituta bajo su nombre.

## Inventario

- 28 logos SVG originales, con versiones horizontal, vertical, logotipo e isotipo.
- 12 logos PNG originales de alta resolución seleccionados para fondos claros/oscuros.
- 12 iconos de interfaz extraídos del brandbook, más su sprite.
- 24 iconos complementarios originales para la app, más su sprite, separados de los extraídos.
- 3 variantes del isotipo embebido extraídas como referencia de propuesta.
- 2 archivos de fuente y 2 licencias OFL.
- Favicons originales en SVG, ICO y PNG, incluyendo Apple Touch Icon.
- 8 imágenes originales de referencia. Son referencias de marca, materiales y composición; no representan pantallas funcionales ya implementadas.

## Iconos extraídos del brandbook

| Archivo | Uso |
|---|---|
| `i-agente.svg` | Agente |
| `i-auto.svg` | Automatización / skill |
| `i-grafo.svg` | Grafo / mapa |
| `i-doc.svg` | Documento / fuente |
| `i-check.svg` | Confirmación / resultado verificado |
| `i-chat.svg` | Entrevista / conversación |
| `i-db.svg` | Bóveda / datos |
| `i-flujo.svg` | Flujo de trabajo |
| `i-comunidad.svg` | Comunidad / personas |
| `i-avatar.svg` | Perfil / avatar |
| `i-prompt.svg` | Instrucciones / prompt |
| `i-cohete.svg` | Comenzar / misión |

Los iconos son SVG 24×24, sin relleno, trazo de 1.75 px y extremos/uniones redondeados. Utilizan `currentColor`: al insertarlos como SVG inline o sprite heredan el color CSS; al cargarlos como archivo con `<img>` el color externo no se hereda. Para un `<img>` recoloreable usar máscara CSS o una variante exportada específicamente, sin alterar el original.

El sprite de iconos extraídos está en `assets/icons/brandbook-sprite.svg`; el de complementos en `assets/icons/app-extensions-sprite.svg`. Mantener una etiqueta accesible en cada botón y ocultar los iconos decorativos a lectores de pantalla.

## Procedencia y estado

`assets/ASSET_MANIFEST.json` enumera todos los recursos con ruta de origen relativa al proyecto, tipo, tamaño y SHA-256. Los 24 complementos en `app-extensions/` se crearon para esta entrega; no son una extracción del brandbook ni copias de Lucide.

El isotipo «Nodo» está marcado como **propuesta** en el brandbook, aunque el kit ya lo incluye en logos y favicons. Los tres SVG de `brandmark-proposals/` conservan el símbolo embebido original; para cabeceras usar los logos exportados del kit. No añadir glow, deformar ni recolorear libremente el logotipo.

Las imágenes con texto son referencia visual: no copiar fechas, promesas, niveles de avance ni anuncios del material de marketing a la app.
