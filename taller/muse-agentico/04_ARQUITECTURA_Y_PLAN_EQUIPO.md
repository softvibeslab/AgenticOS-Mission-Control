# Arquitectura de integración AgenticOS ↔ Muse ↔ Hermes para el taller

> Documento interno para el equipo Softvibes · v1 · 12 dic 2026
> Complementa `App/PLAN_AGENTE_APP.md` y `wiki/ARQUITECTURA_ECOSISTEMA.md`.

## 1. Respuesta corta: ¿script o workflow?

Ninguno de los dos por separado. La integración son **tres piezas unidas por un contrato**:

1. **Guion conversacional en Muse** (prompt de arranque P0): Muse lleva al usuario fase por fase, pregunta, arma la ficha y pide aprobación. No necesita código.
2. **Trabajo pesado asíncrono en Hermes** (perfil `squad-analista` en Modo A, con los SOULs de los consejeros inyectados): investiga, verifica fugas y arma el reporte. Tarda minutos, por eso no puede ser una respuesta en línea.
3. **Contrato JSON** entre ambos: `agenticos.diagnostico.solicitud/v1` (ida) y `agenticos.huella_digital/v1` (vuelta). El canal de transporte puede cambiar (correo hoy, MCP mañana) sin tocar el guion ni el squad.

## 2. Qué existe hoy (verificado en el repo, rama main, commit 40f0dad)

| Pieza | Estado | Dónde |
|---|---|---|
| App PWA instalable + login Google | Publicada | https://agenticapp.softvibes.cloud · guía `/instalar` |
| Entrevista "Cuéntame tu proyecto" (incluye campo **Código de taller**) | Publicada | `/onboarding`, tabla `member_context` |
| Acceso MCP personal de solo lectura | Publicado | `/conecta-muse` → `POST /api/mcp`, tools `mi_contexto`, `mis_workflows` |
| Envío de tareas de miembros al gateway Hermes del operador | **Bloqueado a propósito** (fix 0c55ebc) | `api/mcp/route.ts` |
| Login de Muse por usuario (Muse-Chat-MCP) | Pendiente: requiere navegador aislado por miembro | `/probar-muse` |
| SOULs del squad (analista + 2 consejeros + agente-app) | Escritos, prueba de fuego (Cisne Negro) pendiente | `App/hermes/squad/` |
| Herramientas `diagnostico_nivel`, `sugerencias_pendientes`, `workflow_ejecutar` | Solo en la wiki de arquitectura (propuesta) | `wiki/ARQUITECTURA_ECOSISTEMA.md` |

Sobre Muse: Meta documenta conectores nativos (Ajustes → Conectores: Gmail, Instagram, Facebook, Calendario, etc.) y **conectores personalizados** que Muse crea a pedido. La conexión a un servidor MCP remoto como conector personalizado aparece en guías de terceros, pero no en la ayuda oficial de Meta: tratarla como beta.

## 3. Tres modos, de hoy a la versión final

```
MODO A · Solo Muse (funciona hoy, sin backend)
  Usuario ⇄ Muse (WhatsApp)  ── Muse busca en la web y hace la huella (prompt P2-B)

MODO B · Puente por correo (para el taller, sin código nuevo en la app)
  Usuario ⇄ Muse ──(Gmail del usuario, con su "sí")──► buzón del taller
        ▲                                                   │
        │                                     Hermes · gateway de correo
        │                                     perfil squad-analista (aislado,
        │                                     solo herramientas web públicas)
        │                                                   │
        └──── Muse lee la respuesta [AgenticOS-HUELLA] ◄────┘
              y arma plan + conexiones + automatización

MODO C · Nativo vía MCP AgenticOS (objetivo)
  Muse ──MCP (token del miembro)──► /api/mcp
        solicitar_diagnostico → cola en la app (NO el gateway del operador)
        worker aislado por tarea ──► Hermes squad-analista
        resultado → bóveda del user_id → obtener_huella / sugerencias_pendientes
        App muestra el reporte en Mi bóveda; agente-app guía la validación
```

### Modo B paso a paso (lo que hay que montar antes del taller)

