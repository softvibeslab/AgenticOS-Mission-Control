---
id: ec-n4-004
tipo: workflow
nombre: Back-office automático — facturación, cobranza y reportes
nivel: 4
mundo: operacion
problema: La administración te come las noches: facturar, perseguir pagos, ordenar papeles, armar números. Es lo que menos te gusta y lo que más pospones.
resultado: El ciclo administrativo completo corre solo — del "cliente ganado" a la factura, la cobranza, el archivo y el reporte — y tú solo apruebas y firmas.
tiempo_valor: 1 día de setup → tus noches de "ponerme al corriente" desaparecen
apps: [googlesheets, googledocs, gmail, whatsapp, googledrive]
herramientas: [GOOGLESHEETS_BATCH_GET, GOOGLEDOCS_CREATE_DOCUMENT, GMAIL_CREATE_EMAIL_DRAFT, _2CHAT_MCP_SEND_WHATSAPP_MESSAGE, GOOGLEDRIVE_CREATE_FOLDER]
requisitos: [wf-n3-005 (cobranza) + wf-n3-007 (onboarding) + wf-n3-009 (reporte) verificados, wf-n3-008 (sync Workspace) manteniendo el orden, Tus datos fiscales y plantilla de factura/recibo definidos]
alternativa_sin_conexion: No aplica — es la coordinación de los flujos n3. Sin conexiones, opera cada pieza por separado en su versión manual.
canal: [muse, hermes, app]
plan: premium
mision: m-eco-004
siguiente: ec-n4-006
metricas_exito: [1 mes de ciclo completo sin noches de administración, Cierre de mes en 1 hora en vez de 1 fin de semana]
version: 1.0.0
estado: publicado
---

# Back-office automático

## El ciclo (disparado por eventos, no por horarios)

```
"Cliente ganado" (CRM) ──▶ ONBOARDING (wf-n3-007): carpeta + contrato + kickoff
Contrato firmado ──▶ FACTURADOR: recibo/solicitud de factura desde plantilla,
                      registro en "Pagos pendientes" con fechas del contrato
Vencimiento llega ──▶ COBRANZA (wf-n3-005): escalera de 3 toques con tu tono
Pago confirmado ──▶ ARCHIVERO: comprobante a Drive/cliente, hoja actualizada,
                      agradecimiento con tu tono
Viernes 17:00 ──▶ REPORTE (wf-n3-009): ahora incluye flujo de caja del mes
Fin de mes ──▶ CIERRE: resumen fiscal del mes (facturado, cobrado, pendiente,
                      gastos registrados) listo para tu contador
```

## Pasos de implementación

1. Verifica las piezas n3 (cobranza, onboarding, reporte, sync) — cada una verificada por separado.
2. Define los eventos disparadores en tu CRM (cambio de etapa = disparo). La diferencia con el nivel 3: ya no hay horarios, hay **reacciones en cadena**.
3. Lo fiscal es sagrado: el agente PREPARA facturas/recibos, pero nada con valor fiscal se emite sin tu revisión. Tu contador sigue siendo tu contador.
4. Mes 1: corre el cierre de mes en paralelo con tu método viejo. Si cuadran, jubila el método viejo.

## Cómo lo verifica Hermes

- **Verificado**: 1 ciclo completo real (ganado → facturado → cobrado → archivado → reportado) con artefacto en cada eslabón, + 1 cierre de mes que cuadró contra revisión manual.

## Siguiente paso

→ [ec-n4-006 Torre de control]: todos los ciclos visibles en un solo tablero.
