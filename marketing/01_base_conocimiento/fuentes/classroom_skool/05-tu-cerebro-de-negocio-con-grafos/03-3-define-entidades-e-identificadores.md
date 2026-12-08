---
titulo: "3. Define entidades e identificadores"
cerebro: "agenticos"
categoria: "ia-y-automatizacion"
tipo: "framework"
fuentes: ["skool:91b9690830d34299bd8e09ffaeb29f93"]
frameworks: []
etiquetas: ["05-tu-cerebro-de-negocio-con-grafos", "Tu cerebro de negocio con grafos"]
curso: "Tu cerebro de negocio con grafos"
estado: "analizado"
---

# 3. Define entidades e identificadores

**En una frase:** Diez nodos y siete relaciones con dirección; no fusiones nombres parecidos sin evidencia.

## Resumen
Diez nodos y siete relaciones con dirección; no fusiones nombres parecidos sin evidencia.

## Framework / pasos
Esta lección no enumera una lista de pasos. El argumento está en el contenido fuente.

## Citas textuales
Sin cita en bloque en la lección.

## Cómo aplicarlo
- Completa la práctica de la lección con datos ficticios o públicos y guarda la corrección en la ficha antes de publicar o enviar.

## Contenido de la lección

Objetivo

Diseñar un vocabulario pequeño y evitar duplicados.

Explicación para el alumno

Un nombre visible ayuda a leer; un identificador estable ayuda a unir datos. «Ana», «A. Ruiz» y «Ana de operaciones» podrían ser la misma persona, pero también podrían no serlo. Solo fusiona registros después de comprobarlo. En este caso ficticio, Ana y Bruno son identificadores inequívocos porque así está definido el ejercicio.

Elige tipos comprensibles: cliente, proyecto, persona, servicio, entregable y riesgo. Define relaciones con dirección: «Faro SE_REALIZA_PARA Luma». Invertir la frase sin cambiar el verbo produce otro significado. «Luma SE_REALIZA_PARA Faro» no es equivalente.

Usaremos un modelo de entidades y relaciones con atributos. No es un archivo RDF ni exige una base de datos concreta. En RDF también se expresan afirmaciones mediante sujeto, predicado y objeto; este curso toma esa idea como referencia conceptual [1].

Los diez nodos del caso

N01 | Cliente | Luma

N02 | Cliente | Nido

N03 | Proyecto | Faro

N04 | Proyecto | Eco

N05 | Persona | Ana

N06 | Persona | Bruno

N07 | Servicio | Relay

N08 | Entregable | Secuencia de bienvenida

N09 | Entregable | Recordatorio de citas

N10 | Riesgo | Riesgo de entrega

Vocabulario de relaciones

SE_REALIZA_PARA: proyecto hacia cliente.

COORDINA: persona hacia proyecto.

INCLUYE: proyecto hacia entregable.

USA: proyecto hacia servicio.

DEPENDE_DE: entregable hacia servicio.

MANTIENE: persona hacia servicio.

TIENE_RIESGO: servicio hacia riesgo.

La evidencia se guardará como atributos de cada relación y en el registro de fuentes, no como nodos adicionales. Así conservamos exactamente diez entidades en este primer grafo. En otro diseño podrías representar las fuentes como nodos; sería un modelo distinto.

Ejercicio

Crea las diez fichas con sus identificadores. Escribe una definición de una línea para cada relación. Comprueba si podrías aplicarla a otro proyecto sin cambiar su significado.

Entrega

Diccionario de entidades y relaciones. Evita etiquetas vagas como «relacionado con» cuando conozcas una relación más precisa.

## Relacionado

- [2. Reúne fuentes que puedas comprobar](02-2-re-ne-fuentes-que-puedas-comprobar.md)
- [4. Construye tu primer grafo](04-4-construye-tu-primer-grafo.md)

**URL:** https://www.skool.com/emprendedores-con-ia-6640/classroom/6fca683a?md=91b9690830d34299bd8e09ffaeb29f93
