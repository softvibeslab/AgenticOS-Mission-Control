# 06 · Decisiones, opiniones y trazabilidad

[Índice](README.md) · [Plan](04-plan-paso-a-paso.md)

## Decisiones recomendadas (aún no aprobadas)

| ID | Recomendación | Por qué | Qué la cambiaría |
|---|---|---|---|
| D-01 | Primer Mapa como espacio privado de **exploración**, no centro de ejecución | Aprovecha catálogo y editor sin inventar conectores | Una necesidad validada de tablero interno distinto; en ese caso crear dos vistas. |
| D-02 | Primer caso N2 con salida de borrador y revisión humana | Entrega valor observable con bajo riesgo | Si investigación revela una rutina de mayor valor que no requiera datos externos. |
| D-03 | Roles inicialmente editoriales, no RBAC | No existe un modelo de grants de facilitador | Requisito explícito de acceso entre cuentas; exigir política y pruebas antes de UI. |
| D-04 | Un conector de alcance mínimo después del primer borrador | Permite probar contrato/idempotencia sin abrir todas las apps | Evidencia de necesidad urgente de otro conector y seguridad equivalente. |
| D-05 | Muse privado como línea de seguridad separada | Involucra cookies Meta, Docker y envío incierto | Solo se mueve si todos los gates P0 de [05](05-muse-seguridad-operacion.md) están verificados. |
| D-06 | La app es fuente de propiedad, el catálogo de contenido y Stitch de diseño | Evita que maquetas/planes reescriban permisos y estados de datos | Decisión formal de migración con contrato y pruebas. |

**Mi opinión fuerte:** la ventaja de AgenticOS no será tener el mayor número de integraciones en portada. Será explicar con honestidad qué combinación de herramientas tiene sentido para la persona, permitirle conservar control y demostrar qué pasó. La primera victoria es la confianza en un resultado pequeño; la automatización viene después. Esta opinión es hipótesis de producto, no métrica validada.

## Preguntas que requieren dueño y fecha

1. Roger / Producto: ¿primer resultado: investigación, agenda/digest o contenido? Escoger **uno** para fase 1.
2. Roger / Producto: ¿Mapa de miembro, tablero interno o ambos? No mezclar permisos de operador con navegación de miembro.
3. Seguridad / Infraestructura: ¿cómo asegurar egreso y borrar perfiles, volúmenes y copias al revocar Muse?
4. Privacidad / Legal: ¿qué bases, avisos, retención y tratamiento de terceros aplican a cada conector y datos de Meta?
5. Ingeniería: ¿qué evento exacto demuestra «acción externa completada» y qué hacer con estado incierto?
6. Diseño: ¿qué pantallas de Stitch están vigentes por marca/estado y cuáles se archivan? Usar `STITCH_PROJECT.md` como primer filtro.
7. Operaciones: ¿quién aprueba rollout, observa logs, atiende fallos y revierte sin perder borradores?

## Registro de evidencia para cada decisión futura

```text
ID:
Fecha / dueño:
Problema y usuario afectado:
Opciones consideradas:
Hechos verificados (archivo, SHA, prueba, entorno):
Hipótesis y dudas:
Riesgos, consentimiento y datos:
Criterio de éxito / criterio de parada:
Decisión aprobada por:
Plan de reversión y fecha de revisión:
```

No registrar tokens, credenciales, cookies, URLs privadas de sesiones ni datos de miembros reales. Un resultado sintético lleva prefijo «sintético» y nunca se copia como evidencia de un envío real.

## Bitácora inicial de este paquete

| Evidencia | Observación | Límite |
|---|---|---|
| Ramas remotas tras `git fetch --prune` | `main=40f0dad`, piloto endurecido `fece7c5`; ramas anteriores ancestrales | Foto del repositorio, no del VPS. |
| `catalogo/catalogo.json` y snapshot | 41 fichas canónicas y 25 `wf/ec` en web | Publicación editorial, no ejecución. |
| Código de `App/web/src/lib` | Grafo estructural parcial generado en scratch: 24 archivos, 121 nodos, 164 relaciones, 12 comunidades | No incluyó toda la app ni extracción semántica, no valida runtime. |
| Dashboard local | Se verificaron 25 IDs/apps, enlaces locales, sintaxis JS, filtro/selección/JSON en vista previa | No se probó viewport móvil controlado ni se desplegó. |
| Muse | Tests sintéticos previos y bloqueos documentados | Sin login Meta real ni `muse_chat` exitoso confirmado. |

## Mantenimiento de la wiki

- Cada cambio de estado exige evidencia del mismo entorno, fecha y dueño; actualizar `01`, luego `02` y `04`.
- Si hay nueva ficha, regenerar snapshot con script canónico y validar IDs del dashboard; no editar manualmente `generated`.
- Si hay cambio de autenticación, actualizar amenazas y migración de identidad antes que los diagramas felices.
- Cada release debe anotar build, migración, smoke, rollback y bloqueos; nunca inferir producción de una rama de GitHub.
- Revisar trimestralmente pantallas Stitch y archivar variantes antiguas para no llevar a código una versión equivocada.

## Alcance de esta rama

`PiAgenticos` contiene esta wiki más el informe y dashboard de exploración. **No** modifica la app publicada, `main`, secretos, entornos, permisos o servicios. Para implementar fases, abrir cambios pequeños con criterios de aceptación de [04](04-plan-paso-a-paso.md); no considerar este documento una aprobación automática de despliegue.
