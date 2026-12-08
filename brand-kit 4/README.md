# AgenticOS · Kit de marca para redes y web

Generado el 27-11-2026 a partir del [Brand Book v1.0](../brandbook/AgenticOS-BrandBook-v1.pdf). Para ver todo de un vistazo, abre `index.html`.

- **Colores:** Negro Sistema `#070B0B`, Verde Agente `#2EF59B`, Blanco Señal `#F5F7F4`, Cristal `#C3F7E6` y Esmeralda `#0B7A4B` (el verde para fondos claros).
- **Tipografías:** Inter Tight (titulares) e Inter (texto). Las dos tienen licencia libre OFL y vienen en `_fuente/fonts/`.

## 1. Logos (`logos/`)

| Versión | Úsala para |
|---|---|
| `horizontal` | La versión principal: encabezados, firmas, portadas |
| `horizontal-by` | Cuando hay que nombrar a Softvibes (propuestas, contratos, web) |
| `vertical` / `vertical-by` | Espacios cuadrados o angostos: merch, gafetes, pantallas de carga |
| `logotipo` / `logotipo-by` | Solo texto, cuando el isotipo ya aparece cerca |
| `isotipo` | Avatares, favicon, ícono de app, marca de agua |

Cada versión viene en cuatro colores:

- **`color-sobre-oscuro`:** la principal.
- **`color-sobre-claro`:** con «OS» en esmeralda.
- **`negro` y `blanco`:** una sola tinta, para grabado, bordado, sellos y fotocopias.

Hay tres formatos:

- **`svg/`:** vectorial, con el texto convertido a trazos. Funciona en Figma, Canva e Illustrator sin instalar fuentes.
- **`pdf/`:** vectorial, para imprenta.
- **`png/`:** fondo transparente, en 3 o 5 tamaños por versión.

Reglas de uso (detalle en el brandbook):

- No estires, no cambies colores y no le pongas resplandor al logotipo.
- Deja alrededor un espacio libre igual a la altura de la «O».
- Tamaño mínimo: 96 px de ancho (o 25 mm impreso). El isotipo solo, 24 px (u 8 mm).

## 2. Redes (`redes/`)

Medidas recomendadas por cada plataforma a noviembre de 2026. Si alguna cambia, regenera con `_fuente/` (sección 4).

