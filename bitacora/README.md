# Bitácora de AgenticOS

Esta carpeta es la memoria de trabajo del proyecto dentro del repo. Regla del equipo:
**todo lo que se haga (código, despliegue, decisión, documento o tarea) se anota aquí.**

| Archivo | Para qué sirve |
|---|---|
| [`BITACORA.md`](BITACORA.md) | Registro cronológico de lo hecho, con enlaces a commits, PRs y artefactos. Lo más nuevo arriba. |
| [`PLAN.md`](PLAN.md) | Plan vigente priorizado (P0 / P1 / P2), con dueño, estimación y criterio de hecho. |
| [`tareas-alianhub.csv`](tareas-alianhub.csv) | Las mismas tareas del plan en formato importable a AlianHub (o cualquier gestor que lea CSV). |

## Cómo registrar trabajo nuevo

1. Agrega una entrada al inicio de `BITACORA.md` con fecha, qué se hizo, dónde quedó (commit, PR, release, enlace) y qué queda pendiente, en el mismo PR que el trabajo.
2. Si cambia una prioridad o aparece trabajo nuevo, actualiza `PLAN.md` y `tareas-alianhub.csv` en el mismo PR (mismo ID de tarea en ambos).
3. Al cerrar una tarea, cambia su estado a `Hecho` en el CSV y en el plan, y enlaza la evidencia. Una tarea solo está hecha si tiene entregable visible (ver `PLAN.md` raíz, "Definición de hecho").

Notas de despliegue detalladas siguen en `App/web/DEPLOYMENT.md`; aquí solo se resume y se enlaza.
