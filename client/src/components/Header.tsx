/**
 * Header — AI Workforce Impact Dashboard
 *
 * Design: Dark intelligence terminal aesthetic
 * Row 1 (h-12): Brand logo + source badges
 * Row 2 (h-11): Three category tabs — always visible, colour-coded
 * Row 3 (h-10): Section pills — only for the ACTIVE category, animated slide-in
 *
 * Section order: Research Insight → Workforce Transformation → Exposure Study
 * Colors: Research=amber, Transformation=violet, Exposure=teal
 */

import { useEffect, useState } from "react";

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
      { id: "policy-gap", label: "Policy Gaps" },
      { id: "methodology", label: "Methodology" },
    ],
  },
];

const COLORS = {
  amber: {
    activeTab:    "text-amber-300 border-b-2 border-amber-400",
    inactiveTab:  "text-white/40 hover:text-amber-200/70 border-b-2 border-transparent",
    dot:          "bg-amber-400",
    subBg:        "bg-amber-500/5 border-t border-amber-500/15",
    activePill:   "bg-amber-500/25 text-amber-200 border border-amber-400/50 shadow-sm shadow-amber-500/10",
    inactivePill: "text-amber-300/50 hover:text-amber-200 hover:bg-amber-500/10 border border-transparent",
  },
  violet: {
    activeTab:    "text-violet-300 border-b-2 border-violet-400",
    inactiveTab:  "text-white/40 hover:text-violet-200/70 border-b-2 border-transparent",
    dot:          "bg-violet-400",
    subBg:        "bg-violet-500/5 border-t border-violet-500/15",
    activePill:   "bg-violet-500/25 text-violet-200 border border-violet-400/50 shadow-sm shadow-violet-500/10",
    inactivePill: "text-violet-300/50 hover:text-violet-200 hover:bg-violet-500/10 border border-transparent",
  },
  teal: {
    activeTab:    "text-teal-300 border-b-2 border-teal-400",
    inactiveTab:  "text-white/40 hover:text-teal-200/70 border-b-2 border-transparent",
    dot:          "bg-teal-400",
    subBg:        "bg-teal-500/5 border-t border-teal-500/15",
    activePill:   "bg-teal-500/25 text-teal-200 border border-teal-400/50 shadow-sm shadow-teal-500/10",
    inactivePill: "text-teal-300/50 hover:text-teal-200 hover:bg-teal-500/10 border border-transparent",
  },
};

export default function Header({ activeSection }: HeaderProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 120; // account for sticky header height
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  // Determine which category the active section belongs to
  const activeCat =
    CATEGORIES.find((cat) => cat.sections.some((s) => s.id === activeSection)) ??
    CATEGORIES[0];

  const c = COLORS[activeCat.color];
  const hasSubRow = activeCat.sections.length > 1;

  return (
    <header className="sticky top-0 z-50 bg-[oklch(0.12_0.005_285)] backdrop-blur-md border-b border-white/8">

      {/* ── Row 1: Brand + source badges ── */}
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">

          {/* Logo + title */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0">
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="3" fill="currentColor" className="text-primary" />
                <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2" className="text-primary/40" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-white leading-none tracking-tight">
                AI Workforce Impact
              </div>
              <div className="text-[10px] text-white/35 font-mono leading-none mt-0.5">
                Singapore 2024
              </div>
            </div>
          </div>

          {/* Source badges */}
          <div className="hidden sm:flex items-center gap-1.5">
            {["SSOC 2024", "MOM LFS", "Anthropic"].map((label) => (
              <span
                key={label}
                className="px-2 py-0.5 rounded text-[10px] font-mono text-white/35 border border-white/8 bg-white/3"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Row 2: Category tabs ── */}
      <div className="border-t border-white/6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-stretch gap-0 h-11">
          {CATEGORIES.map((cat) => {
            const cc = COLORS[cat.color];
            const isActive = activeCat.id === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => scrollTo(cat.firstSection)}
                className={`
                  flex items-center gap-2 px-5 h-full
                  text-[11px] font-semibold tracking-wider uppercase
                  transition-all duration-200 whitespace-nowrap
                  ${isActive ? cc.activeTab : cc.inactiveTab}
                `}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 transition-opacity ${cc.dot} ${
                    isActive ? "opacity-100" : "opacity-20"
                  }`}
                />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Row 3: Section pills for active category (only when > 1 section) ── */}
      {mounted && hasSubRow && (
        <div className={`${c.subBg} px-4 sm:px-6 lg:px-8`}>
          <div className="flex items-center gap-1.5 h-10 overflow-x-auto scrollbar-none">
            {activeCat.sections.map((s) => {
              const isActive = activeSection === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => scrollTo(s.id)}
                  className={`
                    px-3 py-1.5 rounded-md text-[11px] font-medium
                    transition-all duration-150 whitespace-nowrap shrink-0
                    ${isActive ? c.activePill : c.inactivePill}
                  `}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
