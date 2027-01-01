Documentación de producto de AgenticOS. Índice: [Home](Home).

# Diagramas

Diagramas de la app web, en Mermaid. GitHub los dibuja en la vista del archivo. Los diagramas interactivos anteriores del ecosistema siguen en esta carpeta como HTML.

## 1. Contexto del sistema

```mermaid
flowchart LR
  Visitante["Visitante"]
  Miembro["Miembro"]
  ClienteMCP["Cliente MCP<br/>p. ej. Muse"]
  Admin["Admin / operador"]
  App["App AgenticOS<br/>Next.js"]
  Google["Google<br/>identidad"]
  Correo["Correo transaccional"]
  Hermes["Hermes<br/>operación interna"]

  Visitante -->|"portada, login, legales"| App
  Miembro -->|"sesión, entrevista, bóveda, playground"| App
  ClienteMCP -->|"POST /api/mcp solo lectura"| App
  App -->|"OIDC identidad"| Google
  App -->|"enlace mágico"| Correo
  Admin -->|"publica y vigila health"| App
  Hermes -.->|"fuera del MCP de miembros"| App
```

Hermes no recibe tareas desde el token del miembro. El MCP de miembros solo lee contexto y flujos.

## 2. Arquitectura de componentes

```mermaid
flowchart TB
  subgraph navegador["Navegador / PWA"]
    UI["Páginas React"]
    SW["Service worker<br/>sin caché de /api ni páginas privadas"]
  end

  subgraph next["Next.js App Router"]
    Proxy["proxy.ts<br/>redirección optimista"]
    Paginas["Páginas con requireSession"]
    AuthAPI["/api/auth"]
    ContextAPI["/api/context"]
    WfAPI["/api/workflows"]
    MuseAPI["/api/muse/link"]
    MCP["/api/mcp"]
    Health["/api/health"]
  end

  BA["Better Auth"]
  DB[("SQLite")]

  UI --> Proxy --> Paginas
  UI --> AuthAPI --> BA
  UI --> ContextAPI
  UI --> WfAPI
  UI --> MuseAPI
  Cliente["Cliente MCP"] --> MCP
  Operador["Healthcheck"] --> Health
  BA --> DB
  ContextAPI --> DB
  WfAPI --> DB
  MuseAPI --> DB
  MCP --> DB
  Health --> DB
  Paginas --> DB
```

## 3. Login con Google o enlace mágico

```mermaid
sequenceDiagram
  actor V as Visitante
  participant App as App AgenticOS
  participant BA as Better Auth
  participant G as Google
  participant Mail as Correo

  V->>App: Abre /login
  alt Google
    V->>App: Continuar con Google
    App->>G: OIDC identidad
    G-->>App: Callback
    App->>BA: Crea o recupera sesión
  else Enlace mágico
    V->>App: Pide enlace al correo
    App->>BA: Guarda token con hash, 15 min
    BA->>Mail: Envía enlace de un solo uso
    V->>App: Abre el enlace
    App->>BA: Valida y abre sesión
  end
  App-->>V: Redirige a /inicio o next interno
```

## 4. Onboarding y contexto confirmado

```mermaid
sequenceDiagram
  actor M as Miembro
  participant UI as /onboarding
  participant API as PUT /api/context
  participant DB as member_context
  participant Inicio as /inicio y /boveda

  M->>UI: Responde un paso
  UI->>API: action=draft + revisión
  API->>DB: Guarda borrador de esa cuenta
  M->>UI: Revisa y confirma
  UI->>API: action=confirm
  API->>DB: Copia a confirmed_json
  Inicio->>DB: Lee solo lo confirmado
  Inicio-->>M: Nombre, proyecto, objetivo, tarea
```

## 5. Conectar Muse y consumir el MCP

```mermaid
sequenceDiagram
  actor M as Miembro
  participant UI as /conecta-muse
  participant Link as /api/muse/link
  participant MCP as POST /api/mcp
  participant DB as muse_link + contexto + flujos
  actor C as Cliente MCP

  M->>UI: Acepta el aviso de solo lectura
  UI->>Link: POST crea vínculo
  Link->>DB: Guarda hash del token
  Link-->>UI: Muestra el token una vez
  M->>C: Entrega URL y token al cliente
  C->>MCP: initialize / tools/list / tools/call
  MCP->>DB: Verifica hash y lee solo esa cuenta
  MCP-->>C: mi_contexto o mis_workflows
  M->>UI: Revoca
  UI->>Link: DELETE
  C->>MCP: Nueva llamada
  MCP-->>C: 401
```

## 6. Modelo de datos actual

Better Auth crea sus tablas de usuario, sesión, cuenta y verificación. La app añade tres tablas propias. Todas las filas de miembro apuntan a `user.id` y se borran en cascada.

```mermaid
erDiagram
  USER ||--o{ SESSION : tiene
  USER ||--o{ ACCOUNT : tiene
  USER ||--o| MEMBER_CONTEXT : confirma
  USER ||--o{ MEMBER_WORKFLOWS : guarda
  USER ||--o| MUSE_LINK : autoriza

  USER {
    string id PK
    string email
    string name
  }
  SESSION {
    string id PK
    string userId FK
    datetime expiresAt
  }
  ACCOUNT {
    string id PK
    string userId FK
    string providerId
  }
  MEMBER_CONTEXT {
    string user_id PK
    string draft_json
    string confirmed_json
    int step
    int revision
    int confirmed_version
  }
  MEMBER_WORKFLOWS {
    string id PK
    string user_id FK
    string draft_json
    int version
  }
  MUSE_LINK {
    string user_id PK
    string token_hash
    string consent_version
    datetime last_call_at
    datetime revoked_at
  }
```

No hay tablas de diagnóstico, archivos, cobro ni organizaciones. PostgreSQL con aislamiento por política es REQ-018 y sigue pendiente.
