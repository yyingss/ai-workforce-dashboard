/**
 * Header component — Dark Intelligence Dashboard
 * Sticky top navigation with three category groups:
 *   1. Exposure Study
 *   2. Research Insight
 *   3. Workforce Transformation
 */

interface HeaderProps {
  activeSection: string;
}

const CATEGORIES = [
  {
    label: "Exposure Study",
    color: "text-teal-400",
    activeBg: "bg-teal-500/15",
    activeText: "text-teal-300",
    borderColor: "border-teal-500/30",
    sections: [
      { id: "overview", label: "Overview" },
      { id: "treemap", label: "AI Exposure Map" },
      { id: "sectors", label: "Exposed Sectors" },
      { id: "demographics", label: "Demographics" },
      { id: "occupations", label: "Top Occupations" },
      { id: "methodology", label: "Methodology" },
    ],
  },
  {
    label: "Research Insight",
    color: "text-amber-400",
    activeBg: "bg-amber-500/15",
    activeText: "text-amber-300",
    borderColor: "border-amber-500/30",
    sections: [
      { id: "ai-force-multiplier", label: "AI as Force Multiplier" },
    ],
  },
  {
    label: "Workforce Transformation",
    color: "text-violet-400",
    activeBg: "bg-violet-500/15",
    activeText: "text-violet-300",
    borderColor: "border-violet-500/30",
    sections: [
      { id: "workforce-transformation", label: "Transformation" },
    ],
  },
];

export default function Header({ activeSection }: HeaderProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-background/95 backdrop-blur-md">
      <div className="container">
        <div className="flex items-center gap-4 h-14">

          {/* Logo / Title */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-7 h-7 rounded bg-primary/20 border border-primary/40 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="3" fill="currentColor" className="text-primary" />
                <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1" className="text-primary/50" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground leading-none">AI Workforce Impact</div>
              <div className="text-[10px] text-muted-foreground font-mono leading-none mt-0.5">Singapore 2024</div>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-px h-6 bg-white/10 shrink-0" />

          {/* Navigation — grouped by category */}
          <nav className="hidden lg:flex items-center gap-1 flex-1 overflow-x-auto scrollbar-none">
            {CATEGORIES.map((cat, ci) => (
              <div key={cat.label} className="flex items-center gap-0.5">
                {/* Category label pill */}
                <div className={`flex items-center gap-1 px-2 py-1 rounded-md mr-0.5`}>
                  <span className={`text-[9px] font-bold uppercase tracking-[0.12em] ${cat.color} whitespace-nowrap`}>
                    {cat.label}
                  </span>
                </div>

                {/* Section buttons */}
                {cat.sections.map((s) => {
                  const isActive = activeSection === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => scrollTo(s.id)}
                      className={`px-2.5 py-1 text-[11px] font-medium rounded transition-all whitespace-nowrap ${
                        isActive
                          ? `${cat.activeBg} ${cat.activeText} border ${cat.borderColor}`
                          : "text-muted-foreground hover:text-foreground hover:bg-white/5 border border-transparent"
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}

                {/* Separator between categories */}
                {ci < CATEGORIES.length - 1 && (
                  <div className="w-px h-5 bg-white/10 mx-1.5 shrink-0" />
                )}
              </div>
            ))}
          </nav>

          {/* Mobile: compact active section label */}
          <div className="flex lg:hidden flex-1 items-center justify-center">
            {CATEGORIES.map((cat) =>
              cat.sections.find((s) => s.id === activeSection) ? (
                <span key={cat.label} className={`text-xs font-semibold ${cat.color}`}>{cat.label}</span>
              ) : null
            )}
          </div>

          {/* Source badge */}
          <div className="hidden xl:flex items-center shrink-0">
            <span className="text-[10px] px-2 py-1 rounded border border-white/10 bg-white/5 text-muted-foreground font-mono whitespace-nowrap">
              SSOC 2024 · MOM LFS · Anthropic
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
