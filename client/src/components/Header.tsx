/**
 * Header — AI Workforce Impact Dashboard
 *
 * Three rows:
 *   Row 1: Brand + source badges
 *   Row 2: Three category tabs (always visible)
 *   Row 3: Section pills — only for the ACTIVE category (collapses when inactive)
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
    firstSection: "ai-force-multiplier",
    sections: [
      { id: "ai-force-multiplier", label: "AI as Force Multiplier" },
      { id: "advanced-analysis", label: "Multi-Framework Analysis" },
    ],
  },
  {
    id: "workforce-transformation",
    label: "Workforce Transformation",
    color: "violet" as const,
    firstSection: "workforce-transformation",
    sections: [
      { id: "workforce-transformation", label: "Emerging Roles & Pathways" },
    ],
  },
  {
    id: "exposure-study",
    label: "Exposure Study",
    color: "teal" as const,
    firstSection: "overview",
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
    activeTab: "text-amber-300 border-b-2 border-amber-400 bg-amber-500/8",
    inactiveTab: "text-muted-foreground hover:text-amber-300/80 border-b-2 border-transparent hover:border-amber-400/40",
    dot: "bg-amber-400",
    subRow: "border-amber-500/20 bg-amber-500/4",
    activeBtn: "text-amber-200 bg-amber-500/20 border border-amber-500/40",
    inactiveBtn: "text-amber-300/60 hover:text-amber-200 hover:bg-amber-500/10 border border-transparent",
  },
  violet: {
    activeTab: "text-violet-300 border-b-2 border-violet-400 bg-violet-500/8",
    inactiveTab: "text-muted-foreground hover:text-violet-300/80 border-b-2 border-transparent hover:border-violet-400/40",
    dot: "bg-violet-400",
    subRow: "border-violet-500/20 bg-violet-500/4",
    activeBtn: "text-violet-200 bg-violet-500/20 border border-violet-500/40",
    inactiveBtn: "text-violet-300/60 hover:text-violet-200 hover:bg-violet-500/10 border border-transparent",
  },
  teal: {
    activeTab: "text-teal-300 border-b-2 border-teal-400 bg-teal-500/8",
    inactiveTab: "text-muted-foreground hover:text-teal-300/80 border-b-2 border-transparent hover:border-teal-400/40",
    dot: "bg-teal-400",
    subRow: "border-teal-500/20 bg-teal-500/4",
    activeBtn: "text-teal-200 bg-teal-500/20 border border-teal-500/40",
    inactiveBtn: "text-teal-300/60 hover:text-teal-200 hover:bg-teal-500/10 border border-transparent",
  },
};

export default function Header({ activeSection }: HeaderProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Determine which category the active section belongs to
  const activeCat = CATEGORIES.find((cat) =>
    cat.sections.some((s) => s.id === activeSection)
  ) ?? CATEGORIES[0];

  return (
    <header className="sticky top-0 z-50 bg-background/97 backdrop-blur-md border-b border-white/8">

      {/* ── Row 1: Brand + source badges ── */}
      <div className="container">
        <div className="flex items-center justify-between h-11 gap-4">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-6 h-6 rounded-md bg-primary/15 border border-primary/30 flex items-center justify-center">
              <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="3" fill="currentColor" className="text-primary" />
                <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1" className="text-primary/40" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-foreground leading-none tracking-tight">AI Workforce Impact</div>
              <div className="text-[10px] text-muted-foreground font-mono leading-none mt-0.5">Singapore 2024</div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-muted-foreground font-mono">
            <span className="px-2 py-0.5 rounded border border-white/10 bg-white/4">SSOC 2024</span>
            <span className="text-white/20">·</span>
            <span className="px-2 py-0.5 rounded border border-white/10 bg-white/4">MOM LFS</span>
            <span className="text-white/20">·</span>
            <span className="px-2 py-0.5 rounded border border-white/10 bg-white/4">Anthropic</span>
          </div>
        </div>
      </div>

      {/* ── Row 2: Category tabs ── */}
      <div className="border-t border-white/6">
        <div className="container">
          <div className="flex items-stretch gap-0">
            {CATEGORIES.map((cat) => {
              const c = COLOR[cat.color];
              const isActive = activeCat.id === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => scrollTo(cat.firstSection)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide transition-all whitespace-nowrap ${
                    isActive ? c.activeTab : c.inactiveTab
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${c.dot} ${isActive ? "opacity-100" : "opacity-30"}`} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Row 3: Section pills for active category only ── */}
      {activeCat.sections.length > 1 && (
        <div className={`border-t ${activeCat ? COLOR[activeCat.color].subRow : ""}`}>
          <div className="container">
            <div className="flex items-center gap-1.5 py-1.5 overflow-x-auto scrollbar-none">
              {activeCat.sections.map((s) => {
                const c = COLOR[activeCat.color];
                const isActive = activeSection === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => scrollTo(s.id)}
                    className={`px-3 py-1 text-[11px] font-medium rounded-md transition-all whitespace-nowrap ${
                      isActive ? c.activeBtn : c.inactiveBtn
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
