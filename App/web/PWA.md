# Instalación discreta de AgenticOS

## Comportamiento vigente: instalación e intro

La franja se muestra en cada visita a portada, acceso e Inicio hasta que el usuario pulsa la X o se detecta instalación. Un cierre solo oculta la franja; una instalación detectada oculta también la tarjeta de Perfil. El indicador antiguo de «vista» se ignora porque no distinguía impresión de cierre. Safari no ofrece detección universal entre navegadores. `/intro` permite comparar tres escenas; el arranque standalone usa el logo completo después de la pantalla nativa. El manifiesto proporciona imágenes estáticas nuevas a Android; el sistema decide cuándo actualizarlas.

## Historial: actualización visual pwa-brand-20261205

Mini banner inspirado en una ficha de instalación: isotipo Nodo oficial de brand-kit (idéntico a public/brand/favicon.svg), wordmark AgenticOS y descriptor by Softvibes. CTA Verde Agente con base Esmeralda, relieve y desplazamiento de 3 px al presionar. Es un efecto visual, no un requisito de mantener pulsado. Con movimiento reducido no se desplaza.

El banner sigue en flujo y sin superposición; altura menor de 72 px en las pruebas. Se verificó ausencia de desbordamiento a 320/390 px, presión visual, movimiento reducido y el flujo existente de instalación. Perfil usa la misma composición y el lema vigente. No cambia la lógica de primera visita ni la detección de instalación.

Release actual: `/opt/agenticos-main/releases/pwa-brand-20261205`; imagen `agenticos-main:pwa-brand-20261205`. La release anterior `pwa-subtle-20261205` queda disponible para rollback de código, conservando datos.

Las secciones siguientes documentan el comportamiento funcional que se mantiene; la altura y release vigentes son las de esta actualización.

## Versión actual: pwa-subtle-20261205

- Franja pequeña dentro del flujo de portada, login e Inicio. Sin posición fija, modal, sombra flotante ni superposición sobre contenido.
- Bienvenida durante la primera visita de este navegador. Al mostrarse se recuerda localmente para no repetirla en futuras cargas. Puede cerrarse; se respetan los cierres de la versión anterior.
- Perfil tiene una tarjeta de instalación independiente del cierre de bienvenida. Solo se muestra cuando no se detecta instalación o modo app.
- Se detectan display-mode standalone, navigator.standalone y appinstalled. Se recuerda localmente una instalación confirmada; un nuevo beforeinstallprompt invalida esa memoria cuando el navegador vuelve a permitir instalar.
- Safari no permite comprobar de forma universal desde una pestaña si existe una app instalada. Si el almacenamiento está bloqueado, la preferencia solo puede mantenerse durante la visita. No se promete detección absoluta de desinstalación.
- Lema vigente: **Personas + IA, creando juntas** (portada, login y metadatos).

## Instalación

Chrome/Edge compatibles: el botón nativo solo se ofrece al recibir beforeinstallprompt, y se abre únicamente tras tocarlo. iPhone/iPad Safari: Compartir → Agregar a pantalla de inicio. Safari reciente de Mac: Agregar al Dock. Otros navegadores pueden ofrecer instalación o solo acceso directo. Guía pública en `/instalar`, accesible aunque se haya cerrado la bienvenida.

## Privacidad

El worker continúa siendo exclusivamente de red, sin Cache Storage ni copias offline de páginas privadas. No intercepta `/api/*`, escrituras ni dominios externos. La app requiere internet. Las preferencias locales de bienvenida/instalación no incluyen datos del proyecto ni se envían al servidor; se eliminan al borrar los datos del sitio.

Instalar no guarda respuestas ni crea backups. El dominio actual y un futuro dominio definitivo representan instalaciones diferentes.

## Pruebas

```sh
pnpm typecheck
pnpm lint
pnpm test:pwa
pnpm test:context
pnpm build
pnpm test:context:http
```

`tests/pwa-browser.mjs`, con el servidor temporal de ONBOARDING.md y Chrome CDP, comprueba: franja estática menor de 56 px a 390 px; contenido debajo, no superpuesto; lema nuevo; bienvenida no repetida al recargar; Perfil disponible tras cierre y oculto tras appinstalled o standalone simulados; guía iOS, botón nativo tras acción del usuario y ausencia de caché.

Estas simulaciones no sustituyen pruebas físicas en todos los dispositivos. El manifiesto, iconos, worker y metadatos Apple del hotfix inicial se conservan.

## Operación

Release `/opt/agenticos-main/releases/pwa-subtle-20261205`, imagen `agenticos-main:pwa-subtle-20261205`. Sin migración de datos. Para volver al código anterior, usar compose desde la release `pwa-20261205`, sin restaurar bases antiguas. No cambiar ni borrar workers de sitios ajenos.