| Plataforma | Archivo | Medida | Dónde se sube / nota |
|---|---|---|---|
| **Todas** | `perfil/avatar-oscuro-1080.png` | 1080×1080 | Foto de perfil universal. El isotipo cabe en el recorte circular |
| | `perfil/avatar-verde-1080.png` · `avatar-claro-1080.png` | 1080×1080 | Alternativas para destacar en listas con fondo claro |
| **YouTube** | `youtube/banner-2560x1440.png` | 2560×1440 | Personalizar canal → Imagen del banner. Texto dentro de la zona segura de 1546×423 al centro |
| | `youtube/perfil-800.png` | 800×800 | Foto del canal |
| | `youtube/marca-de-agua-150.png` | 150×150 transparente | Personalizar canal → Marca de agua del video |
| | `youtube/miniatura-*.png` | 1280×720 | Miniatura de video (ejemplo y plantilla) |
| **Instagram** | `instagram/perfil-1080.png` | 1080 (se ve a 320, circular) | Foto de perfil |
| | `instagram/post-1080x1080-tagline.png` | 1:1 | Publicación fija o de presentación |
| | `instagram/post-1080x1350-taller.png` | 4:5 | Anuncio del taller. La cuadrícula del perfil lo recorta a 3:4, por eso lleva aire arriba y abajo |
| | `instagram/story-1080x1920-taller.png` | 9:16 | Historia. Pon el sticker de enlace sobre «Aparta tu lugar» |
| | `instagram/destacadas/*.png` | 1080×1920 | Portadas de destacadas: taller, comunidad, agentes, recursos, preguntas, resultados |
| **Facebook** | `facebook/portada-1640x624.png` | 1640×624 | Portada de la página. En celular se recortan los lados, por eso el texto va al centro |
| | `facebook/perfil-1080.png` | 1080 | Foto de perfil de la página |
| | `facebook/evento-1920x1005-taller.png` | 1920×1005 | Portada del evento del taller |
| | `facebook/story-1080x1920-taller.png` | 9:16 | Historia |
| **TikTok** | `tiktok/perfil-1080.png` | 1080 (mínimo 200, circular) | Foto de perfil |
| | `tiktok/portada-video-1080x1920.png` | 9:16 | Portada de video. Deja libre el tercio inferior para el texto de TikTok |
| **WhatsApp** | `whatsapp/perfil-640.png` | 640×640 | Foto del número o de WhatsApp Business |
| | `whatsapp/icono-grupo-taller-640.png` | 640×640 | Ícono del grupo de avisos del taller (fondo bosque, para distinguirlo) |
| | `whatsapp/estado-1080x1920-taller.png` | 9:16 | Estado |
| | `whatsapp/vista-previa-enlace-1200x630.png` | 1200×630 | Lo que se ve al compartir agenticos.club. WhatsApp la toma sola del sitio (sección 3); este archivo es para mandarla como imagen |
| **Skool** | `skool/perfil-512.png` | 512×512 | Ícono del grupo |
| | `skool/portada-grupo-1084x576.png` | 1084×576 | Portada de la página «About» |
| | `skool/portada-curso-*.png` | 1460×752 | Portadas del Classroom (ejemplo y plantilla) |
| **LinkedIn** | `linkedin/banner-personal-1584x396.png` | 1584×396 | Perfil personal. La foto tapa la esquina inferior izquierda, por eso el texto va a la derecha |
| | `linkedin/banner-pagina-1128x191.png` | 1128×191 | Página de empresa |
| | `linkedin/perfil-400.png` · `post-1200x627.png` | | Perfil y publicación con enlace |
| **X** | `x/header-1500x500.png` · `x/perfil-400.png` | | Encabezado y perfil |
| **Zoom / Meet** | `zoom/fondo-virtual-*.jpg` | 1920×1080 | Fondo virtual. El centro queda libre para la persona |
| **Correo** | `correo/firma-600x150.png` | 600×150 | Insértala a 300×75 para que se vea nítida en pantallas retina |

## 3. Web (`web/`)

`favicon.ico`, `favicon.svg`, `favicon-16/32/48.png`, `apple-touch-icon.png` (180), `favicon-192/512.png` (Android), `og-image-1200x630.png` y `og-image-taller-1200x630.jpg`.

> Desde el 27-11-2026, agenticos.club usa `og-image` en el inicio y `og-image-taller` en /taller/. Es la imagen que aparece al compartir el enlace en WhatsApp, Facebook, LinkedIn y X. Si WhatsApp o Facebook siguen mostrando la vista previa anterior, la tienen en caché: en Facebook se refresca con el [Depurador de contenido compartido](https://developers.facebook.com/tools/debug/).

## 4. Regenerar o crear piezas nuevas (`_fuente/`)

- `logos.py` genera los 28 SVG con kerning real (HarfBuzz) y texto convertido a trazos.
- `export-logos.cjs` exporta los PNG y los PDF.
- `kit.cjs` contiene las plantillas de redes (HTML) y las renderiza a medida exacta con Playwright. Para hacer otra portada de curso o miniatura, copia una llamada `course(...)` o `thumb(...)` y cambia el texto.

```bash
cd _fuente
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
.venv/bin/python logos.py ../logos/svg
node export-logos.cjs ..
node kit.cjs ..
```

Requisito: Node con Playwright y Chromium instalados.

## Pendientes

- El isotipo «Nodo» sigue siendo una **propuesta** del brandbook. Si lo cambias, regenera todo con `_fuente/`.
- Las ilustraciones son vectores CSS (placas de cristal en isométrico). Para fotos 3D con más textura habría que generar renders nuevos en alta resolución.
