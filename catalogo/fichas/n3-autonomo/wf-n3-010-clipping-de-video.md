---
id: wf-n3-010
tipo: workflow
nombre: Clipping de video — un video largo, cinco piezas
nivel: 3
mundo: contenido
problema: Grabas un video o clase de 1 hora, lo publicas una vez… y ahí muere. Todo ese contenido rinde el 10% de lo que podría.
resultado: De cada video largo salen 5 guiones de clips + 2 posts + 1 idea de carrusel, directo a tu banco de contenido.
tiempo_valor: 15 min por video → 1 semana de contenido por cada video grabado
apps: [youtube, notion]
herramientas: [YOUTUBE_VIDEO_DETAILS, YOUTUBE_LIST_CAPTION_TRACK, NOTION_CREATE_NOTION_PAGE]
requisitos: [YouTube conectado (para tus propios videos), Banco de contenido (wf-n2-007)]
alternativa_sin_conexion: Pega la transcripción del video (YouTube te la da en "Mostrar transcripción") y el flujo es idéntico.
canal: [muse, hermes, app]
plan: premium
mision: m-aut-010
siguiente: ec-n4-001
metricas_exito: [1 video procesado → 5 clips guionizados en el banco, 2 clips publicados y comparados contra tus posts normales]
version: 1.0.0
estado: publicado
---

# Clipping de video

El multiplicador de contenido: tú ya hiciste lo difícil (grabar con sustancia); el agente hace lo tedioso (minar los momentos).

## Pasos

1. Publica tu video largo (o súbelo oculto a YouTube).
2. Corre el prompt con la URL (o configúralo como tarea: cada video nuevo de tu canal se procesa solo).
3. Los guiones caen al banco de contenido; de ahí los toma tu publicador (wf-n3-004).

## Prompt

```
Video mío: [URL]
Lee la transcripción completa y extrae el oro:
1. 5 CLIPS (30-60 seg cada uno): para cada uno dame — minuto inicio/fin,
   gancho de primera línea para el reel, y el guion del texto en pantalla.
   Criterio: momentos con emoción, dato sorprendente o consejo accionable.
   NO los primeros 5 minutos de saludo.
2. 2 POSTS de texto con la idea más fuerte, escritos con mi voz.
3. 1 CARRUSEL: título + 7 láminas en bullets.
4. Guarda todo en mi base de Notion "Banco de contenido" como ideas en
   estado "borrador", pilar correspondiente, con referencia al video origen.
Reglas: solo contenido que está en el video — no agregues ideas externas;
si el video no da para 5 clips buenos, dame menos y dímelo.
```

## Cómo lo verifica Hermes

- **Con artefacto**: entradas en Notion ligadas al video.
- **Verificado**: 2 clips publicados con métricas comparadas.

## Siguiente paso

→ [ec-n4-001 Departamento de contenido]: grabar se convierte en tu único trabajo creativo; el sistema hace el resto.
