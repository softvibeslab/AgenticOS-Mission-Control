---
id: gap-006
tipo: gap
nombre: Cada cliente nuevo te cuesta 3 horas de papeleo
nivel: 3
mundo: operacion
problema: Propuesta, contrato, carpeta, cobro, facturas — el "sí" del cliente dispara tu peor semana en vez de tu mejor momento.
resultado: Al cerrar el gap — del "sí" al kickoff en minutos, y el ciclo administrativo corriendo solo hasta el cobro.
tiempo_valor: "~3 h por cliente + arranques que ya no se enfrían"
apps: []
requisitos: []
canal: [hermes, app]
plan: free_comunidad
regla_deteccion: >
  Señales: fricciones mencionan "administración", "papeleo" o "me atraso en facturar"
  (apartado 3) + trabaja por proyectos/clientes (apartado 4) + sin flujos de operación
  activos (diagnóstico pregunta 4 = no, o solo flujos de contenido).
cierra_con: [wf-n2-008, pl-n2-003, wf-n3-007, wf-n3-005, ec-n4-004]
metricas_exito: [Onboarding real en <10 min, Cero facturas olvidadas en el mes]
version: 1.0.0
estado: publicado
---

# Gap: papeleo por cliente

## Por qué duele

Es trabajo no facturable que retrasa el facturable — y la primera impresión del cliente nuevo es tu parte más desorganizada.

## La escalera que lo cierra

1. **[wf-n2-008 Minuta automática]** + **[pl-n2-003 Propuestas desde minutas]** — de reunión a propuesta el mismo día.
2. **[wf-n3-007 Onboarding en 5 minutos]** — carpeta, contrato, kickoff y bienvenida de un disparo.
3. **[wf-n3-005 Cobranza amable]** — los pagos se persiguen solos.
4. **[ec-n4-004 Back-office automático]** — el ciclo completo encadenado por eventos.

**Primera victoria sugerida**: pl-n2-003 en tu próxima reunión de venta — propuesta el mismo día se nota (y cierra) distinto.
