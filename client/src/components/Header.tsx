/**
 * Header component — Dark Intelligence Dashboard
 * Sticky top navigation with section anchors
 */

interface HeaderProps {
  activeSection: string;
}

const sections = [
  { id: "overview", label: "Overview" },
  { id: "treemap", label: "AI Exposure Map" },
  { id: "sectors", label: "Exposed Sectors" },
  { id: "demographics", label: "Demographics" },
  { id: "occupations", label: "Top Occupations" },
  { id: "ai-force-multiplier", label: "AI as Force Multiplier" },
  { id: "workforce-transformation", label: "Transformation" },
  { id: "methodology", label: "Methodology" },
];

export default function Header({ activeSection }: HeaderProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-background/90 backdrop-blur-md">
      <div className="container">
        <div className="flex items-center justify-between h-14">
          {/* Logo / Title */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-primary/20 border border-primary/40 flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="3" fill="currentColor" className="text-primary" />
                <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1" className="text-primary/50" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground leading-none">AI Workforce Impact</div>
              <div className="text-xs text-muted-foreground font-mono leading-none mt-0.5">Singapore 2024</div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors ${
                  activeSection === s.id
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                }`}
              >
                {s.label}
              </button>
            ))}
          </nav>

          {/* Source badge */}
          <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground">
            <span className="px-2 py-1 rounded border border-white/10 bg-white/5">
              SSOC 2024 · MOM LFS · Anthropic Framework
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
