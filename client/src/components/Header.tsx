/**
 * Header — AI Workforce Impact Dashboard
 * Two-row sticky nav:
 *   Row 1: Brand + source badge
 *   Row 2: Three category tabs, each with their section buttons underneath
 *
 * Section order: Research Insight → Workforce Transformation → Exposure Study
 */

interface HeaderProps {
  activeSection: string;
}

const CATEGORIES = [
  {
    id: "research-insight",
    label: "Research Insight",
    color: "amber" as const,
    sections: [
      { id: "ai-force-multiplier", label: "AI as Force Multiplier" },
    ],
  },
  {
    id: "workforce-transformation",
    label: "Workforce Transformation",
    color: "violet" as const,
    sections: [
      { id: "workforce-transformation", label: "Emerging Roles" },
      { id: "workforce-transformation", label: "Job Redesign" },
      { id: "workforce-transformation", label: "Pathways" },
    ],
  },
  {
    id: "exposure-study",
    label: "Exposure Study",
    color: "teal" as const,
    sections: [
      { id: "overview", label: "Overview" },
      { id: "treemap", label: "AI Exposure Map" },
      { id: "sectors", label: "Exposed Sectors" },
      { id: "demographics", label: "Demographics" },
      { id: "occupations", label: "Top Occupations" },
      { id: "methodology", label: "Methodology" },
    ],
  },
];

const COLOR = {
  amber: {
    tab: "border-amber-500 text-amber-300 bg-amber-500/10",
    tabInactive: "border-transparent text-muted-foreground hover:text-amber-300/70 hover:border-amber-500/40",
    btn: "text-amber-200 bg-amber-500/15 border-amber-500/30",
    btnInactive: "text-muted-foreground hover:text-amber-200/70 hover:bg-amber-500/8",
    dot: "bg-amber-400",
  },
  violet: {
    tab: "border-violet-500 text-violet-300 bg-violet-500/10",
    tabInactive: "border-transparent text-muted-foreground hover:text-violet-300/70 hover:border-violet-500/40",
    btn: "text-violet-200 bg-violet-500/15 border-violet-500/30",
    btnInactive: "text-muted-foreground hover:text-violet-200/70 hover:bg-violet-500/8",
    dot: "bg-violet-400",
  },
  teal: {
    tab: "border-teal-500 text-teal-300 bg-teal-500/10",
    tabInactive: "border-transparent text-muted-foreground hover:text-teal-300/70 hover:border-teal-500/40",
    btn: "text-teal-200 bg-teal-500/15 border-teal-500/30",
    btnInactive: "text-muted-foreground hover:text-teal-200/70 hover:bg-teal-500/8",
    dot: "bg-teal-400",
  },
};

export default function Header({ activeSection }: HeaderProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Determine which category contains the active section
  const activeCategoryId = CATEGORIES.find((cat) =>
    cat.sections.some((s) => s.id === activeSection)
  )?.id ?? "research-insight"; // default to first category

  return (
    <header className="sticky top-0 z-50 bg-background/97 backdrop-blur-md border-b border-white/8">

      {/* ── Row 1: Brand + source ── */}
      <div className="container">
        <div className="flex items-center justify-between h-12 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-7 h-7 rounded-md bg-primary/15 border border-primary/30 flex items-center justify-center">
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="3" fill="currentColor" className="text-primary" />
                <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1" className="text-primary/40" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-foreground leading-none tracking-tight">
                AI Workforce Impact
              </div>
              <div className="text-[10px] text-muted-foreground font-mono leading-none mt-0.5">
                Singapore 2024
              </div>
            </div>
          </div>

          {/* Source badge */}
          <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-muted-foreground font-mono">
            <span className="px-2 py-0.5 rounded border border-white/10 bg-white/4">SSOC 2024</span>
            <span className="text-white/20">·</span>
            <span className="px-2 py-0.5 rounded border border-white/10 bg-white/4">MOM LFS</span>
            <span className="text-white/20">·</span>
            <span className="px-2 py-0.5 rounded border border-white/10 bg-white/4">Anthropic</span>
          </div>
        </div>
      </div>

      {/* ── Row 2: Category tabs + section pills ── */}
      <div className="border-t border-white/6 bg-background/60">
        <div className="container">
          <div className="flex items-stretch gap-0 overflow-x-auto scrollbar-none">
            {CATEGORIES.map((cat, ci) => {
              const c = COLOR[cat.color];
              const isCatActive = activeCategoryId === cat.id;
              return (
                <div
                  key={cat.id}
                  className={`flex items-center gap-1 py-2 pr-4 ${ci > 0 ? "pl-4 border-l border-white/8" : ""}`}
                >
                  {/* Category label */}
                  <button
                    onClick={() => scrollTo(cat.sections[0].id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border-b-2 text-[10px] font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-all mr-1 ${
                      isCatActive ? c.tab : c.tabInactive
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${c.dot} ${isCatActive ? "opacity-100" : "opacity-40"}`} />
                    {cat.label}
                  </button>

                  {/* Section pills */}
                  {cat.sections.map((s) => {
                    const isActive = activeSection === s.id;
                    return (
                      <button
                        key={`${s.id}-${s.label}`}
                        onClick={() => scrollTo(s.id)}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded-md border transition-all whitespace-nowrap ${
                          isActive ? `${c.btn} border` : `border-transparent ${c.btnInactive}`
                        }`}
                      >
                        {s.label}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
