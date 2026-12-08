---
id: wf-n3-004
tipo: workflow
nombre: Publicador de contenido — Notion → Canva → redes
nivel: 3
mundo: contenido
problema: Publicas "cuando hay tiempo"; tu marca aparece y desaparece, y el algoritmo te castiga por intermitente.
resultado: Tu parrilla semanal sale sola — ideas del banco, visual en Canva, programación en redes — y tú solo apruebas.
tiempo_valor: 1 h de setup → 3-5 posts/semana consistentes
apps: [notion, canva, postiz]
herramientas: [NOTION_QUERY_DATABASE_WITH_FILTER, CANVA_POST_DESIGNS, CANVA_POST_EXPORTS]
requisitos: [Banco de contenido (wf-n2-007) con ≥10 ideas, Canva conectado, Postiz conectado (o programar a mano el primer mes)]
alternativa_sin_conexion: El flujo te entrega texto + visual listos y tú los programas a mano en cada red — pierdes 10 min, no la consistencia.
canal: [muse, hermes, app]
plan: premium
mision: m-aut-004
siguiente: ec-n4-001
metricas_exito: [4 semanas publicando ≥3 veces/semana sin fallar, Tiempo tuyo por post ≤5 min (solo aprobar)]
version: 1.0.0
estado: publicado
---

# Publicador de contenido

**Regla innegociable**: el agente NUNCA publica sin tu aprobación. Prepara todo; el "sí" es tuyo. (Cuando lleves un mes aprobando sin cambios, decide TÚ si le sueltas la correa.)

## Pasos

1. Prerrequisito: banco de contenido vivo (wf-n2-007). Sin banco, el publicador publica relleno.
2. Configura la tarea programada (domingo 17:00) con el prompt de abajo.
3. Domingo en la noche: revisa la parrilla propuesta, aprueba o ajusta en 10 min.
4. La semana corre sola. Postiz publica lo aprobado en su horario.

## Prompt del agente (tarea programada, domingo 17:00)

```
Eres mi editor de contenido semanal:
1. Toma de mi base de Notion "Banco de contenido" 3-5 ideas en estado "idea"
   (balancea pilares: no me des 4 posts de venta seguidos).
2. Para cada una: escribe el post final CON MI VOZ (mis ejemplos están en el
   banco/ficha de contexto) adaptado a [RED PRINCIPAL].
3. Genera el visual en Canva con mi branding (colores y fuente de mi ficha).
4. Ármame LA PARRILLA: día/hora sugerida + post + visual, y envíamela para aprobar.
5. SOLO cuando yo apruebe: programa en Postiz lo aprobado y actualiza Notion
   a estado "publicado" con fecha.
Reglas: nada se programa sin mi OK explícito por pieza; si una idea no da para
post bueno, dímelo y propón otra — no publiques relleno.
```

## Cómo lo verifica Hermes

- **Con artefacto**: parrilla aprobada + posts programados.
- **Verificado**: 4 semanas consecutivas con ≥3 publicaciones rastreables al banco.

## Siguiente paso

→ [ec-n4-001 Departamento de contenido]: se suman investigador de tendencias y analista de resultados — contenido como sistema completo.
