# PiAgenticos · wiki de conexión del ecosistema

**Estado:** plan de producto/ingeniería, no despliegue. **Corte:** 9 dic 2026, rama `PiAgenticos` nacida de `feature/muse-isolated-pilot-hardening` (`fece7c5`). **Audiencia:** Roger, diseño, ingeniería, seguridad, operación y futuros colaboradores.

> **Tesis:** no conectar pantallas por conectar pantallas. Conectar *una intención humana* con un contexto consentido, una ficha con procedencia, un borrador verificable, una aprobación real y un resultado con evidencia. La autonomía se gana paso a paso.

## Cómo usar esta wiki

1. Leer [01 · Estado y fuentes](01-estado-y-fuentes.md) para distinguir código, release histórico, maqueta e hipótesis.
2. Ver [02 · Arquitectura y rutas](02-arquitectura-y-rutas.md) antes de introducir un nuevo enlace de datos.
3. Diseñar el recorrido y los roles con [03 · Playground y roles](03-playground-y-roles.md).
4. Convertirlo en tareas verificables usando [04 · Plan paso a paso](04-plan-paso-a-paso.md).
5. No avanzar con Muse sin [05 · Seguridad y operación](05-muse-seguridad-operacion.md).
6. Registrar decisiones y evidencia en [06 · Decisiones y trazabilidad](06-decisiones-y-trazabilidad.md).

## Artefactos de exploración

- [Informe de análisis, inventario y tres diagramas](../../App/entregables/Mapa_AgenticOS_2026-12-09/INFORME.md).
- [Dashboard interactivo local](../../App/entregables/Mapa_AgenticOS_2026-12-09/dashboard.html): filtros por rol/nivel, 25 fichas, compositor conceptual y JSON **no ejecutable**. No es `/playground/nuevo` ni está publicado.
- [Playground actual](../../App/web/PLAYGROUND.md): editor con borradores por cuenta; no ejecuta.
- [Plan histórico de Playground](../../App/PLAN_PLAYGROUND.md) y [arquitectura histórica](../ARQUITECTURA_ECOSISTEMA.md): visión útil, **no contrato de runtime**. Esta wiki señala las diferencias.

## Lenguaje de estado obligatorio

| Etiqueta | Qué significa | Qué NO significa |
|---|---|---|
| Verificado en código | Ruta/esquema/test leído o ejecutado localmente | Desplegado o probado con un usuario real |
| Publicado según historial | Hay release documentada en el repo | Comprobación HTTP hecha hoy |
| Borrador | Se crea, edita y guarda para una cuenta | Runner, cron o integración activa |
| Diseño | Stitch, spec, imagen o SOUL | Pantalla o agente operativo |
| Prototipo bloqueado | Implementación en rama con gates sin cerrar | Disponible para público o pilotable sin riesgos |
| Ejemplo | Datos estáticos o simulación editorial | Progreso, credenciales o resultados de una persona |

**Regla de producto:** ninguna tarjeta debe decir «conectado», «entregado», «ejecutado» o «verificado» sin evento y fuente que lo sustenten. Si no se conoce el estado, mostrar «No comprobado» con un siguiente paso.

## Qué haría primero, en una frase

Convertir el inventario en un mapa privado de posibilidades y llevar **una ficha N2** a un borrador humano revisable. Después demostrar una única acción real con autorización, reversión y evidencia. Muse es una vía separada que permanece cerrada mientras falten seguridad de egreso, borrado completo y login real.

## Límites y actualización

Este paquete documenta lo observado en el commit base `fece7c5` más los artefactos creados en esta rama. No se consultaron datos de producción ni se probó una sesión Meta. Al cambiar código, catálogo, permisos o release, actualizar primero el estado y la evidencia de `01`, después los diagramas y gates. No editar el snapshot generado `App/web/src/generated/workflow-catalog.json` a mano: su fuente es `catalogo/catalogo.json` y el script de sincronización de la app.
