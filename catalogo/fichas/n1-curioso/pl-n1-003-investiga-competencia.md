---
id: pl-n1-003
tipo: plantilla
nombre: Investiga a tu competencia en 15 minutos
nivel: 1
mundo: ventas
problema: Sabes que deberías estudiar a tu competencia, pero se te van 2 horas en tabs y sales sin conclusiones.
resultado: Informe con 3 competidores — oferta, precios visibles, diferenciador — y 2 oportunidades para ti, con fuentes.
tiempo_valor: 15 min → lo que antes era una tarde
apps: [tavily, serpapi]
herramientas: [TAVILY_SEARCH, SERPAPI_SEARCH]
requisitos: [Tavily o SerpApi conectado en tu Muse — o buscar a mano y pegar]
alternativa_sin_conexion: Busca en Google a 3 competidores, copia sus páginas de inicio/precios y pégalas donde dice [DATOS]; el prompt arma el mismo informe.
canal: [muse, app]
plan: free_comunidad
mision: m-cur-003
siguiente: wf-n2-006
metricas_exito: [Informe con ≥3 competidores y fuentes citadas, Identificaste 1 oportunidad que no habías visto]
version: 1.0.0
estado: publicado
validado_en_vivo: "2026-12-05"
---

# Investiga a tu competencia en 15 minutos

## Pasos

1. Define tu nicho en una frase (ej. "fotógrafa de bodas en Mérida").
2. Pega el prompt con tu nicho. Deja que busque; no interrumpas con más preguntas hasta ver el informe.
3. Guarda el informe en tu bóveda: es insumo del análisis de presencia digital (nivel 2).

## Prompt

```
Mi negocio: [NICHO EN UNA FRASE].
Busca en la web (herramienta de búsqueda) y arma un informe de competencia:
1. Encuentra 3 competidores directos en mi zona/nicho (nombre + web/red principal).
2. Para cada uno: qué ofrecen, precios visibles (si no hay, di "no publica precios"), y su diferenciador aparente.
3. TABLA comparativa: ellos vs yo (deja mi columna con preguntas si no me conoces aún).
4. Cierra con 2 OPORTUNIDADES concretas para mí: algo que ninguno hace bien.
Reglas: cita la fuente (URL) de cada dato; si no encuentras algo, dilo — no lo inventes.

[Sin conexión: usa estos datos que pegué → [DATOS]]
```

## Cómo lo verifica Hermes

- **Con artefacto**: informe en tu bóveda con ≥3 fuentes.
- **Verificado**: además marcaste 1 oportunidad como acción en tu lista de tareas.

## Siguiente paso

→ [wf-n2-006 Análisis de presencia digital]: compara TU presencia contra estos competidores y sal con 5 mejoras priorizadas.
