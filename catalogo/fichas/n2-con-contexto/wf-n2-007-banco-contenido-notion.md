---
id: wf-n2-007
tipo: workflow
nombre: Banco de contenido en Notion con tu voz
nivel: 2
mundo: contenido
problema: "No sé qué publicar" — y cuando sí sabes, redactar cada post te toma 40 minutos y suena genérico.
resultado: Un banco de ideas en Notion que nunca se vacía + borradores de posts escritos con TU voz, listos para ajustar y publicar.
tiempo_valor: 40 min → 10 min por post
apps: [notion]
herramientas: [NOTION_SEARCH_NOTION_PAGE, NOTION_CREATE_NOTION_PAGE, NOTION_QUERY_DATABASE_WITH_FILTER]
requisitos: [Notion conectado, Ficha de contexto (pl-n1-005) con tu nicho claro, 3-5 posts tuyos que SÍ funcionaron (para la voz)]
alternativa_sin_conexion: El banco vive en un Doc o hasta en una nota; pega tus posts anteriores y el prompt genera ideas + borradores igual.
canal: [muse, app]
plan: free_comunidad
mision: m-con-007
siguiente: wf-n3-004
metricas_exito: [Banco con ≥20 ideas clasificadas, 3 posts publicados esta semana desde el banco]
version: 1.0.0
estado: publicado
---

# Banco de contenido en Notion con tu voz

## Pasos

1. Prompt A (una vez): crea la base "Banco de contenido" en Notion y la siembra con 20 ideas de tu nicho.
2. Prompt B (cada vez que vayas a publicar): toma una idea y la convierte en borrador con tu voz.
3. Regla de oro: el banco se alimenta de TU día a día — cada pregunta de cliente es una idea nueva.

## Prompt A — crear y sembrar el banco (una vez)

```
Crea en Notion una base "Banco de contenido AgenticOS" con propiedades:
Idea | Pilar (educar/inspirar/vender/conectar) | Formato (post/reel/carrusel/video)
| Estado (idea/borrador/publicado) | Gancho | Fecha publicado
Luego siémbrala: con mi ficha de contexto (nicho, clientes, preguntas frecuentes),
genera 20 ideas repartidas en los 4 pilares. Cada idea con su gancho de primera línea.
Nada genérico: si una idea podría ser de cualquier negocio, descártala y genera otra.
```

## Prompt B — de idea a borrador (por post)

```
Toma de mi banco de Notion una idea en estado "idea" del pilar [PILAR].
Primero aprende mi voz con estos posts míos que funcionaron: [POSTS]
Escribe el borrador completo para [RED]: gancho, desarrollo en mi tono, cierre con
llamada a la acción suave. Dame 2 variantes de gancho extra.
Actualiza la idea a estado "borrador". No la marques "publicado" — eso lo hago yo.
```

## Cómo lo verifica Hermes

- **Con artefacto**: la base existe con ≥20 ideas.
- **Verificado**: 3 posts publicados (URL) rastreables a ideas del banco.

## Siguiente paso

→ [wf-n3-004 Publicador de contenido]: el pipeline Notion → Canva → redes corre solo; tú solo apruebas.
