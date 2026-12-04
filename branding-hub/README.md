# Media Hub de AgenticOS

Panel del equipo para subir y administrar la media de la marca (fotos, video, audio, logos y documentos). Lo que se marca como «Pública» aparece en la sección **Media del equipo** de la galería del kit.

- **Panel:** https://agenticos.softvibes.art/branding/hub/
- **Galería pública:** https://agenticos.softvibes.art/branding/
- **Acceso:** usuario `agenticos`. La contraseña está en `../agenticos-club/PRIVADO/branding-hub-acceso.txt`, que no se publica. En el servidor solo vive su hash bcrypt.

## Qué hace

- Subes varios archivos a la vez, arrastrándolos o eligiéndolos, con barra de progreso. Límite: 200 MB por archivo (el que da el hosting).
- Tipos aceptados: jpg, png, webp, gif, svg, mp4, m4v, mov, webm, mp3, m4a, wav, pdf, ai, eps, psd y zip. Se valida la extensión **y** el contenido real del archivo.
- Para cada archivo puedes cambiar el título, la categoría y las etiquetas, hacerlo público o privado, copiar su enlace, descargarlo o eliminarlo. También hay filtros por categoría y un buscador.
- Las imágenes generan una miniatura automática. Los PDF (y los .ai compatibles) muestran su primera página como portada, y los videos un fotograma. Esas portadas las genera el navegador la primera vez que alguien abre el panel y se guardan en el servidor (re-codificadas con GD), así también aparecen en la galería pública.
- **Vista previa:** clic en la portada o en «Vista previa» abre el visor a pantalla completa: imagen en tamaño real, video, audio y PDF con todas sus páginas (contador de página). Se navega con ‹ ›, las flechas del teclado o deslizando en el celular; Esc cierra. ZIP, PSD y EPS no tienen vista previa y ofrecen descargar.
- **Abrir ↗** abre el archivo en una pestaña nueva (el PDF con el visor del navegador).
- Los videos se pueden adelantar porque el servidor soporta peticiones Range.
- Los archivos privados solo los abre el equipo con sesión iniciada; para cualquier otra persona dan 404.

## Dónde vive la media

La media se guarda **fuera de `public_html`**, en `/home/u641670749/domains/agenticos.softvibes.art/agenticos-branding-media/` (archivos, miniaturas y `media.json`). Por eso **no se borra al redesplegar** el sitio; se comprobó el 27-11-2026. Para respaldarla, descarga esa carpeta desde el Administrador de archivos de hPanel.

Si algún día el hosting no permitiera escribir ahí, el panel muestra un aviso amarillo y usa `hub/_datos/`. Esa carpeta sí se borra al redesplegar.

## Seguridad

- Sesión con cookie `HttpOnly`, `Secure` y `SameSite=Strict`, y token CSRF en todas las acciones.
- Tras 6 intentos fallidos, la IP se bloquea 15 minutos.
- Se rechazan los archivos `.php` y los que no son lo que dicen ser.
- Los SVG se sirven con `CSP sandbox`, así que no pueden ejecutar scripts.
- `config.php` y `lib.php` no se pueden abrir desde el navegador (403).
- El CDN de Hostinger no guarda copia de la media (`Cache-Control: private`), así que borrar u ocultar un archivo surte efecto al instante.

## Publicar cambios

`agenticos.softvibes.art` se arma con tres partes y se despliega con `hosting_deploy` (conexión `softvibes-hosting`):

```
paquete/
├── .htaccess, index.html            ← agenticos-club/redirect-agenticos-softvibes-art/  (todo lo demás → 301 agenticos.club)
└── branding/                        ← brand-kit/  +  AgenticOS-BrandKit-v1.zip
    └── hub/                         ← branding-hub/hub/
```

Antes de publicar cambios del hub, corre la prueba E2E en local (con `php -S`) y, después de publicar, contra el sitio real. Hace login, subidas, rechazos, Range, caché, limpieza y logout, y **borra lo que sube**:

```bash
node pruebas/e2e.cjs https://agenticos.softvibes.art ../agenticos-club/PRIVADO/branding-hub-acceso.txt --remoto
```

Prueba de la vista previa (portadas, visor, «Abrir», seguridad de la acción `miniatura`). Solo borra lo que ella sube:

```bash
node pruebas/e2e-vista.cjs https://agenticos.softvibes.art ../agenticos-club/PRIVADO/branding-hub-acceso.txt ../brandbook/AgenticOS-BrandBook-v1.pdf --remoto
```

Las dos pruebas respetan la media del equipo: anotan lo que ya había y solo eliminan sus propios archivos. La original prueba al final el bloqueo por fuerza bruta en local, así que bloquea tu IP local 15 minutos (borra `intentos.json` del almacenamiento local para repetir).

## pdf.js y caché

- pdf.js 6.5.438 (build *legacy*, Apache-2.0) vive en `hub/vendor/pdfjs/`, sin CDN. Se quitó el motor de scripts de PDF (quickjs): el visor nunca ejecuta JavaScript de un PDF y usa `isEvalSupported: false`.
- `hub/.htaccess` declara `.mjs` como JavaScript y `.wasm`; sin eso los módulos no cargan en LiteSpeed.
- El CDN y los navegadores guardan CSS/JS hasta 7 días. Por eso `hub.css` y `vista.js` llevan `?v=<fecha del archivo>` (y pdf.js `?v=<versión>`): un cambio se ve al instante. Si agregas otro recurso al hub, versiónalo igual.

## Cambiar la contraseña

```bash
php -r 'echo password_hash("NUEVA-CONTRASEÑA", PASSWORD_BCRYPT, ["cost"=>12]), "\n";'
```

Pega el hash en `HUB_HASH` (`hub/config.php`), actualiza el archivo de `PRIVADO/` y vuelve a publicar.
