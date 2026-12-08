---
id: wf-n2-010
tipo: workflow
nombre: Moodboard exprés para pitch
nivel: 2
mundo: contenido
problema: Tienes la idea clara en la cabeza pero enseñarla toma días de diseño — y el cliente decide con los ojos.
resultado: Un moodboard/visual de concepto en Canva en 20 minutos, suficiente para vender la idea antes de producirla.
tiempo_valor: 20 min → lo que antes era "te lo mando la próxima semana"
apps: [canva, figma]
herramientas: [CANVA_POST_DESIGNS, CANVA_CREATE_URL_ASSET_UPLOAD_JOB, FIGMA_GET_FILE]
requisitos: [Canva conectado (Figma opcional para extraer estilos existentes), Brief de 3 líneas de la idea]
alternativa_sin_conexion: El prompt te da la descripción visual detallada (paleta, tipografías, referencias, layout) y la armas tú en Canva en 15 min.
canal: [muse, app]
plan: free_comunidad
mision: m-con-010
siguiente: wf-n3-004
metricas_exito: [1 moodboard presentado a un cliente real, El cliente aprobó la dirección sin pedir "a ver otras opciones" infinitas]
version: 1.0.0
estado: publicado
---

# Moodboard exprés para pitch

## Pasos

1. Escribe tu brief en 3 líneas: qué es, para quién, qué debe sentir quien lo vea.
2. Corre el prompt. Revisa el concepto ANTES de que toque Canva — corregir texto es gratis, rehacer diseño no.
3. Presenta el moodboard como "dirección", no como diseño final. Eso te protege y acelera el sí.

## Prompt

```
Mi brief: [3 LÍNEAS: qué es / para quién / qué debe sentir]
Si tengo marca definida, está en mi ficha de contexto; úsala. Si el pitch es para
un cliente, su marca manda: [DATOS O URL DEL CLIENTE].

1. CONCEPTO — propón la dirección visual en texto: paleta (hex), 2 tipografías,
   estilo fotográfico, 3 palabras de sensación. Espera mi OK.
2. MOODBOARD — con mi OK, crea el diseño en Canva: título del concepto,
   paleta visible, bloques de referencia y 1 frase de posicionamiento.
3. Dame el enlace editable de Canva.
Reglas: una sola dirección fuerte, no 5 tibias; si pido variantes, máximo 2.
```

## Cómo lo verifica Hermes

- **Con artefacto**: enlace del diseño en Canva.
- **Verificado**: moodboard presentado y decisión del cliente registrada.

## Siguiente paso

→ [wf-n3-004 Publicador de contenido]: la misma dupla Canva + contenido, pero en piloto automático semanal.
