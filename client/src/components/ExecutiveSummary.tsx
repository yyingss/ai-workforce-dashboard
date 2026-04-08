/**
 * ExecutiveSummary — Opening section, professional light theme
 */

import { ArrowDown, TrendingUp, Users, Building2, GraduationCap, ShieldCheck, Target } from "lucide-react";

const KEY_FINDINGS = [
  {
    stat: "4.76",
    unit: "/10",
    label: "Employment-Weighted AI Exposure",
    detail: "Singapore's workforce sits at moderate-to-high AI exposure — above the global OECD average, reflecting its services-heavy economy.",
    color: "text-amber-600",
    border: "border-amber-200",
    bg: "bg-amber-50",
  },
  {
    stat: "52.2",
    unit: "%",
    label: "Workers in High-Exposure Roles",
    detail: "Over half of Singapore's 2.36M employed residents work in occupations scoring 5+ on the AI exposure index.",
    color: "text-orange-600",
    border: "border-orange-200",
    bg: "bg-orange-50",
  },
  {
    stat: "3:1",
    unit: "",
    label: "AI Talent Gap Ratio",
    detail: "4.2% of job postings require AI engineering skills, but only 1.5% of the workforce qualifies — a structural mismatch.",
    color: "text-blue-600",
    border: "border-blue-200",
    bg: "bg-blue-50",
  },
  {
    stat: "60+",
    unit: "",
    label: "AI Centres of Excellence",
    detail: "From UBS to Grab to Razer — Singapore hosts 60+ AI COEs across finance, logistics, manufacturing, and media.",
    color: "text-violet-600",
    border: "border-violet-200",
    bg: "bg-violet-50",
  },
];

const NARRATIVE_SECTIONS = [
  { icon: Target, label: "Where Should Singapore Invest?", id: "invest", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: Building2, label: "What Do AI-Native Companies Look Like?", id: "ai-native", color: "text-teal-600", bg: "bg-teal-50" },
  { icon: TrendingUp, label: "How Will AI Change the Way We Work?", id: "change-work", color: "text-orange-600", bg: "bg-orange-50" },
  { icon: ShieldCheck, label: "What Are the Best Practices to Adopt?", id: "best-practices", color: "text-violet-600", bg: "bg-violet-50" },
  { icon: GraduationCap, label: "How Far Is the Skills Gap?", id: "skills-gap", color: "text-rose-600", bg: "bg-rose-50" },
  { icon: Users, label: "What Is the Best Policy Mix?", id: "policy", color: "text-emerald-600", bg: "bg-emerald-50" },
];

