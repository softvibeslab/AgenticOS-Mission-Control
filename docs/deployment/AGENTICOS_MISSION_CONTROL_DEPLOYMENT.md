# AgenticOS Mission Control — Deployment en VPS

Fecha: 2026-07-02
Estado: desplegado en VPS con nginx

## URL pública

Actual por IP:

http://76.13.231.12/agenticos/

Subdominio público con HTTPS:

https://agenticos.salesmastersminds.com/

DNS configurado:

- Host: `agenticos`
- Dominio: `salesmastersminds.com`
- Valor/IP: `76.13.231.12`

Certificado emitido con:

```bash
certbot --nginx -d agenticos.salesmastersminds.com --non-interactive --agree-tos --redirect
```

Certificado:

- `/etc/letsencrypt/live/agenticos.salesmastersminds.com/fullchain.pem`
- Expira: 2026-09-30
- Renovación automática: configurada por Certbot

## Rutas locales

Workspace fuente:

`/root/softvibeslab-agentic-community`

Dashboard homologado fuente:

`/root/softvibeslab-agentic-community/dashboard/agenticos_mission_control.html`

Deploy estático nginx:

`/var/www/html/agenticos/index.html`

## Archivos publicados

- `/var/www/html/agenticos/index.html`
- `/var/www/html/agenticos/agenticos_mission_control.html`
- `/var/www/html/agenticos/agenticos-dashboard.seed.json`
- `/var/www/html/agenticos/agenticos_resources.json`
- `/var/www/html/agenticos/assets/agenticos/`

## Arquitectura

- Nginx ya estaba activo en el VPS.
- Se publicó como carpeta estática bajo el root default `/var/www/html`.
- La ruta por IP sigue disponible en `/agenticos/` sin tocar dominios existentes ni proxies de `salesmastersminds.com`, `hermes.salesmastersminds.com` o `agent.salesmastersminds.com`.
- También quedó creado un server block dedicado para `agenticos.salesmastersminds.com`:
  - `/etc/nginx/sites-available/agenticos-salesmastersminds.conf`
  - `/etc/nginx/sites-enabled/agenticos-salesmastersminds.conf`
- Certbot convirtió el server block a HTTPS y agregó redirección HTTP → HTTPS.
- No hay backend ni secretos en el deploy.
- Persistencia del dashboard: `localStorage` del navegador + export/import JSON.

## Smoke test ejecutado

```bash
nginx -t
systemctl reload nginx
curl -I http://127.0.0.1/agenticos/
curl -I http://76.13.231.12/agenticos/
curl -sI https://agenticos.salesmastersminds.com/
curl -s https://agenticos.salesmastersminds.com/ | grep -Eo 'SoftvibesLab × AgenticOS|Mission Control'
certbot certificates
```

Resultado:

- Nginx config: OK.
- Nginx activo: OK.
- Local HTTP por ruta `/agenticos/`: 200 OK.
- Public IP HTTP por ruta `/agenticos/`: 200 OK.
- Subdominio HTTPS: 200 OK.
- Certificado Let's Encrypt emitido para `agenticos.salesmastersminds.com`.
- Contenido esperado: `SoftvibesLab × AgenticOS Mission Control`.

## Nota de seguridad

La URL de producción ya es HTTPS:

`https://agenticos.salesmastersminds.com/`

La URL por IP queda como acceso técnico de respaldo:

`http://76.13.231.12/agenticos/`

No se publicaron secretos ni backend. El dashboard es estático.

## Próximo paso recomendado

1. Revisar visualmente el dashboard en el navegador.
2. Subir a GitHub los cambios homologados si se desea versionar/publicar el código.
3. Si se quiere otro dominio final, repetir el mismo patrón DNS + nginx + Certbot para `missioncontrol.softvibeslab.com` o `agenticos.softvibeslab.com`.
