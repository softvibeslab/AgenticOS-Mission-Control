# Stitch — AgenticOS by Softvibes — App principal
- Proyecto: projects/3086450746519881447 (privado)
- Design system: assets/5f3ea4fa1b72449f8298651f6dfe627d — "AgenticOS — Brand Book v1.0" (BRAND LOCK + DESIGN.md)

## Pantallas vigentes (marca verificada)
- A01 Inicio escritorio: screen 81c0db5339134eeb85ce0922809308da
- A01 Inicio móvil:     screen fbe0772fae994edabb928611432b33f5

## Borradores anteriores (sin marca exacta, no usar)
- 1dcbf74918dc45609081e7eb648c4217 (escritorio) · 7eac73f5dda34e02b791879cce80e054 (móvil)

## Flujo de marca para cada pantalla nueva
1. Generar en Stitch con el design system de arriba.
2. `python3 brand/brandfix.py entrada.html salida.html desktop|mobile` → fija todos los tokens a la paleta del Brand Book y neutraliza el subtema Radio fuera de Radio.
3. Verificar 0 colores fuera de marca, renderizar y subir con update_screen.
Fuente de verdad: brandbook/AgenticOS-BrandBook-v1.pdf y brand-kit/ (27-nov-2026, versión más reciente).
Datos de ejemplo. Diseños, no integraciones implementadas.

## Login, onboarding y acceso MCP (4-dic-2026) — marca verificada
Spec: `App/SPEC_LOGIN_ONBOARDING_MCP_OAUTH.md` · Archivos: `auth_onboarding_mcp/`
| ID | Pantalla | Stitch screen |
|---|---|---|
| L01 | Iniciar sesión (escritorio) — v2: Google + enlace por correo + próximos proveedores | 83aaebcb64014d45914a49040a5cdd78 (v1: aaa7a45e…) |
| L01 | Iniciar sesión (móvil) — v2 | 7ead5a4c7b334dfabe3ba8d9c6a234d4 (v1: 0e38296b…) |
| O01 | Regístrate con Google paso a paso | 18d7b639079c4904b84c7ec3e79c65a9 |
| O04 | Conecta tu Muse (escritorio) — v2: Muse de Meta, Enviar a Muse, Regenerar token | a014aff65aef4ca5b02fce306934f62c (v1: a0d8826a…) |
| O04 | Conecta tu Muse (móvil, token personal) | 38982af358ea42f5b66a85c766fbffe8 |
| X02 | Mi acceso MCP — tabla y menú de acciones | e035284b02b74009a39798ec1e020c10 |
| X02 | Mi acceso MCP — cajón "Nuevo token" | eba68ec8d9054cc9add0c668a8af8c5f |
| OP02 | Operación · Clientes OAuth (admin) | d65af612618f48a38fdd544775fc75f5 |

brandfix.py v2: modos `desktop` (con menú lateral), `plain` (sin menú) y `mobile`. Cualquier hex fuera de marca se reemplaza por el color de marca más cercano; solo se permiten además los 4 colores oficiales del logo de Google en el botón de inicio de sesión.
