# Textos para los formularios (borrador en inglés)

Los formularios están en inglés. Todo lo que va entre `[CONFIRMAR: …]` depende de tus respuestas o tiene que ser cierto el día que envíes. **Antes de pegar, revisa que cada frase describa algo que ya existe.** Si exageras la etapa, la tracción o el equipo, te arriesgas a un rechazo que no se puede apelar.

## Datos comunes
| Campo | Valor |
|---|---|
| Company / startup name | AgenticVibes (a product of Softvibes) |
| Website | https://agenticvibes.softvibes.pro |
| Work email | rgarciavital@softvibes.pro (buzón Hostinger activo; mismo dominio raíz que el sitio) |
| Founder | Roger [CONFIRMAR: apellido], founder & CEO |
| Country / HQ | Mexico (Cancún, Quintana Roo) |
| Founded | 2026 [CONFIRMAR: mes en que empezaste a construirlo] |
| Legal entity | Aún sin alta fiscal → postular solo a Google y AWS; Microsoft después del RFC |
| Funding | Bootstrapped, no outside investment |
| Team size | [CONFIRMAR: 1 founder + …] |
| Industry | Software / AI agents for SMBs (B2B SaaS) |
| Stage | MVP / pre-revenue [CONFIRMAR: o «early revenue» si hay cobros reales] |

## Descripción corta (≤ 160 caracteres)
> AgenticVibes builds AI agents that work as an "AI department" for small and mid-sized businesses in Mexico and Latin America.

## Descripción del producto (≈ 120 palabras)
> AgenticVibes is AI-agent software for small and mid-sized businesses in Latin America. It turns a company's documents, video transcripts and processes into a navigable knowledge graph (a "brain"), and puts an AI expert on top that answers staff questions in Spanish and cites the exact source note for every claim; one click opens the source in a 3D view of the graph. Scheduled agents research, summarize and keep the brain up to date, with read-only defaults and human approval for actions. Our MVP runs in production on our own infrastructure: a private brain with 500+ notes and a cited chat expert (median answer time ~16 s in our internal test set). SMBs rarely have staff or budget to adopt AI; we package it so they can use it in weeks.

## Problema y cliente (si lo piden)
> Customer: owners and managers of SMBs (10–200 employees) in Mexico/LATAM whose know-how lives in scattered documents and recordings. Problem: staff waste time searching and every new hire is trained from scratch. AgenticVibes gives them an always-available expert grounded in their own content, with sources.

## Cómo usaremos los créditos
- **Google (Start):** "Run our agents on Gemini via Vertex AI (retrieval-augmented answers with citations over each customer's knowledge graph) and host the knowledge-base indexing and APIs on Google Cloud (Cloud Run + Cloud SQL) in the Mexico region, to move the MVP from our single VPS to a scalable setup for our first SMB pilots."
- **AWS (Founders):** "Use Amazon Bedrock for the agents' language models and AWS (ECS/Lambda + RDS) in the Mexico region to host the multi-tenant version of the platform for our first SMB customers."
- **Microsoft:** "Use Azure OpenAI / Azure AI Foundry for the agents and Azure Container Apps for the API, to evaluate model quality and cost for Spanish-language SMB workloads."

## ¿Por qué ahora? (si lo preguntan)
> We have a working MVP and are starting paid pilots with SMBs [CONFIRMAR: solo si es cierto; si no: "and are preparing our first pilots"]. Inference cost is our main variable cost; credits let us validate unit economics before raising capital.

## Campos específicos
| Programa | Campo | Respuesta |
|---|---|---|
| Google Start | Billing account ID | El de la cuenta de GCP creada con el correo del dominio (18 caracteres) |
| Google Start | Funding / investors | None (bootstrapped) |
| AWS Founders | Activate Org ID | Vacío (sin aceleradora) |
| AWS Founders | AWS account ID | El de la cuenta en plan de pago, vinculada al correo del dominio |
| Microsoft | LinkedIn | Perfil con la empresa como cargo actual [CONFIRMAR] |
| Microsoft | Investor code | Vacío |

## Guion de la demo (video de 2 minutos)
1. **0:00–0:15** · Problema en una frase y para quién es.
2. **0:15–1:00** · El experto: una pregunta real sobre los fondos (contenido público), la respuesta con citas y el clic que lleva al nodo. Graba en mifabrain y evita mostrar notas del curso MIFA.
3. **1:00–1:40** · Explorar el grafo: preguntar «sobre este nodo» y mostrar cómo se conectan dos temas.
4. **1:40–2:00** · Qué viene y para qué son los créditos.