1. Crear un buzón dedicado al taller (no el personal del operador).
2. Crear un **perfil Hermes nuevo** `taller-diagnostico` (copia de `squad-analista`), con gateway de correo apuntando a ese buzón y **sin** terminal, archivos ni MCPs privados: solo búsqueda/lectura web. Esto respeta el criterio del fix 0c55ebc: ningún miembro llega a un perfil con privilegios de operador.
3. Filtro de entrada: procesar solo asuntos `[AgenticOS-DIAG] <código_taller> · …` con un código válido del día; el resto se ignora.
4. Límite: 1 diagnóstico por correo remitente por día; tamaño máximo 64 KB.
5. Instrucción del perfil (añadir al SOUL):
   - Valida el JSON contra `agenticos.diagnostico.solicitud/v1`; si no valida, responde pidiendo corrección.
   - Ejecuta los pasos 1-6 del proceso del analista (clasifica, captura, verifica fugas, benchmark, gancho, estrategia). Omite la parrilla en el taller para responder en menos de 10 min.
   - Responde **al mismo hilo** con asunto `[AgenticOS-HUELLA] <código_taller> · <negocio>`: arriba un resumen legible (resumen, gancho, 3 fugas, 3 quick wins, preguntas) y abajo el JSON `agenticos.huella_digital/v1`.
   - Nunca envía correos a otra dirección que no sea el remitente; nunca incluye datos de terceros.
6. Ensayo: 3 casos reales (uno sin web, uno sin redes, uno completo) antes del taller.

### Modo C · especificación propuesta de herramientas MCP

| Tool | Entrada | Salida | Notas |
|---|---|---|---|
| `solicitar_diagnostico` | `input` del contrato de solicitud | `{ job_id, estado: "en_cola" }` | `user_id` sale del token, nunca del payload. Máx. 2 por día. Exige consentimiento versionado. |
| `estado_diagnostico` | `{ job_id }` | `{ estado: en_cola / trabajando / listo / error, avance }` | |
| `obtener_huella` | `{ job_id }` o vacío (= el último) | `agenticos.huella_digital/v1` | Estado `borrador` hasta validación en la app. |
| `sugerencias_pendientes` | vacío | lista de mensajes de la bandeja | Patrón bandeja (ARQ-05): Muse la consulta al inicio de cada conversación. |
| `registrar_avance` | `{ fase, evidencia }` | `{ ok }` | Alimenta "Mi ruta" con el progreso del reto. |

Implementación: tabla `diagnostico_job` (user_id, input, estado, resultado, timestamps), un worker que toma trabajos y llama a un perfil Hermes **sin privilegios**, y escritura del resultado en la bóveda. Reutiliza la verificación de token, límites de tamaño y respuestas `no-store` de `api/mcp/route.ts`.

## 4. Fases del reto y quién hace qué

| Fase | Usuario | Muse | Hermes | App |
|---|---|---|---|---|
| F0 Preparación | Instala app, login, entrevista con código de taller | — | — | Guarda contexto confirmado |
| F1 Diagnóstico | Responde 8 preguntas | Arma ficha JSON | — | (Modo C) `mi_contexto` evita repetir |
| F2 Huella digital | Aprueba el envío | Envía ficha, espera respuesta | squad-analista investiga y responde | (Modo C) guarda en bóveda |
| F3 Plan | Aprueba el plan | Analiza reporte → plan 7 días | — | (Modo C) Mi ruta |
| F4 Conexiones | Autoriza IG, FB, Gmail, Calendario | Prueba de lectura de cada una | — | — |
| F5 Automatización | Elige y aprueba | Crea tarea programada con aprobación humana | (Modo C) runner para flujos autónomos | Playground |
| F6 Modo agéntico | Da retroalimentación 10/80/10 | Lista de evidencia + siguientes 3 | — | Registro de avance |

## 5. Pendientes que necesito de ustedes

- Correo del buzón del taller (Modo B) y quién monta el perfil `taller-diagnostico`.
- Código del taller para el campo de la entrevista.
- Confirmar si los asistentes usarán Muse en WhatsApp, la app o muse.ai (cambia dónde activan los conectores).
- Fecha del taller.
