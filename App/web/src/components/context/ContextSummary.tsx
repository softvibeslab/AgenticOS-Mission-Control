import { fields, pillars, type Answers } from "@/lib/context-schema";
import { Card, Chip } from "@/components/ui";

export function ContextSummary({ answers }: { answers: Answers }) {
  return <div className="grid gap-4 md:grid-cols-2">
    {pillars.map(p => <Card key={p.id} as="article">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-lg font-bold">{p.title}</h3>
        <Chip tone={p.keys.some(k => answers[k]) ? "verde" : "neutro"}>{p.keys.some(k => answers[k]) ? "Con información" : "Sin dato"}</Chip>
      </div>
      <dl className="space-y-4">
        {p.keys.map(k => <div key={k}>
          <dt className="text-xs text-niebla">{fields.find(f => f.key === k)?.label}</dt>
          <dd className="mt-1 whitespace-pre-wrap break-words text-sm">{answers[k] || "Sin dato"}</dd>
        </div>)}
      </dl>
    </Card>)}
  </div>;
}
