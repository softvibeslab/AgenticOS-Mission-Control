# Lucía · referencia principal

**Selección del usuario: candidata D de la tercera tanda.**

- Imagen de referencia: `lucia_referencia.png`.
- Fuente: `candidatas/lucia_D.png`.
- Tamaño: 1080 × 1920, 9:16.
- La copia conserva exactamente los píxeles y el archivo aprobado; no se volvió a generar la cara.
- Procedencia y hash: `seleccion.json`.
- Prompt de casting: clave `D` de `candidatas/lucia_casting_v3_prompts.json`.

## Identidad que debe conservarse

Personaje ficticio mexicano de unos 35 años. Rostro de corazón, frente amplia, mentón corto y estrecho, ojos café oscuro, cabello oscuro ondulado en chongo bajo y lunar en su mejilla izquierda (a la derecha de la imagen frontal). Mantener proporciones faciales, edad aparente, tono de piel, textura y ubicación del lunar; evitar espejar la referencia.

Vestuario: camiseta blanca, delantal mostaza y arracadas doradas pequeñas. Escenario: panadería con trastienda de terracota, talavera azul y blanca, madera clara, estantes con canastas de pan y ventana a la izquierda.

## Uso en las cinco tomas

Usar siempre esta imagen como entrada visual de identidad, además del texto del guion. Repetir el nombre y la descripción sin adjuntar la referencia no fija la cara.

Inicio de los prompts de escena: `Same woman as the reference image; preserve her exact facial identity, age, skin tone, facial proportions and the small beauty mark on her left cheek. Preserve her wavy dark hair in a low bun, mustard-yellow apron over a white t-shirt, and small gold hoop earrings.`

No reutilizar la instrucción del casting que pide una mujer nueva o distinta: el casting terminó y ahora debe conservarse la identidad elegida.

| Clip | Acción del guion | Cambio permitido |
|---|---|---|
| 2 | Sentada ante el escritorio desordenado, se frota las sienes | Expresión agobiada, pose y luz de tarde |
| 5 | Los recibos y notas se transforman en nodos verdes | Escritorio y efectos; conservar el escenario establecido en el clip 2 |
| 6 | En el mostrador con el teléfono y una confirmación visual | Encuadre y zona de la misma panadería |
| 8 | Participa en un taller desde su laptop y toma notas | Pose, luz nocturna y expresión atenta |
| 12 | Cierra la laptop, con café y expresión relajada | Orden del escritorio, pose y luz de atardecer |

Imagen fija del **clip 2 generada para revisión**: [`tomas/lucia_clip_02_problema.png`](tomas/lucia_clip_02_problema.png), 1080 × 1920. Se conserva la identidad de D, con expresión agobiada, manos en las sienes y escritorio desordenado. Prompts y correcciones en `tomas/lucia_clip_02_prompts.json`. La animación de cinco segundos sigue pendiente, al igual que las imágenes de los clips 5, 6, 8 y 12.

Negativos del guion: sin texto, letras, marcas de agua, logos, manos deformadas, dedos extra ni interfaces con palabras ilegibles. Los rótulos y gráficos de edición se añaden por separado.
