/**
 * Header — AI Workforce Impact Study
 * Reorganized: 4-tab structure
 *   Study Narrative (blue) — 6 questions + exec summary
 *   Interactive Tools (amber) — ICT Framework, Find Your Path, Scenarios, Simulation
 *   Deep Dive Data (teal) — unchanged
 *   Appendix (slate) — unchanged
 */

import { useEffect, useState } from "react";

interface HeaderProps {
  activeSection: string;
}

const CATEGORIES = [
  {
    id: "narrative",
    label: "Study Narrative",
    color: "blue" as const,
    firstSection: "executive-summary",
    sections: [
      { id: "executive-summary", label: "Executive Summary" },
      { id: "invest", label: "01 · Investment" },
      { id: "ai-native", label: "02 · AI-Native Cos" },
      { id: "change-work", label: "03 · Future of Work" },
      { id: "best-practices", label: "04 · Best Practices" },
      { id: "skills-gap", label: "05 · Skills Gap" },
      { id: "policy", label: "06 · Policy" },
    ],
  },
  {
    id: "tools",
    label: "Interactive Tools",
    color: "amber" as const,
    firstSection: "ict-framework",
    sections: [
      { id: "ict-framework", label: "ICT Framework" },
      { id: "find-your-path", label: "Find Your Path" },
      { id: "policy-scenarios", label: "Scenarios" },
      { id: "swarm-simulation", label: "Simulation" },
    ],
  },
  {
    id: "deep-dive",
    label: "Deep Dive Data",
    color: "teal" as const,
    firstSection: "ai-force-multiplier",
    sections: [
      { id: "ai-force-multiplier", label: "AI Force Multiplier" },
      { id: "advanced-analysis", label: "Multi-Framework" },
      { id: "workforce-transformation", label: "Transformation" },
      { id: "overview", label: "Exposure Overview" },
      { id: "treemap", label: "Exposure Map" },
      { id: "sectors", label: "Sectors" },
      { id: "demographics", label: "Demographics" },
      { id: "occupations", label: "Top Occupations" },
    ],
  },
  {
    id: "appendix",
    label: "Appendix",
    color: "slate" as const,
    firstSection: "policy-gap",
    sections: [
      { id: "policy-gap", label: "Policy Gap Analysis" },
      { id: "methodology", label: "Methodology" },
    ],
  },
];

const COLORS = {
  blue: {
    activeTab:    "text-blue-700 border-b-2 border-blue-600",
    inactiveTab:  "text-slate-400 hover:text-blue-600 border-b-2 border-transparent",
    dot:          "bg-blue-600",
    subBg:        "bg-blue-50 border-t border-blue-100",
    activePill:   "bg-blue-600 text-white shadow-sm",
    inactivePill: "text-slate-500 hover:text-blue-700 hover:bg-blue-50 border border-transparent",
  },
  amber: {
    activeTab:    "text-amber-700 border-b-2 border-amber-600",
    inactiveTab:  "text-slate-400 hover:text-amber-600 border-b-2 border-transparent",
    dot:          "bg-amber-500",
    subBg:        "bg-amber-50 border-t border-amber-100",
    activePill:   "bg-amber-600 text-white shadow-sm",
    inactivePill: "text-slate-500 hover:text-amber-700 hover:bg-amber-50 border border-transparent",
  },
  teal: {
    activeTab:    "text-teal-700 border-b-2 border-teal-600",
    inactiveTab:  "text-slate-400 hover:text-teal-600 border-b-2 border-transparent",
    dot:          "bg-teal-600",
    subBg:        "bg-teal-50 border-t border-teal-100",
    activePill:   "bg-teal-600 text-white shadow-sm",
    inactivePill: "text-slate-500 hover:text-teal-700 hover:bg-teal-50 border border-transparent",
  },
  slate: {
    activeTab:    "text-slate-700 border-b-2 border-slate-500",
    inactiveTab:  "text-slate-400 hover:text-slate-600 border-b-2 border-transparent",
    dot:          "bg-slate-500",
    subBg:        "bg-slate-50 border-t border-slate-200",
    activePill:   "bg-slate-600 text-white shadow-sm",
    inactivePill: "text-slate-500 hover:text-slate-700 hover:bg-slate-50 border border-transparent",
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
      const offset = 130;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const activeCat =
    CATEGORIES.find((cat) => cat.sections.some((s) => s.id === activeSection)) ??
    CATEGORIES[0];

  const c = COLORS[activeCat.color];
  const hasSubRow = activeCat.sections.length > 1;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">

      {/* Row 1: Brand + source badges */}
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-12">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="3" fill="currentColor" className="text-blue-600" />
                <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1.2" className="text-blue-300" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-slate-800 leading-none tracking-tight">
                AI Workforce Impact
              </div>
              <div className="text-[10px] text-slate-400 font-mono leading-none mt-0.5">
                Singapore · 2024–2026
              </div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-1.5">
            {["SSOC 2024", "MOM LFS", "Budget 2026", "LinkedIn 2026"].map((label) => (
              <span
                key={label}
                className="px-2 py-0.5 rounded text-[10px] font-mono text-slate-400 border border-slate-200 bg-slate-50"
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Category tabs */}
      <div className="border-t border-slate-100 px-4 sm:px-6 lg:px-8">
        <div className="flex items-stretch gap-0 h-11 overflow-x-auto scrollbar-none">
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
                  transition-all duration-200 whitespace-nowrap shrink-0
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

      {/* Row 3: Section pills */}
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
