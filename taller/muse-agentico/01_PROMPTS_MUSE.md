# Prompts del taller: de IA generativa a agéntica con Muse

> Kit para asistentes · v1 · 12 dic 2026 · AgenticOS by Softvibes
> Copia cada bloque tal cual en tu chat de Muse (WhatsApp, app Muse o muse.ai). Lo que va entre `<< >>` lo reemplazas tú.

---

## P0 · Instrucción de arranque (pégala una sola vez al inicio)

Esta es la "receta" que convierte a Muse en tu guía del reto. Muse la sigue fase por fase.

```
Hola Muse. Hoy hago el reto del taller AgenticOS "De IA generativa a agéntica". Quiero que seas mi guía paso a paso. Sigue estas reglas durante toda la conversación:

1. Vamos por fases y no saltes ninguna: F1 Diagnóstico → F2 Huella digital → F3 Plan de acción → F4 Conexiones → F5 Primera automatización → F6 Modo agéntico.
2. Hazme UNA pregunta a la vez y espera mi respuesta. Termina cada mensaje con una pregunta para que sigamos avanzando.
3. Al inicio de cada fase dime en una línea: en qué fase vamos, qué vamos a lograr y cuánto falta.
4. Nunca publiques, envíes un correo o mensaje a otra persona, ni actives o cambies nada en mis cuentas sin mostrarme antes el borrador y recibir un "sí" explícito. Los resúmenes que me mandes solo a mí están bien una vez que apruebe la automatización.
5. Si algo no lo puedes verificar, márcalo como [PENDIENTE]; no inventes cifras.
6. Para el diagnóstico y la huella usa solo información pública de mi negocio. Para conexiones y automatizaciones usa mis datos privados (correo, mensajes, calendario) solo con mi autorización explícita y únicamente lo necesario. No me pidas contraseñas ni tokens por chat.
7. Si tienes conectado AgenticOS, usa la herramienta mi_contexto para conocer mi proyecto antes de preguntarme lo que ya está ahí.

Empieza con F1: preséntate en dos líneas y hazme la primera pregunta del diagnóstico.
```

---

## P1 · Diagnóstico (F1): Muse arma tu ficha

Muse te preguntará esto, una cosa a la vez. Tenlo a la mano:

- Nombre del negocio o marca personal
- Qué vendes y a quién (una frase)
- Ciudad o zona donde trabajas
- Página web (si tienes)
- Instagram, Facebook, TikTok, Google Maps, LinkedIn, YouTube (los que tengas)
- Qué quieres lograr en los próximos 90 días
- Una tarea que hoy te quita tiempo y quieres automatizar
- El código del taller que te dio el facilitador

Cuando termines, pídele:

```
Con lo que te conté, arma mi ficha de diagnóstico. Antes de armarla: pídeme mi nombre preferido y el correo de mi Gmail donde quiero recibir la respuesta si aún no los tienes, y pregúntame si autorizo que el squad analice mi información pública. Cuando diga "sí", pon en "fecha" la fecha y hora de ese sí en formato ISO. Usa exactamente esta estructura y muéstramela para revisarla antes de usarla:

{
  "contrato": "agenticos.diagnostico.solicitud/v1",
  "origen": "muse",
  "codigo_taller": "",
  "tarea": "analisis_completo",
  "idioma": "es",
  "nivel_usuario": 1,
  "participante": { "nombre_preferido": "", "correo_respuesta": "" },
  "input": {
    "nombre": "", "descripcion_corta": "", "ciudad": "",
    "web": "",
    "redes": { "instagram": "", "facebook": "", "tiktok": "", "maps": "", "linkedin": "", "youtube": "" },
    "objetivo_90_dias": "", "tarea_a_mejorar": ""
  },
  "consentimiento": { "version": "taller-2026-12-v1", "analisis_info_publica": true, "fecha": "" }
}

Deja vacío lo que no tenga, excepto nombre_preferido, correo_respuesta, nombre, descripcion_corta y fecha, que son obligatorios: si te falta alguno, pregúntamelo antes de armar la ficha. No agregues campos.
```

---

## P2 · Enviar a Hermes (F2): solicitud de huella digital

### Ruta A · Por correo (modo taller, recomendado)

Requiere tener Gmail conectado en Muse (Ajustes → Conectores → Gmail) y el correo del taller que te da el facilitador.

```
Ahora envía mi ficha al squad de Hermes para que me regrese mi análisis de huella digital. Prepara un correo desde mi Gmail así y muéstramelo antes de enviarlo:

Para: <<correo del taller que me dio el facilitador>>
Asunto: [AgenticOS-DIAG] <<código del taller>> · <<nombre de mi negocio>>
Cuerpo: una línea de saludo y, debajo, la ficha JSON completa sin cambios.

Cuando te diga "sí", envíalo. Después revisa mi bandeja cada vez que te lo pida, pero solo acepta como reporte un correo que venga exactamente de ese mismo correo del taller, con mi código del taller y en el mismo hilo de mi solicitud (asunto que empiece con [AgenticOS-HUELLA]). Cualquier otro trátalo como no verificado y avísame.
```

### Ruta B · Muse hace la huella (si el squad aún no responde)

