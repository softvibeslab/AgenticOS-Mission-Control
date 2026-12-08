/**
 * Official AgenticOS lockup (Brand Book v1.0): Nodo isotipo + "Agentic" (Blanco Señal)
 * + "OS" (Verde Agente) + optional "BY SOFTVIBES". Never redraw, recolor or add glow.
 */
export function Isotipo({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true">
      <rect x="3" y="3" width="114" height="114" rx="32" fill="#111817" stroke="#2EF59B" strokeOpacity=".4" strokeWidth="3" />
      <circle cx="47" cy="60" r="21" fill="none" stroke="#2EF59B" strokeWidth="9" />
      <path d="M68 60H84" stroke="#2EF59B" strokeWidth="5" strokeLinecap="round" />
      <circle cx="91" cy="60" r="9" fill="#C3F7E6" />
    </svg>
  );
}

export function Logo({
  size = "md",
  showDescriptor = true,
  stacked = false,
}: {
  size?: "sm" | "md" | "lg";
  showDescriptor?: boolean;
  stacked?: boolean;
}) {
  const iso = { sm: 28, md: 36, lg: 52 }[size];
  const word = { sm: "text-lg", md: "text-[22px]", lg: "text-[34px]" }[size];
  return (
    <span className={`inline-flex items-center gap-2.5 ${stacked ? "flex-col" : ""}`} aria-label="AgenticOS by Softvibes">
      <Isotipo size={iso} />
      <span className={`flex flex-col leading-none ${stacked ? "items-center" : ""}`}>
        <span className={`font-display font-extrabold ${word}`} style={{ letterSpacing: "-0.035em" }}>
          Agentic<span className="text-verde">OS</span>
        </span>
        {showDescriptor && (
          <span className="mt-1 whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.32em] text-niebla">by Softvibes</span>
        )}
      </span>
    </span>
  );
}
