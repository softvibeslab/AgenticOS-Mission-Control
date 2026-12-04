# Postulación a créditos de nube · kit (27-11-2026)

**Meta:** conseguir créditos de Google (Start, USD 2.000), AWS (Founders, USD 1.000–5.000) y Microsoft (entrada, USD 1.000–5.000) sin dilución, para pagar cómputo y modelos (Gemini, Bedrock, Azure OpenAI) de los agentes.
**Base:** informes verificados en [../fondos/1259_…/informe.md](../fondos/1259_google-for-startups-cloud-program-creditos-de-google-cloud/informe.md), [../fondos/1257_…/informe.md](../fondos/1257_aws-activate-creditos-de-nube-para-startups/informe.md) y [../fondos/1258_…/informe.md](../fondos/1258_microsoft-for-startups-creditos-de-azure/informe.md).
**Textos listos para copiar:** [textos_formularios.md](textos_formularios.md).

## Diagnóstico: hoy no se puede postular
Los tres programas piden lo mismo, y hoy falta todo:

| Requisito | Estado al 27-11 | Evidencia |
|---|---|---|
| Sitio web propio del producto (no placeholder) | ❌ `agenticvibes.cloud` muestra «Parked Domain»; `agentios.softvibes.art` es una demo del cerebro 3D | Revisión HTTP del 27-11 |
| Correo con el mismo dominio del sitio (Gmail no sirve) | ❌ `agenticvibes.cloud` no tiene registros MX | `dig MX` |
| Producto de software con MVP demostrable | ⚠️ AgenticOS figura como «plataforma prevista» en los documentos MIFA. Lo que funciona hoy: aisales (Sales Academy), el experto de mifabrain y los agentes Hermes | `app-mifa/02_DOCUMENTOS_BORRADOR.md`, `PLAN_MIFA_A_B.md` |
| Presentarse como producto, no como agencia o consultora | ⚠️ Google excluye agencias, consultoras y dev shops; Microsoft rechaza sin explicar el motivo | Informes 1259 y 1258 |
| Entidad (persona física con actividad empresarial o sociedad) | ❓ No sé si tienes RFC con actividad empresarial | — |
| Tarjeta para la facturación (GCP billing, AWS en plan de pago) | ❓ La tienes que poner tú | — |

**Riesgo de marca:** «AgenticOS» ya lo usan agenticos.com (EE. UU., «operating layer for agents») y agenticos.mx (InnovaBlack, México). Un revisor puede confundirte o dudar del sitio. Tu dominio es `agenticvibes.cloud`, registrado el 16-11-2026 y con vencimiento el 16-11-2027.

## Plan (orden recomendado)
| Paso | Qué | Quién | Tiempo |
|---|---|---|---|
| 1 | Decidir marca y producto que postulan (ver «Decisiones») | Roger | 5 min |
| 2 | Activar correo `roger@<dominio>` en la cuenta de Hostinger dueña de `agenticvibes.cloud` (Hostinger Mail o Zoho gratis). **No contratar Google Workspace de pago:** invalida Google Start durante 90 días | Roger (esa cuenta no está conectada a mis MCP) | 15 min |
| 3 | Publicar el sitio de producto: una página con qué hace, para quién, demo, fundador y contacto. Yo lo redacto y armo; **tú lo revisas y lo reescribes con tu voz**, porque Google puede rechazar sitios «generados mayormente con IA» | Claude arma, Roger edita, Roger o Claude publican | 1–2 h |
| 4 | Demo pública: un video de 2 minutos o un enlace de prueba del MVP | Roger graba; Claude prepara el guion | 30 min |
| 5 | **Google for Startups Cloud – Start** (primero: el más alineado con agentes, respuesta en 5–7 días) | Roger envía con mis textos | 20 min |
| 6 | **AWS Activate Founders** (cuenta AWS en plan de pago y Builder ID) | Roger | 20 min |
| 7 | **Microsoft for Startups** (último: verificación de negocio más estricta; usar una cuenta Microsoft **nueva** que nunca haya activado Azure ni el trial) | Roger | 20 min |
| 8 | Registrar aprobaciones y vencimientos en `refresh_targets.md` y apuntar el uso a Gemini, Bedrock y Azure OpenAI | Claude | — |

## Decisiones (necesito tus respuestas)
1. **¿Qué producto postula?**
   - A) AgenticOS como plataforma de agentes para PYMEs, con una demo real de agentes.
   - B) La app de Sales Academy (aisales), que es software que ya funciona, pero se comparte con Chris y Juan.
   - C) Otro.