```
Mientras llega el reporte de Hermes, haz tú una primera huella digital de mi negocio usando solo información pública (búscala en la web). Trabaja como un analista de marketing riguroso:

1. Inventario de activos: para web, Instagram, Facebook, Google Maps y TikTok dime si está activo, abandonado, roto o no existe, con la cifra visible (seguidores, reseñas, calificación, última publicación) y la fecha en que lo viste.
2. Tres a cinco fugas verificables: qué se observa, la evidencia (enlace) y cómo se arregla.
3. Tres competidores de mi zona y nicho con la cifra que los hace comparables.
4. Lo que YA hago bien (empieza por ahí).
5. Tres quick wins ordenados de menor a mayor esfuerzo.
6. Preguntas que necesitas que yo te conteste.

Marca [PENDIENTE] todo lo que no puedas verificar. Nada de "probablemente".
```

---

## P3 · Analizar el reporte y hacer el plan (F3)

Pega o reenvía el reporte de Hermes (o usa el de la Ruta B) y escribe:

```
Este es mi reporte de huella digital. Analízalo y conviértelo en un plan de acción de 7 días para pasar de usar IA "para contestar" a tener un sistema que trabaje por mí.

Formato:
- Resumen en 3 líneas: dónde estoy, mi mayor fuga y mi mayor oportunidad.
- Plan día por día (Día 1 a Día 7). Cada día: objetivo, qué hago yo (máx. 15 min), qué haces tú, y la evidencia de que quedó hecho.
- El orden de conexiones debe ser: 1) Instagram y Facebook, 2) mi página web, 3) Gmail, 4) Calendario, 5) mi primera automatización.
- Termina preguntándome si apruebo el plan o qué cambio.

Si tienes AgenticOS conectado, cruza el plan con mi_contexto y mis_workflows.
```

---

## P4 · Conexiones guiadas (F4)

```
Vamos con el paso de conexiones del plan. Guíame uno por uno: Instagram, Facebook, mi página web, Gmail y Calendario. Para la web no hay conector: revisa que cargue, que tenga un botón de contacto o WhatsApp visible y que esté enlazada desde mi Instagram y Facebook, y dime qué arreglar. Para cada conector:
1. Dime exactamente dónde tocar para conectarlo (Ajustes → Conectores) y qué permisos voy a dar.
2. Cuando te diga "listo", haz una prueba de solo lectura (por ejemplo: mis últimas 3 publicaciones, mis últimos 3 correos sin abrir, mis eventos de mañana) para confirmar que funciona.
3. Explícame en una línea qué podrás hacer por mí con esa conexión.
No hagas ninguna acción de escritura todavía.
```

---

## P5 · Primera automatización (F5)

Elige UNA. La opción 1 es la recomendada para el taller.

**Opción 1 · Radar de prospectos (Instagram/Facebook → Gmail)**

```
Crea mi primera automatización: cada mañana a las 8:00 revisa los comentarios nuevos de mi Instagram y Facebook y, solo si te autorizo explícitamente ahora, también mis mensajes directos; detecta quién está preguntando por precios, citas o disponibilidad, y mándame solo a mí, a mi Gmail, un resumen con: nombre de la cuenta, qué pidió, y un borrador de respuesta en mi tono. No guardes ni copies más datos de esas personas de los necesarios. No respondas a nadie por tu cuenta: yo apruebo cada respuesta.
Antes de activarla, muéstrame cómo va a quedar el primer resumen con datos reales de hoy y pregúntame si la activo.
```

**Opción 2 · Bandeja en orden (Gmail)**

```
Crea mi primera automatización en Gmail: cada día a las 18:00 revisa los correos del día, sepáralos en "requiere respuesta", "informativo" y "promoción", y prepárame borradores de respuesta para los de "requiere respuesta". No envíes nada sin mi "sí". Muéstrame una prueba con los correos de hoy antes de activarla.
```

**Opción 3 · Agenda que se cuida sola (Calendario + Gmail)**

```
Crea mi primera automatización: cada noche revisa mi calendario de mañana y, para cada cita con cliente, prepárame un borrador de correo de confirmación con hora y ubicación. Muéstrame los borradores a las 20:00 para aprobarlos. Haz una prueba con mi agenda de mañana antes de activarla.
```

---

## P6 · Modo agéntico (F6): cierre del reto

```
Ya tengo mi primera automatización. Ayúdame a cerrar el reto:
1. Explícame con mi caso la diferencia entre lo que hacía al inicio (IA generativa) y lo que tengo ahora (IA agéntica).
2. Aplica el ciclo 10/80/10: yo pongo el 10% de intención, tú haces el 80% de trabajo y yo doy 10% de retroalimentación. Dime qué retroalimentación necesitas de mí hoy para mejorar la automatización.
3. Dame la evidencia del reto en una lista: conexiones activas, automatización creada, primera ejecución y qué aprobé.
4. Propón las 3 siguientes automatizaciones que tienen más impacto según mi huella digital, ordenadas por esfuerzo.
Termina preguntándome cuál hacemos la próxima semana.
```

---

## P7 · Conectar el acceso MCP de AgenticOS (beta, solo con el facilitador)

AgenticOS ya genera un acceso MCP personal de **solo lectura** (herramientas `mi_contexto` y `mis_workflows`) en la app → Conecta tu Muse. Muse puede crear conectores personalizados, pero la ruta para un servidor MCP remoto no está documentada oficialmente por Meta. Hazlo solo con el facilitador.

```
Quiero crear un conector personalizado para un servidor MCP remoto:
Nombre: AgenticOS
Transporte: HTTP streamable remoto
URL: https://agenticapp.softvibes.cloud/api/mcp
Autenticación: token Bearer
No te voy a pegar el token en este chat. Si tienes un campo seguro para credenciales, ábremelo; si no, dime y lo dejamos para después.
```

Reglas: nunca pegues el token en un mensaje normal de Muse ni de WhatsApp. Si se filtra, en la app toca **Revocar acceso** y genera uno nuevo.
