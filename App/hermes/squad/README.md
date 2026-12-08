# Squad de marketing AgenticOS — perfiles para Hermes

4 SOULs listos para instalarse como perfiles en el Hermes del VPS (2.25.231.154, `ssh hermes-vps`):

| Archivo | Perfil sugerido | Rol |
|---|---|---|
| `SOUL_ANALISTA_SQUAD.md` | `squad-analista` | Ejecuta la investigación del usuario y orquesta; el único que recibe tareas en v1 |
| `SOUL_METODO_SOFTVIBES.md` | `squad-metodo-softvibes` | Consejero: estándar de análisis Softvibes (fugas, evidencia, benchmark) |
| `SOUL_METODO_CONTENIDO.md` | `squad-metodo-contenido` | Consejero: Método Definitivo (4×4, 34 tipos de post, R1-R3) |
| `SOUL_AGENTE_APP.md` | `agente-app` | El Agente AgenticOS de la app (chat central); incluye los prompts de la mascota |

## Instalación v1 (Modo A — sin delegación viva)

1. Crear el perfil `squad-analista` con `SOUL_ANALISTA_SQUAD.md` como SOUL y **anexarle** al contexto los dos SOULs de consejeros (son su lista de verificación; AGT-08 del plan: v1 no depende de delegación entre perfiles).
2. Probar por el puente existente: `enviar_tarea(perfil="squad-analista", payload=<contrato §5 de PLAN_AGENTE_APP.md>)` → `consultar_tarea` → `obtener_resultado`.
3. **Prueba de fuego:** caso Cisne Negro (web + IG + Maps + descripción) y comparar el paquete contra el análisis humano del repo. Ajustar SOULs hasta igualar el estándar; no tocar código de la app antes de pasar esta prueba.
4. `agente-app` se instala cuando exista el módulo de chat (fases G2-G3 del plan).

Plan completo: [`../../PLAN_AGENTE_APP.md`](../../PLAN_AGENTE_APP.md).
