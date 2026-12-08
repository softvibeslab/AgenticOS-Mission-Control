# AgenticOS by Softvibes — Paquete para Stitch

Paquete preparado el 4 de diciembre de 2026. Contiene el sistema visual, los requisitos de producto, los recursos de marca y referencias de composición para diseñar la app en Stitch. Incluye el módulo Radio AgenticOS, con su alcance y tema visual diferenciados.

## Qué cargar en la pantalla “Start with your design”

1. Descomprime el ZIP. El ZIP sirve para transportar el paquete; en la pantalla mostrada se cargan los archivos extraídos.
2. En **Upload a DESIGN.md file**, selecciona `DESIGN.md`. También puedes pegar su contenido en el campo superior.
3. En **Upload code, images, fonts and logos**, añade primero:
   - `previews/01-brand-board.png`.
   - `previews/02-icon-catalog.png`.
   - `previews/03-dashboard-reference.png`.
   - `assets/logos/png/agenticos-horizontal-by-color-sobre-oscuro-2400.png`.
   - `assets/fonts/Inter.ttf` y `assets/fonts/InterTight.ttf`.
4. Para trabajar Radio, añade además `previews/04-radio-reference.png`.
5. Copia `STITCH_PROMPT.txt` en **Additional instructions**.
6. Si el proyecto permite adjuntar documentos de contexto, añade `docs/PRODUCT_BRIEF.md`, `docs/SCREEN_MAP.md` y `docs/RADIO_BRIEF.md`. Si ese cuadro solo acepta medios/código, pega el contenido de esos documentos en el contexto o conversación del proyecto después de importar el diseño.

No necesitas un `.fig` para usar este paquete. No se incluye un archivo Figma porque no existe un diseño Figma de origen en los materiales revisados.

## Qué hay en cada archivo

| Ruta | Uso |
|---|---|
| `DESIGN.md` | Identidad visual y tokens: colores, tipografías, tamaños, espaciado, componentes, estados y tono |
| `STITCH_PROMPT.txt` | Texto listo para pegar en Additional instructions |
| `docs/PRODUCT_BRIEF.md` | Funciones de la app y separación entre MVP y evolución |
| `docs/SCREEN_MAP.md` | Pantallas, navegación, orden y estados |
| `docs/RADIO_BRIEF.md` | Radio personal, biblioteca, playlists, producción y formato editorial |
| `docs/TECHNICAL_HANDOFF.md` | Restricciones de integración y estados que afectan el diseño |
| `docs/PROVENANCE.md` | Fuentes, decisiones y procedencia del paquete |
| `docs/brand/AgenticOS-BrandBook-v1.pdf` | Brandbook original completo como referencia de marca |
| `README-ASSETS.md` | Uso y procedencia de logos, iconos, fuentes e imágenes |
| `ASSET_INDEX.html` | Catálogo visual offline; abrir en el navegador |
| `previews/` | Referencias PNG para adjuntar directamente a Stitch |
| `tokens/agenticos.css` | Estilos y variables de referencia para implementación |
| `tokens/design-tokens.json` | Tokens exportados en formato DTCG por la herramienta de DESIGN.md |
| `assets/logos/` | Logos vectoriales y versiones PNG seleccionadas |
| `assets/icons/` | Iconos extraídos, complementos de app y sprites |
| `assets/fonts/` | Inter, Inter Tight y sus licencias OFL |
| `assets/favicons/` | Iconos del sitio/app ya existentes |
| `assets/references/` | Referencias visuales de marca originales |
| `assets/ASSET_MANIFEST.json` | Procedencia y checksums de los recursos |
| `PACKAGE_MANIFEST.json` | Inventario y checksums del paquete completo |
| `VALIDATION.json` | Resultado de la revisión del paquete y del formato DESIGN.md |

## Lectura del alcance

La primera pantalla es **Inicio / Tu centro de mando**. Muestra el proyecto, la siguiente misión, el nivel, cuatro recomendaciones cuando hay contexto suficiente, el podcast, los estados de conexión y la actividad real.

El producto incluye onboarding, entrevista, diagnóstico, bóveda privada, grafo, ruta por mundos y misiones, agentes y skills, biblioteca de casos, audio personal, conexiones, privacidad, planes futuros y operación restringida. Radio añade emisión del día, biblioteca, playlist, producción y formato.

El podcast del MVP de la app es un episodio privado bajo demanda de 3–5 minutos. Radio describe un flujo personal con tres bloques posibles producidos a petición y escucha en Spotify. Sus documentos no acreditan una integración multiusuario universal ni grabación automática para todos los miembros.

Las imágenes de `previews/` son **referencias de diseño con datos de ejemplo**, no capturas de una app ya conectada. No contienen un backend, autenticación real ni reproductor de episodios privados. El paquete no modifica servicios ni publica contenido.

## Identidad y decisiones

La app principal usa la identidad negra y verde del kit de noviembre de 2026. Radio conserva como propuesta de diseño su subtema cálido dentro de su propia vista. Los colores cálidos exactos, tamaños de la interfaz, layouts y complementos iconográficos se documentan como traducciones de diseño, no como nuevas decisiones comerciales.

No se fijan precios, fecha/cupo del piloto, proveedores de voz, plazos de retención ni nombres definitivos de mundos. El isotipo Nodo conserva su condición de propuesta, según el brandbook.

Se incluyen requisitos útiles para diseño e implementación, evitando incorporar identificadores personales de Spotify, IDs de voces, rutas de servidor y direcciones de paneles internos. Los documentos originales permanecen en el proyecto y no fueron modificados.
