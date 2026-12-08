---
id: ec-n4-001
tipo: workflow
nombre: Departamento de contenido — 5 agentes, un sistema
nivel: 4
mundo: contenido
problema: Ya tienes agentes sueltos de contenido, pero siguen dependiendo de ti como pegamento: tú decides, tú conectas, tú supervisas cada paso.
resultado: Un departamento completo — investigador, redactor, diseñador, publicador y analista — coordinados entre sí; tú solo das dirección editorial semanal.
tiempo_valor: 1 tarde de setup → contenido como sistema que mejora solo
apps: [tavily, notion, canva, postiz, googlesheets]
herramientas: [TAVILY_SEARCH, NOTION_QUERY_DATABASE_WITH_FILTER, CANVA_POST_DESIGNS, GOOGLESHEETS_SPREADSHEETS_VALUES_APPEND]
requisitos: [wf-n2-007 + wf-n3-004 funcionando y verificados, wf-n3-006 (monitor) como fuente de tendencias, 1 mes de datos de publicación para calibrar al analista]
alternativa_sin_conexion: No aplica a este nivel — el ecosistema ES la coordinación de conexiones. Sin ellas, quédate en wf-n3-004, que funciona semi-manual.
canal: [muse, hermes, app]
plan: premium
mision: m-eco-001
siguiente: ec-n4-005
metricas_exito: [4 semanas donde tu única intervención fue la reunión editorial de 20 min, El analista detectó un patrón que cambió la estrategia]
version: 1.0.0
estado: publicado
---

# Departamento de contenido

**El salto de nivel 3 a 4 no es más agentes — es que se coordinen sin ti.** Aquí los flujos que ya tienes se vuelven cadena: la salida de uno es la entrada del otro.

## La cadena (quién le pasa qué a quién)

```
INVESTIGADOR (lunes) ──tendencias──▶ banco de Notion
     (usa el monitor wf-n3-006 + búsqueda del nicho)
REDACTOR (martes) ──borradores con tu voz──▶ banco (estado: borrador)
DISEÑADOR (martes) ──visuales en Canva──▶ ligados a cada borrador
TÚ (miércoles, 20 min) ──apruebas la parrilla──▶ cola de publicación
PUBLICADOR (resto de semana) ──programa en Postiz──▶ publicado
ANALISTA (domingo) ──métricas a Sheets──▶ informe: qué funcionó y POR QUÉ
     └──recomendaciones──▶ INVESTIGADOR del lunes siguiente (el ciclo aprende)
```

## Pasos de implementación

1. Verifica los prerrequisitos: este ecosistema se construye SOBRE wf-n2-007, wf-n3-004 y wf-n3-006 verificados. Sin esa base, vuelve ahí.
2. Monta los 5 agentes como tareas programadas (cada uno tiene su prompt — pide el paquete completo "departamento de contenido" a tu Muse con esta ficha).
3. Define tu reunión editorial: miércoles, 20 min, decides parrilla y línea. Es tu ÚNICO rol operativo.
4. Mes 1: revisa el informe del analista con lupa; es el agente que más tarda en calibrar.

## Reglas del departamento

- Nada se publica sin tu aprobación de parrilla (la aprobación es por lote semanal, no por pieza — esa es la diferencia con el nivel 3).
- El analista reporta métricas reales de las plataformas; si no puede leerlas, lo dice — no estima.
- Una pieza que falle 2 ciclos (gancho débil, pilar quemado) se retira sola del patrón.

## Cómo lo verifica Hermes

- **Verificado**: 4 semanas de ciclo completo con intervención tuya ≤30 min/semana, con artefactos de cada eslabón (tendencias → borradores → parrilla → publicaciones → informe).

## Siguiente paso

→ [ec-n4-005 Fábrica white-label]: este departamento, replicado para un cliente, es un producto de $10-30k MXN/mes.
