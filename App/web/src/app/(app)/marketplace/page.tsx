"use client";
import { useMemo, useState } from "react";
import { Search, SearchX, FileText, Puzzle, Gem, Info } from "lucide-react";
import { Card, Chip, Button, PageHeader, SectionTitle } from "@/components/ui";
import { marketplace } from "@/lib/sample-data";

const filters = ["Todos", "Templates", "Integraciones", "Gratis · Comunidad", "Premium"] as const;
type Filter = (typeof filters)[number];

export default function MarketplacePage() {
  const [filter, setFilter] = useState<Filter>("Todos");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const items = useMemo(() => {
    const term = q.trim().toLowerCase();
    return marketplace.filter((m) => {
      if (filter === "Templates" && m.kind !== "Template") return false;
      if (filter === "Integraciones" && m.kind !== "Integración") return false;
      if (filter === "Gratis · Comunidad" && m.plan === "Premium") return false;
      if (filter === "Premium" && m.plan !== "Premium") return false;
      return !term || `${m.title} ${m.description}`.toLowerCase().includes(term);
    });
  }, [filter, q]);

  return (
    <>
      <PageHeader title="Marketplace" subtitle="Templates e integraciones listos para tu espacio" />

      <label className="relative block">
        <span className="sr-only">Buscar templates o integraciones</span>
        <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-niebla" strokeWidth={1.75} />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar templates o integraciones…"
          className="min-h-12 w-full rounded-[12px] border border-acero-fuerte/60 bg-grafito pl-12 pr-4 text-blanco placeholder:text-niebla focus:border-verde focus:outline-none"
        />
      </label>

      <div role="tablist" aria-label="Filtrar" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={`min-h-10 shrink-0 rounded-full border px-4 text-sm font-semibold ${filter === f ? "border-verde bg-verde text-negro" : "border-acero bg-grafito text-blanco hover:border-acero-fuerte"}`}
          >
            {f}
          </button>
        ))}
      </div>

      <section className="flex flex-col gap-4" aria-labelledby="destacados">
        <SectionTitle aside={`${items.length} disponibles`}><span id="destacados">Destacados</span></SectionTitle>
        {items.length === 0 ? (
          <Card className="flex flex-col items-center gap-2 py-10 text-center">
            <SearchX aria-hidden className="size-8 text-niebla" strokeWidth={1.75} />
            <p className="font-display text-lg font-bold">Sin resultados</p>
            <p className="text-sm text-niebla">Intenta con otro término o cambia el filtro seleccionado.</p>
          </Card>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {items.map((m) => {
              const premium = m.plan === "Premium";
              const KindIcon = m.kind === "Template" ? FileText : Puzzle;
              return (
                <li key={m.title}>
                  <Card as="article" className="flex h-full flex-col gap-3">
                    <div className="flex items-center justify-between gap-3">
                      {premium ? (
                        <Chip tone="neutro" className="!border-verde/50 !bg-transparent !text-cristal"><Gem aria-hidden className="size-3.5 text-verde" strokeWidth={1.75} />Premium</Chip>
                      ) : (
                        <Chip>Gratis · Comunidad</Chip>
                      )}
                      <span className="flex items-center gap-1.5 text-sm text-niebla"><KindIcon aria-hidden className="size-4" strokeWidth={1.75} />{m.kind}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold leading-snug">{m.title}</h3>
                    <p className="text-sm text-niebla">{m.description}</p>
                    <div className="mt-auto flex flex-col gap-2 pt-2">
                      {premium ? (
                        <>
                          <Button className="w-full" aria-expanded={open === m.title} onClick={() => setOpen(open === m.title ? null : m.title)}>Explorar</Button>
                          {open === m.title && (
                            <p className="flex items-start gap-2 rounded-[12px] border border-acero bg-negro p-3 text-sm text-niebla">
                              <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-verde" strokeWidth={1.75} />
                              Las integraciones Premium llegan en una próxima fase. En el piloto no hay cobro ni planes activos.
                            </p>
                          )}
                        </>
                      ) : (
                        <Button variant="secondary" className="w-full">Usar template</Button>
                      )}
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
