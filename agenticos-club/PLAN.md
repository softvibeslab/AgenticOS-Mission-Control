# Plan · agenticos.club (landing de AgenticOS + embudo de ventas)

Fecha: 27-11-2026 · Estado: **fases 2 y 3 construidas y publicadas en agenticos.softvibes.art (vista previa); falta la fase 1 (DNS de agenticos.club, requiere el PAT de GoDaddy)**

## Estado al 27-11-2026 (tarde)
- Fuente del sitio: `agenticos-club/site/` (`/`, `/taller/`, `/taller/gracias/`, `/privacidad/`, `/comunidad` → skool.com/agenticos y redirecciones de las URL viejas). Capturas en `agenticos-club/preview/`.
- Publicado en https://agenticos.softvibes.art (Hostinger u641670749, `hosting_deploy` path=site). Píxel 967875526176150 en todas las páginas; Lead al enviar y CompleteRegistration en gracias.
- Registros en `taller/_datos/registros.csv` (403 público). **Cada deploy lo borra**: copiar antes a `skool_agency/cerebros/_secrets/agenticos_registros/`. También llegan por correo a agenticosvibes@gmail.com (caen en spam: filtro pendiente).
- La landing anterior (`hotmart-mifa/aplicacion/prueba-startup-funnel-agenticos/landing/`) queda obsoleta.
- Los anuncios deben apuntar a **/taller/**. El botón «Registrarte» de la Página de Facebook apunta a la raíz: cambiarlo a /taller/.
- Pendiente: PAT de GoDaddy → crear el sitio agenticos.club en Hostinger, cambiar el DNS y poner el 301 de agenticos.softvibes.art; decidir lo de Chris (la sección Fundadores lo muestra); fotos reales; /membresia bloqueada hasta aprobar la oferta.

### DNS (27-11-2026, tarde)
- Sitio `agenticos.club` creado en Hostinger u641670749 y landing desplegada (mismo `site/`).
- GoDaddy (cuenta de Chris, sesión importada solo con cookies de godaddy.com): **reenvío a skool.com eliminado** y **A `@` → 72.60.230.231** (TTL 600). Se conservaron los registros de ClickFunnels (`cf2mail`, TXT de verificación, SPF y DKIM) y el CNAME `www` → `agenticos.club`. No se cambiaron los servidores de nombres para no romper ClickFunnels.
- **Publicado y verificado (27-11, 13:00):** Google y Cloudflare resuelven agenticos.club → 72.60.230.231; SSL válido; http→https; `/`, `/taller/`, `/taller/gracias/` y el formulario funcionan; `/comunidad` → Skool. agenticos.softvibes.art redirige con 301 a agenticos.club conservando la ruta (bundle `redirect-agenticos-softvibes-art/`). La red local de Roger (Totalplay) intercepta DNS y tarda en ver el cambio: probar con DoH o datos móviles.
- Registros ahora en **agenticos.club** `taller/_datos/registros.csv` (cada deploy lo borra: respaldar antes).
- Pendiente: botón «Registrarte» de Facebook → https://agenticos.club/taller/ y enlace de Instagram → https://agenticos.club.

## Decisiones tomadas
- `agenticos.club` muestra la **landing de AgenticOS by Softvibes** con CTA a Skool, y aparte un **embudo de ventas**.
- Correo para las solicitudes: **rgarciavital@softvibes.pro**. Riesgo: no coincide con agenticos.club, y Google podría rechazarlo.
- Marca: **AgenticOS by Softvibes**. Reemplaza a «AgenticVibes».

## Lo que ya existe (se reutiliza)
| Pieza | Dónde | Estado |
|---|---|---|
| Landing del taller gratuito «De preguntarle a la IA a ponerla a trabajar» (15-dic, 19:00 CDMX) con formulario `registro.php`, píxel de Meta (`PageView` y `Lead`), gracias y privacidad | agenticos.softvibes.art (Hostinger u641670749) · fuente `hotmart-mifa/aplicacion/prueba-startup-funnel-agenticos/landing/` | Publicada; sin anuncios |
| Kit de la prueba de USD 10: 5 anuncios, calendario D0–D14 de WhatsApp, umbrales y oferta propuesta | `hotmart-mifa/aplicacion/PRUEBA_STARTUP_FUNNEL_AGENTICOS_2026-11-27.md` | Sin ejecutar; la oferta no está aprobada |
| Página de producto (cerebro y experto que cita) | agenticvibes.softvibes.pro (VPS) | Se fusiona en la landing |
| Guiones y prompts de video | `AgenticOS-Skool/guiones-video/` | Listos |
| Carruseles «Únete a agenticos.club» | Redes | Ya llevan tráfico al dominio |

## Mapa del sitio
```
agenticos.club/                 Landing de marca AgenticOS (página 1)
agenticos.club/taller           Embudo · registro al taller gratuito (página 2, movida desde agenticos.softvibes.art)
agenticos.club/taller/gracias   «Último paso: únete al grupo de WhatsApp»
agenticos.club/membresia        Página de venta de la oferta del D14 (se publica solo el día del evento)
agenticos.club/comunidad        301 → https://www.skool.com/agenticos  (el CTA corto de los carruseles)
agenticos.club/privacidad       Aviso de privacidad (LFPDPPP)
agenticvibes.softvibes.pro      301 → agenticos.club
agenticos.softvibes.art         301 → agenticos.club/taller
```

## Página 1 · Landing de AgenticOS (marca y producto)
**Para quién:** dueños, gerentes y profesionales en México que ya usan ChatGPT y quieren que la IA trabaje en su negocio. También le sirve al revisor de Google o AWS, que verá un producto real.

| # | Sección | Contenido | CTA |
|---|---|---|---|
| 1 | Hero | «Personas e IA trabajando juntas.» AgenticOS conecta el conocimiento de tu negocio con agentes que trabajan a tu lado, con tu aprobación | **Únete a la comunidad** (Skool) · *Taller gratuito* |
| 2 | El problema | Información regada, 14 pestañas y cada persona nueva empieza de cero | — |
| 3 | El producto (prueba real) | Cerebro de conocimiento 3D + experto que responde citando fuentes. Capturas y video demo V1 reales | Ver demo |
| 4 | Los agentes | Publicidad, redes sociales e inteligencia de negocio (los de tu video del 28-sep), rotulados como ejemplos | — |
| 5 | Garantía | «Lee y propone; lo sensible lo apruebas tú» | — |
| 6 | Ruta por niveles | Comunidad: 1 Entender → 2 Aplicar → 3 Orquestar → 4 Departamento de IA (el nivel 4 se agenda aparte) | **Únete a la comunidad** |
| 7 | Fundadores | Fotos y bios reales (ver la decisión sobre Chris) | — |
| 8 | Próximo taller | Fecha, hora y 3 promesas | **Reserva gratis** → /taller |
| 9 | Preguntas frecuentes | ¿Necesito programar? ¿Qué IA uso? ¿Qué incluye la comunidad? ¿Cuánto cuesta? | — |
| 10 | In English | Resumen de 3 líneas para revisores; contacto rgarciavital@softvibes.pro | — |

Estilo: lenguaje de tus carruseles (lima `#C6FF3D` sobre negro, tipografía condensada) en el hero y los CTA, y el cian del cerebro en la sección de producto. **Sin cifras ni testimonios inventados.**

## Página 2 · Embudo de ventas (Startup Funnel)
```
Anuncio Meta (A1–A5, USD 10 de prueba)
  → /taller (registro: nombre, WhatsApp, correo, perfil)        evento Lead
    → /taller/gracias → grupo de WhatsApp                       clic en grupo = métrica principal
      → D0–D13: bienvenida, encuesta, silencio, calentamiento D11–D13
        → D14: taller en vivo por Zoom (90 min) con demo real
          → /membresia (oferta, solo si la apruebas)             evento InitiateCheckout
            → Checkout de la membresía en Skool                   Purchase (en Skool)
              → Onboarding en la comunidad (nivel 1)
```
| Etapa | Métrica | Meta de referencia (heurística de la Clase 2, a validar) |
|---|---|---|
| Anuncio → grupo | Costo por persona en el grupo | ≤ USD 1 muy bueno · USD 1–4 normal · > 4 cambiar |
| Grupo → asistencia al taller | Show-up | ~20 % |
| Asistencia → oferta | Se quedan hasta la oferta | ~90 % |
| Oferta → compra | Cierre | ~10 % |

**Página `/membresia`:** promesa, para quién es y para quién no, qué incluye (ruta por niveles, sesión quincenal, plantillas propias, revisión de un flujo), precio, garantía, cupos **reales** (por capacidad de revisión), preguntas frecuentes y botón al checkout de Skool. **Bloqueada hasta que apruebes precio, periodo, contenido, quién imparte y garantía** (todo sigue como propuesta: USD 300/año).

## Infraestructura
1. **Alojamiento:** agregar `agenticos.club` como sitio en la cuenta de Hostinger u641670749 (MCP `softvibes-hosting`, op. `hosting_websites_create`). Es la misma cuenta del taller, así que PHP, formulario y píxel siguen funcionando sin cambios.
2. **DNS en GoDaddy (por API):**
   - `A @` → la IP que asigne Hostinger al sitio; `CNAME www` → `@`.
   - **Desactivar el reenvío** actual a Skool. Hoy `agenticos.club` resuelve a 15.197.225.128 y 3.33.251.168, las IPs del servicio de reenvío de GoDaddy.
   - No hay registros MX que tocar.
3. **Acceso a GoDaddy:** no existe un MCP de GoDaddy que edite DNS (el oficial solo busca dominios). Usaré la **API de dominios** con un **token personal (PAT)**, disponible desde abril de 2026 en cuentas con al menos 1 dominio.
4. **Despliegue:** landing en `/`, embudo en `/taller` (moviendo el código actual) y redirecciones 301 por `.htaccess`. HTTPS lo emite Hostinger.
5. **Redirecciones:** `agenticos.softvibes.art` → `/taller` y `agenticvibes.softvibes.pro` → `/`. Así no se pierde ningún enlace ya compartido.

## Fases
| # | Qué | Quién | Tiempo |
|---|---|---|---|
| 0 | Crear el PAT de GoDaddy y guardarlo en un archivo local (ver abajo). Decidir lo de Chris | Roger | 10 min |
| 1 | Sitio en Hostinger + DNS en GoDaddy + HTTPS + `/comunidad` → Skool (los carruseles funcionan desde el minuto 1) | Claude | 30 min |
| 2 | Landing de marca (página 1): texto + diseño + capturas reales | Claude; Roger revisa | 2–3 h |
| 3 | Mover el taller a `/taller`, gracias, privacidad, píxel y redirecciones | Claude | 45 min |
| 4 | Video demo V1 (guion listo) y portada | Roger graba | 1 h |
| 5 | Aprobar la oferta → `/membresia` + checkout de Skool | Roger decide; Claude construye | 2 h |
| 6 | Encender la prueba de USD 10 (anuncios A1–A5) con el kit existente | Roger | 30 min |
| 7 | Actualizar las solicitudes de créditos: sitio `agenticos.club`, marca AgenticOS by Softvibes | Claude | 15 min |
| 8 | QC: formulario, píxel (Lead), redirecciones, móvil y velocidad | Claude | 30 min |

## Lo que necesito de ti
1. **Token de GoDaddy:** con tu sesión abierta, entra a **developer.godaddy.com** → *API Keys / Personal Access Tokens* → crea un token de **Producción** con permiso de DNS (`domains.dns:update`). **No lo pegues en el chat:** guárdalo así en tu terminal y avísame:
   ```
   mkdir -p ~/.config/godaddy && printf '%s' 'TU_TOKEN' > ~/.config/godaddy/pat && chmod 600 ~/.config/godaddy/pat
   ```
   Si tu cuenta solo ofrece *Key + Secret*, guárdalo como `KEY:SECRET` en el mismo archivo.
2. **Chris:** la landing del taller dice «Chris y Roger, fundadores de AgenticOS». Si Chris es cofundador, la página y las solicitudes de créditos deben decirlo (y él debería estar de acuerdo). Si AgenticOS es solo tuyo y Chris es instructor invitado, ajusto el texto.
3. **URL exacta de la comunidad en Skool** (asumo `skool.com/agenticos`).
4. **Fotos y bios reales** de los fundadores, y la decisión sobre la oferta del D14 (fase 5).

## Riesgos
- **Correo vs. dominio:** postular con @softvibes.pro y sitio agenticos.club puede no pasar la verificación de Google Start. AWS es menos estricto.
- **Nombre:** agenticos.com y agenticos.mx usan «AgenticOS». Para redes y comunidad está bien; antes de registrar la marca, conviene consultar el IMPI.
- **Reenvío de GoDaddy:** si no se desactiva, puede seguir respondiendo en lugar del sitio nuevo.
- **Oferta sin aprobar:** `/membresia` no se publica hasta tener precio, contenido y capacidad reales.

- **27-11 (tarde 2):** el botón de `/taller/gracias/` ahora abre el grupo de WhatsApp «AgenticOS Core» (https://chat.whatsapp.com/EZEAcp7RQbC26Nw4q5q9is?mode=gi_t). Desplegado y verificado; el evento de píxel `JoinGroupClick` se mantiene. Respaldo previo de registros en `skool_agency/cerebros/_secrets/agenticos_registros/`.