2. **¿Marca y dominio?** «AgenticVibes» en `agenticvibes.cloud` (es tuyo y evita el choque con agenticos.com/.mx) o mantener «AgenticOS» en ese dominio.
3. **¿Tienes RFC con actividad empresarial** (o una sociedad)? Microsoft lo pedirá en la verificación; Google y AWS probablemente no.
4. **¿Qué demo es pública?** Un video basta para el formulario; un enlace de prueba es mejor.

## Trampas a evitar
- Usar un correo distinto al dominio del sitio, o que la cuenta de facturación de GCP la administre otro correo.
- Haber activado antes Azure o el trial con la misma cuenta: bloquea la oferta inicial de Microsoft.
- Un sitio que venda «servicios de implementación de IA» en lugar de un producto.
- Inflar etapa, tracción o equipo: los tres verifican, y un rechazo de Microsoft no se puede apelar.
- Los créditos no son efectivo, vencen y no se transfieren.

## Estado al 27-11 (tarde) · decisiones tomadas
- **Postulan dos productos por separado:** AgenticVibes (100 % de Roger) y, después, Sales Academy (requiere acuerdo de Chris y Juan).
- **Marca:** AgenticVibes en `agenticvibes.cloud`. Producto que se presenta: el cerebro de conocimiento con el experto que cita, es decir, la tecnología de mifabrain. **No** se presenta aisales, porque pertenece a Sales Academy.
- **Entidad:** sin alta fiscal todavía, así que van **solo Google Start y AWS Founders**. Microsoft queda para después del RFC.
- **Sitio:** publicado en el VPS (`/srv/agenticvibes-site`, Caddy `agenticvibes.cloud` y redirección de `www`). Fuente: `skool_agency/hermes-mifa/agenticvibes-site/public/index.html`. Se activa en cuanto cambie el DNS.

### Lo que te toca a ti (en la cuenta de Hostinger dueña de agenticvibes.cloud)
1. **DNS:** cambia el registro **A de `@`** de `2.57.91.91` a **`2.25.231.154`**. Deja `www` como CNAME a `@`. **No toques** los registros de `mcp`, `coolify`, `apps`, `aisales`, `mirofish` ni `alertas`. Caddy emitirá el certificado solo, en minutos.
2. **Correo:** crea `roger@agenticvibes.cloud` (Hostinger Mail o Zoho Mail gratis) y agrega sus registros MX, SPF y DKIM en esa misma zona. **No uses Google Workspace de pago.**
3. **Texto del sitio:** reescribe con tu voz la sección «Hablemos» (y lo que quieras), con tu apellido y una línea sobre ti. Google puede rechazar sitios «generados mayormente con IA». Dime los cambios o edita el HTML y lo subo.
4. **Video de 2 minutos** con el guion de `textos_formularios.md` (súbelo a YouTube como «no listado»).
5. **Avísame** y verifico el sitio, el correo y el HTTPS. Luego envías **Google Start** y **AWS Founders** con los textos.

### Vía Sales Academy (pendiente)
Requiere: (a) acuerdo de Chris y Juan para postular la empresa y la app aisales; (b) dominio y correo propios de Sales Academy, sin usar `softvibes.art`; (c) definir quién es el titular. Los créditos quedan a nombre de esa entidad.

## Actualización 27-11 (noche) · cambio de dominio y correo
- `agenticvibes.cloud` **no está** en ninguna cuenta de Hostinger conectada; se creó el 16-nov en otra cuenta. Se descartó para postular.
- **Correo para postular:** `rgarciavital@softvibes.pro`. Es un buzón de Hostinger ya activo, con MX, SPF, DKIM y DMARC en la cuenta conectada.
- **Sitio del producto:** **https://agenticvibes.softvibes.pro**, publicado en el VPS por Caddy. Registro A creado por MCP en la zona softvibes.pro. Pie: «AgenticVibes, un producto de Softvibes».
- **Riesgo:** la raíz `softvibes.pro` muestra una landing de servicios («elegimos juntos el primer rol…») y la zona aloja proyectos de clientes, un perfil que se lee como agencia. En el formulario pon siempre **el subdominio del producto** como sitio web. Si Google pide que el correo coincida exactamente con el dominio del sitio, la salida es apuntar `softvibes.pro` a la página del producto, cosa que decide Roger.
- Guías nuevas: [guia_seccion_hablemos.md](guia_seccion_hablemos.md) y `skool_agency/hermes-mifa/agenticvibes-site/video/GUIA_VIDEO.md`.
- Se retiró de Caddy el bloque de `agenticvibes.cloud`; hay respaldos `Caddyfile.bak-*-agenticvibes*`.