export default function ExecutiveSummary() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 130;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section id="executive-summary" className="relative px-4 md:px-8 max-w-7xl mx-auto">
      {/* Subtle dot grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle, #334155 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* ── Hero block ── */}
      <div className="relative z-10 pt-20 pb-16">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-px bg-blue-400" />
          <span className="text-xs font-mono text-blue-600 uppercase tracking-[0.2em]">
            Singapore · 2024–2026 · SSOC 2024
          </span>
        </div>

        {/* Headline */}
        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.08] mb-6 max-w-4xl"
        >
          The Impact of AI on{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-teal-500 to-emerald-500">
            Singapore's Workforce
          </span>
        </h1>

        {/* Thesis statement */}
        <p className="text-slate-500 text-base md:text-lg leading-relaxed max-w-3xl mb-4">
          A comprehensive study scoring all <span className="text-slate-800 font-medium">1,001 SSOC occupations</span> against
          the Anthropic AI exposure framework, enriched with job posting data, retrenchment trends,
          AI Centre of Excellence mapping, and workforce transformation award analysis — to answer
          six critical questions about Singapore's AI-driven future.
        </p>
        <p className="text-slate-400 text-sm leading-relaxed max-w-3xl mb-12">
          Cross-referenced with OECD, McKinsey, and BCG research frameworks. Employment data from MOM Labour Force Survey 2024.
          COE and policy data current to Budget 2026.
        </p>
      </div>

      {/* ── Key findings ── */}
      <div className="relative z-10 pb-14">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-6 h-px bg-slate-300" />
          <h2 className="text-xs font-mono text-slate-400 uppercase tracking-[0.15em]">Key Findings</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {KEY_FINDINGS.map((kf, i) => (
            <div
              key={i}
              className={`p-5 rounded-xl border ${kf.border} ${kf.bg} hover:shadow-md transition-shadow`}
            >
              <div className={`text-3xl md:text-4xl font-bold font-mono ${kf.color} mb-1`}>
                {kf.stat}
                <span className="text-lg opacity-60">{kf.unit}</span>
              </div>
              <div className="text-sm font-semibold text-slate-700 mb-2">{kf.label}</div>
              <div className="text-xs text-slate-500 leading-relaxed">{kf.detail}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── The "So What" ── */}
      <div className="relative z-10 pb-14">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-6 h-px bg-amber-400" />
            <h2 className="text-xs font-mono text-amber-600 uppercase tracking-[0.15em]">The Central Tension</h2>
          </div>
          <div className="p-6 rounded-xl border border-amber-200 bg-amber-50">
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
              Singapore is in an <span className="text-amber-700 font-semibold">"AI transition window"</span> — technology
              adoption is outpacing workforce capabilities. The 3-to-1 talent gap, 14,400 retrenchments in 2025
              (highest in I&C and finance), and the concentration of 60+ AI COEs in the same sectors experiencing
              the most disruption create both <span className="text-slate-800 font-medium">urgent risk</span> and <span className="text-slate-800 font-medium">extraordinary opportunity</span>.
            </p>
            <p className="text-slate-500 text-sm leading-relaxed mb-4">
              The question is not whether AI will transform Singapore's workforce — it already is. The question is
              whether policy, investment, and upskilling can close the gap before the transition window narrows.
              This study examines the evidence across six dimensions.
            </p>
            <div className="p-4 rounded-lg border border-slate-200 bg-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200">Global Evidence</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Goldman Sachs analysis of four decades of US labour data (Apr 2026) confirms that technology-displaced workers face
                <span className="text-slate-700 font-medium"> persistent scarring</span>: ~10pp lower earnings growth over 10 years, delayed homeownership,
                and higher re-unemployment risk. Critically, <span className="text-amber-700 font-medium">recessions amplify these costs</span> — adding
                ~3 weeks of unemployment and 5pp higher labour force exit risk. However, younger and college-educated workers adjust
                more flexibly, and retraining programmes measurably cushion the impact.
              </p>
              <p className="text-[10px] text-slate-400 mt-2 italic">Source: Pierfrancesco Mei, Goldman Sachs Global Investment Research, April 2026</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Navigation: Six Questions ── */}
      <div className="relative z-10 pb-16">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-6 h-px bg-slate-300" />
          <h2 className="text-xs font-mono text-slate-400 uppercase tracking-[0.15em]">This Study Answers</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {NARRATIVE_SECTIONS.map((s, i) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => scrollTo(s.id)}
                className="group flex items-center gap-4 p-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 hover:shadow-sm transition-all text-left"
              >
                <div className={`w-9 h-9 rounded-lg ${s.bg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                  <Icon className={`w-4.5 h-4.5 ${s.color}`} />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono mb-0.5">0{i + 1}</div>
                  <div className="text-sm font-medium text-slate-700 group-hover:text-slate-900 transition-colors">
                    {s.label}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Sources row ── */}
      <div className="relative z-10 pb-10">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span className="font-medium">Sources:</span>
          {[
            "Anthropic 2024",
            "OECD 2023",
            "McKinsey MGI 2023",
            "BCG / Harvard 2023",
            "MOM LFS 2024",
            "MOM Job Vacancies 2025",
            "LinkedIn APAC 2026",
            "Budget 2026",
            "SkillsFuture SG",
            "Goldman Sachs GIR 2026",
          ].map((s, i) => (
            <span key={i} className="px-2 py-0.5 rounded border border-slate-200 text-slate-500 bg-white">
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="relative z-10 flex justify-center pb-8">
        <button
          onClick={() => scrollTo("invest")}
          className="flex flex-col items-center gap-2 text-slate-300 hover:text-blue-500 transition-colors group"
          aria-label="Begin reading"
        >
          <span className="text-xs font-mono uppercase tracking-widest">Begin</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
