# Fuentes y procedencia

## Material del proyecto revisado

- `App/spec.md`: visión, conceptos, SPEC-00 a SPEC-14, MVP-01 a MVP-09 y decisiones abiertas.
- `App/validacionhermes.md`: validación técnica, límites de la evidencia, contratos propuestos y diferencias entre piloto guiado y conectado.
- `App/BRIEF_DISENO_APP_AGENTICOS.md`: traducción previa del producto a pantallas, navegación y estados.
- `App/muse/radio/BASE_CONOCIMIENTO_RADIO_AGENTICOS.md`: concepto, bloques, formato editorial y operación personal de Radio.
- `App/muse/radio/REQUERIMIENTOS_FUNCIONALES_RADIO_AGENTICOS.md`: RF-01 a RF-07, prioridades y alcance declarado.
- `App/muse/radio/SPECS_RADIO_AGENTICOS.md`: SPEC-RA-01 a SPEC-RA-08.
- `App/muse/radio/PROMPT_STITCH_RADIO_AGENTICOS.md`: dirección visual cálida y propuestas de pantallas de Radio.
- `brandbook/index.html`: tokens, tipografía, símbolos SVG, iconografía, componentes y referencias de marca de noviembre de 2026.
- `brand-kit/README.md`, `brand-kit/logos/`, `brand-kit/_fuente/fonts/`, `brand-kit/web/` y `brandbook/img/`: recursos exportados y licencias de fuentes.

Se prioriza el kit negro/verde de noviembre sobre las sugerencias históricas violeta/cyan de `BRAND_ASSETS.md`.

## Formato DESIGN.md

La estructura de secciones y los tokens se prepararon tomando como referencia la [especificación oficial de Google Labs](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md). La [herramienta oficial de validación](https://github.com/google-labs-code/design.md) se utilizó para comprobar el archivo. El resultado y la versión de la herramienta quedan en `VALIDATION.json`.

Se usan tokens compatibles con el validador instalado. Los tiempos de animación quedan explícitos en la sección de movimiento; la jerarquía móvil utiliza un token plano para conservar compatibilidad de importación.

## Qué es original y qué se preparó para esta entrega

Los logos, fuentes, favicons y referencias visuales se copiaron sin modificar. Los doce iconos `i-*` se extrajeron de los símbolos del brandbook conservando sus geometrías. Los iconos `app-*` son complementos originales preparados para la interfaz y se identifican como tales.

`DESIGN.md`, los briefs, el mapa de pantallas, la guía de integración, el catálogo HTML, los tokens CSS y las composiciones PNG son materiales de esta entrega. Las imágenes de composición son ejemplos de diseño, no evidencia de un producto funcionando.

Los valores de marca existentes se mantienen. Espaciado de la app, jerarquía responsive, estados, colores semánticos y hex específicos del subtema Radio son propuestas de diseño documentadas, no afirmaciones de aprobación comercial.

## Alcance de la revisión

Se revisaron los archivos locales. Las declaraciones históricas de operación de Radio vía Muse, Space y Spotify se mantienen como declaraciones de sus documentos; no se verificaron cuentas ni servicios en esta entrega. No se incluyen IDs personales de show/voz/playlist, episodios privados ni paneles de administración. Tampoco se mezclan las bóvedas de miembros con la estación personal.

No se incluyeron archivos de pruebas de seguridad, perfiles de navegador, secretos, credenciales ni carpetas de dependencias. No se contactó ni modificó ningún proyecto de Stitch. El ZIP contiene una entrega local para que el usuario la comparta.
