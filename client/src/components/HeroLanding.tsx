/**
 * HeroLanding — Full-width introductory screen
 * Design: Dark Intelligence Dashboard — Aptos / Plus Jakarta Sans
 *
 * Purpose: Orient first-time visitors with study framing, navigation guide,
 * and four headline KPIs before they scroll into the research sections.
 */

import { ArrowDown, BarChart3, Brain, TrendingUp } from "lucide-react";

const SECTIONS = [
  { color: "text-amber-400", dot: "bg-amber-400", label: "Research Insight", desc: "AI augmentation, multi-framework analysis" },
  { color: "text-violet-400", dot: "bg-violet-400", label: "Workforce Transformation", desc: "Emerging roles, redesign blueprints, pathways" },
  { color: "text-teal-400",   dot: "bg-teal-400",   label: "Exposure Study",           desc: "Treemap, demographics, policy gaps" },
];

const KPIS = [
  { value: "4.76", unit: "/10", label: "Employment-Weighted AI Exposure", color: "text-amber-400" },
  { value: "1,001", unit: "", label: "SSOC Occupations Scored", color: "text-teal-400" },
  { value: "52.2", unit: "%", label: "Workers in High-Exposure Roles", color: "text-orange-400" },
  { value: "691K", unit: "", label: "Workers on Transformation Pathways", color: "text-violet-400" },
];

export default function HeroLanding() {
  const scrollToFirst = () => {
    const el = document.getElementById("ai-force-multiplier");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between px-4 md:px-8 pt-20 pb-10 max-w-7xl mx-auto">
      {/* Background grid texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center py-12">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-px bg-teal-400" />
          <span className="text-xs font-mono text-teal-400 uppercase tracking-[0.2em]">Singapore · 2024 · SSOC 2024</span>
        </div>

        {/* Headline */}
        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] mb-6 max-w-4xl"
          style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}
        >
          AI Impact on <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-amber-400 to-orange-500">
            Singapore's Workforce
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="text-slate-500 text-base md:text-lg leading-relaxed max-w-2xl mb-10">
          A comprehensive study scoring all <span className="text-slate-700">1,001 SSOC occupations</span> against
          the Anthropic AI exposure framework, cross-referenced with OECD, McKinsey, and BCG research —
          and mapping structured transformation pathways for Singapore's workforce.
        </p>

        {/* KPI row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12 max-w-3xl">
          {KPIS.map((kpi, i) => (
            <div key={i} className="p-4 rounded-xl border border-slate-200 bg-white">
              <div className={`text-2xl md:text-3xl font-bold font-mono ${kpi.color}`}>
                {kpi.value}<span className="text-lg">{kpi.unit}</span>
              </div>
              <div className="text-xs text-slate-400 mt-1 leading-tight">{kpi.label}</div>
            </div>
          ))}
        </div>

        {/* Section guide */}
        <div className="flex flex-col sm:flex-row gap-3 mb-10">
          {SECTIONS.map((s, i) => (
            <div key={i} className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border border-slate-200 bg-white">
              <span className={`w-2 h-2 rounded-full ${s.dot} shrink-0`} />
              <div>
                <div className={`text-xs font-semibold ${s.color}`}>{s.label}</div>
                <div className="text-xs text-slate-400">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Sources */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span>Sources:</span>
          {["Anthropic 2024", "OECD 2023", "McKinsey MGI 2023", "BCG / Harvard 2023", "MOM LFS 2024", "SkillsFuture SG"].map((s, i) => (
            <span key={i} className="px-2 py-0.5 rounded border border-slate-200 text-slate-400">{s}</span>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="relative z-10 flex justify-center pb-4">
        <button
          onClick={scrollToFirst}
          className="flex flex-col items-center gap-2 text-slate-300 hover:text-slate-500 transition-colors group"
          aria-label="Scroll to research"
        >
          <span className="text-xs font-mono uppercase tracking-widest">Explore Research</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
