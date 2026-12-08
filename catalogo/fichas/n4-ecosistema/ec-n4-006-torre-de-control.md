---
id: ec-n4-006
tipo: workflow
nombre: Torre de control — supervisas, no operas
nivel: 4
mundo: operacion
problema: Con 5+ agentes corriendo ya no sabes qué corrió, qué falló ni cuánto te está ahorrando cada uno — el dueño de agentes se volvió su empleado.
resultado: Un tablero semanal del estado de TODOS tus agentes — corrió/falló, valor generado, qué necesita tu decisión — y una bitácora que no depende de tu memoria.
tiempo_valor: 2 h de setup → 15 min/semana para gobernar todo tu ecosistema
apps: [googlesheets, gmail]
herramientas: [GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND, GOOGLESHEETS_BATCH_GET, GMAIL_CREATE_EMAIL_DRAFT]
requisitos: [≥3 agentes n3/n4 corriendo, Cada agente ya reporta su resumen (está en el diseño de todas las fichas n3)]
alternativa_sin_conexion: Una hoja a mano con una fila por agente que actualizas cada viernes con sus resúmenes — humilde pero suficiente hasta 5 agentes.
canal: [muse, hermes, app]
plan: premium
mision: m-eco-006
metricas_exito: [4 lunes con tablero puntual, 1 agente pausado o ajustado por decisión informada del tablero]
version: 1.0.0
estado: publicado
---

# Torre de control

El cierre del arco AgenticOS: **Curioso pregunta → Con contexto delega tareas → Autónomo delega flujos → Ecosistema gobierna.** Tu trabajo ya no es operar agentes; es decidir cuáles viven, cuáles mueren y qué sigue.

## Arquitectura

```
Cada agente (digest, radar, publicador, cobranza…) ──resumen de ejecución──▶
BITÁCORA central (hoja "Flota AgenticOS"):
  agente | última corrida | estado (✅/⚠️/❌) | piezas producidas | tiempo ahorrado est. | pendiente de mí
                                    │
SUPERVISOR (domingo 20:00) ──▶ TABLERO SEMANAL:
  1. SALUD: qué corrió, qué falló y por qué (sin tecnicismos)
  2. VALOR: horas ahorradas y resultados por agente (del mes, acumulado)
  3. DECISIONES: qué espera tu OK (máx. 3, priorizadas)
  4. PROPUESTA: qué agente ajustar, pausar o cuál ficha del catálogo instalar después
```

## Pasos de implementación

1. Crea la hoja "Flota AgenticOS" (una fila por agente, columnas de arriba).
2. Ajusta cada agente para que al final de su corrida escriba su fila (añade a su prompt: "registra tu resumen en la hoja Flota AgenticOS").
3. Monta el agente SUPERVISOR (domingo 20:00) que lee la bitácora y arma el tablero.
4. Tu ritual de lunes: 15 min con el tablero. Toma las decisiones pendientes. Punto.

## Reglas

- Un agente que falla 2 semanas seguidas se pausa solo y lo reporta — los agentes zombi son deuda.
- El "tiempo ahorrado" se calcula con la fórmula de la ficha de cada agente (tiempo_valor), no con optimismo.
- El supervisor nunca modifica otros agentes — solo propone; la decisión es tuya.

## Cómo lo verifica Hermes

- **Verificado**: 4 tableros semanales consecutivos + 1 decisión ejecutada (pausa/ajuste/alta de agente) documentada.

## Siguiente paso

Este es el último eslabón del catálogo semilla. Desde aquí: profundizar por nicho (tropicalización), o escalar la fábrica white-label con flota multi-cliente.
