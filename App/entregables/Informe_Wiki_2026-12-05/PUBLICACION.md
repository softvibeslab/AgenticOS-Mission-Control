# Publicación de la wiki

Publicado el 5 de diciembre de 2026, aproximadamente 14:19 UTC, por autorización de Roger.

- URL: https://wikiagenticos.softvibes.art/
- VPS: 2.25.231.154.
- DNS Hostinger: registro A `wikiagenticos`, TTL 300, sin sobrescribir otros registros.
- Archivo servido: `/var/www/wikiagenticos.softvibes.art/index.html`.
- Solo se subió dashboard.html como index.html. No se expusieron JSON, plantilla, generador ni documentos auxiliares.
- Caddy validado antes de recargar. Se agregó un bloque nuevo y se conservó íntegra la configuración previa.
- Respaldo: `/opt/wikiagenticos/backups/20261205T141849Z/Caddyfile.before`.
- HTTPS 200 con certificado validado por curl sin omitir TLS; HTTP 308 hacia HTTPS.
- DNS autoritativo y resolver 1.1.1.1 devuelven la IP correcta.
- SHA-256 local/remoto: `e2df2eabeaf6e7b40c666146d1e0ecb396fb781affa6a00004d3aa073b9fedef`.
- App principal `/api/health` sigue respondiendo `{"status":"ok"}`.

La URL es pública, sin autenticación. X-Robots-Tag noindex/nofollow/noarchive desalienta indexación; NO es control de acceso. El dashboard sigue siendo un corte estático, no monitoreo en vivo.

Para actualizar: regenerar con build.py, respaldar index.html vigente, subir el nuevo HTML mediante archivo temporal y reemplazo atómico, comprobar hash y HTTPS. No es necesario reconstruir la app ni modificar su contenedor. No ejecutar de nuevo el script inicial de Caddy: aborta si el dominio ya existe.

Para retirar el sitio: eliminar únicamente su bloque tras comprobarlo y validar Caddy; no restaurar a ciegas el Caddyfile completo porque otros sitios pueden haber cambiado. DNS y archivos deben retirarse solo con autorización.
