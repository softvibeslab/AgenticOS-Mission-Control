# Cómo usar la base de conocimiento de AgenticOS

Esta carpeta es la memoria compartida de todos los agentes (Claude, Hermes, dot y Grok) y del equipo humano. Antes de preguntarle algo a otro agente, búscalo aquí.

## Por dónde empezar
- [AGENTICOS_BRIEF.md](AGENTICOS_BRIEF.md): qué es AgenticOS, a quién va, oferta y decisiones abiertas.
- [MANIFIESTO_FUENTES.md](MANIFIESTO_FUENTES.md): de dónde salió cada archivo de `fuentes/`.
- [glosario.md](glosario.md): nombres internos.

## Qué va en cada carpeta
| Carpeta | Qué va ahí |
| --- | --- |
| `fuentes/` | Copias de materiales originales (cursos, marca, embudo, redes). Se actualizan copiando de nuevo el original. |
| `agentes/` | Una ficha por agente: qué hace, cómo se le pide trabajo y sus límites. |
| `decisiones/` | Una nota fechada por decisión, con quién decidió y por qué. |
| `bitacora/` | Resumen de cada sprint y de lo que pasó cada día. |

## Reglas para escribir
1. Cada nota dice en su encabezado quién la escribió y cuándo.
2. Una decisión solo se marca como confirmada cuando la aprueba una persona del equipo.
3. Nunca se guardan contraseñas, tokens, direcciones de servidores ni datos personales de clientes. Este repositorio es público.
4. Si dos notas se contradicen, gana la más reciente confirmada por una persona.
5. La multimedia va al Drive de AgenticOS, no aquí; aquí solo el enlace.

## Cómo se sube un cambio
Cada trabajo va en su propia rama con un PR. El flujo acordado es rama de trabajo → QA → dev → main, y Grok lleva la integración y el paso a main.
