/**
 * ChangeWork — Section 3: How Will AI Change the Way We Work?
 * Bridges to the existing AIForceMultiplier and WorkforceTransformation components
 * with new framing around rework burden, task redistribution, and role evolution.
 */

import { ArrowRight, Clock, RefreshCw, Layers, TrendingUp, AlertCircle } from "lucide-react";

const WORK_SHIFTS = [
  {
    title: "From Task Execution to AI Supervision",
    before: "Workers perform routine tasks directly — data entry, report generation, compliance checks, scheduling.",
    after: "Workers supervise AI outputs, correct errors, and handle exceptions. Half of Singapore's workers already spend 1+ hour/week fixing AI-generated work.",
    metric: "50%",
    metricLabel: "of workers fix AI outputs weekly",
    source: "Staffing Industry Analysts, Mar 2026",
    color: "amber",
  },
  {
    title: "From Specialist Silos to AI-Augmented Generalists",
    before: "Roles defined by narrow specialisation — one person handles KYC, another handles trade settlement, another handles compliance.",
    after: "AI handles routine tasks across all three domains. One worker, augmented by AI, can oversee the full workflow — expanding scope by 3-5× with targeted upskilling.",
    metric: "3-5×",
    metricLabel: "scope expansion per worker",
    source: "AI Force Multiplier Analysis",
    color: "teal",
  },
  {
    title: "From Permanent Headcount to Flexible AI-Human Teams",
    before: "Firms hire contract and temporary staff for volume work — data processing, customer support, back-office operations.",
    after: "AI handles volume; humans handle complexity. DBS is cutting 4,000 contract roles while creating 1,000 permanent AI positions — a shift from quantity to quality.",
    metric: "4,000→1,000",
    metricLabel: "DBS contract→AI role shift",
    source: "BBC News, Feb 2025",
    color: "violet",
  },
  {
    title: "From Degree-Based to Skills-Based Hiring",
    before: "Job requirements specify degrees, years of experience, and certifications. Non-traditional candidates are filtered out.",
    after: "AI-native companies hire for learning agility and AI literacy. PKF-CAP now accepts non-accounting graduates; AI roles increasingly value portfolio over pedigree.",
    metric: "Skills-first",
    metricLabel: "hiring model emerging",
    source: "WSG Workforce Transformation Award, 2025",
    color: "emerald",
  },
];

const REWORK_DATA = [
  { task: "Reviewing AI-generated reports", pct: 68, color: "bg-amber-500" },
  { task: "Correcting AI code suggestions", pct: 54, color: "bg-teal-500" },
  { task: "Editing AI-written communications", pct: 47, color: "bg-violet-500" },
  { task: "Validating AI data analysis", pct: 42, color: "bg-emerald-500" },
  { task: "Fixing AI-generated designs", pct: 31, color: "bg-pink-500" },
];

export default function ChangeWork() {
  return (
    <section id="change-work" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-orange-400" />
          <span className="text-xs font-mono text-orange-400 uppercase tracking-[0.2em]">03</span>
        </div>
        <h2
          className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
        >
          How Will AI Change the Way We Work?
        </h2>
        <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-3xl">
          AI doesn't simply eliminate jobs — it redistributes tasks, creates new quality-assurance functions,
          and shifts the balance between human judgment and machine execution. Four fundamental shifts are
          already underway in Singapore's workforce.
        </p>
      </div>

      {/* Four shifts */}
      <div className="space-y-4 mb-14">
        {WORK_SHIFTS.map((shift, i) => {
          const colorMap: Record<string, { border: string; bg: string; text: string; metricText: string }> = {
            amber: { border: "border-amber-200", bg: "bg-amber-50", text: "text-amber-700", metricText: "text-amber-400" },
            teal: { border: "border-teal-200", bg: "bg-teal-50", text: "text-teal-700", metricText: "text-teal-400" },
            violet: { border: "border-violet-200", bg: "bg-violet-50", text: "text-violet-700", metricText: "text-violet-400" },
            emerald: { border: "border-emerald-200", bg: "bg-emerald-50", text: "text-emerald-700", metricText: "text-emerald-400" },
          };
          const c = colorMap[shift.color];

          return (
            <div key={i} className={`rounded-xl border ${c.border} ${c.bg} p-6`}>
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Content */}
                <div className="flex-1">
                  <h3 className={`text-base font-semibold ${c.text} mb-4`}>{shift.title}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2">Before AI</div>
                      <p className="text-xs text-slate-500 leading-relaxed">{shift.before}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                        <ArrowRight className="w-3 h-3" /> With AI
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">{shift.after}</p>
                    </div>
                  </div>
                  <div className="mt-3 text-[10px] text-slate-400 italic">Source: {shift.source}</div>
                </div>

                {/* Metric */}
                <div className="lg:w-36 shrink-0">
                  <div className="p-4 rounded-xl border border-slate-200 bg-white text-center">
                    <div className={`text-2xl font-bold font-mono ${c.metricText} mb-1`}>{shift.metric}</div>
                    <div className="text-[10px] text-slate-400 leading-tight">{shift.metricLabel}</div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Global Evidence: Who Adjusts Best */}
      <div className="mb-14">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-6 h-px bg-slate-300" />
          <h3 className="text-xs font-mono text-slate-400 uppercase tracking-[0.15em]">Global Evidence: Who Adjusts Best?</h3>
        </div>

        <div className="p-6 rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200">Goldman Sachs · 40 Years of US Labour Data</span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed mb-4">
            Goldman Sachs tracked 20,000+ individuals across four decades to measure the long-term effects of
            technology-driven displacement. The findings reveal that <span className="text-slate-700 font-medium">not all workers are equally affected</span> —
            and that the characteristics determining resilience map directly onto Singapore's workforce structure.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            <div className="p-3 rounded-lg border border-emerald-200 bg-emerald-50">
              <div className="text-lg font-bold font-mono text-emerald-600 mb-1">~50%</div>
              <div className="text-xs text-slate-600 font-medium mb-1">Smaller Earnings Loss</div>
              <div className="text-[10px] text-slate-500 leading-relaxed">
                Younger, college-educated, and urban workers experience cumulative earnings losses roughly
                half as large as other displaced workers — driven by greater occupational mobility.
              </div>
            </div>
            <div className="p-3 rounded-lg border border-teal-200 bg-teal-50">
              <div className="text-lg font-bold font-mono text-teal-600 mb-1">+2pp</div>
              <div className="text-xs text-slate-600 font-medium mb-1">Wage Growth from Retraining</div>
              <div className="text-[10px] text-slate-500 leading-relaxed">
                Workers who participated in retraining within 3 years of displacement achieved ~2pp more
                cumulative wage growth over the following decade, and 10pp lower re-unemployment risk.
              </div>
            </div>
            <div className="p-3 rounded-lg border border-amber-200 bg-amber-50">
              <div className="text-lg font-bold font-mono text-amber-600 mb-1">Shorter Tenure</div>
              <div className="text-xs text-slate-600 font-medium mb-1">= More Transferable Skills</div>
              <div className="text-[10px] text-slate-500 leading-relaxed">
                Workers with shorter tenure at the time of displacement fare better — their skills are less
                occupation-specific and therefore more transferable to new roles.
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg border border-blue-200 bg-blue-50">
            <p className="text-xs text-slate-600 leading-relaxed">
              <span className="font-semibold text-blue-700">Singapore implication:</span> With 52.2% of workers in high-exposure
              roles, Singapore's young, highly educated, and urban workforce profile suggests relatively strong adjustment
              capacity. However, the 5× AI literacy gap between enterprises and SMBs means that the workers with the
              <em> least</em> institutional support are also the most vulnerable to lasting displacement effects.
            </p>
          </div>

          <p className="text-[10px] text-slate-400 mt-3 italic">Source: Pierfrancesco Mei, Goldman Sachs Global Investment Research, April 2026. Based on National Longitudinal Surveys (1979–2022).</p>
        </div>
      </div>

      {/* The Rework Burden */}
      <div className="mb-14">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-6 h-px bg-slate-300" />
          <h3 className="text-xs font-mono text-slate-400 uppercase tracking-[0.15em]">The Emerging Rework Burden</h3>
        </div>

        <div className="p-6 rounded-xl border border-orange-200 bg-orange-50">
          <div className="flex items-start gap-3 mb-5">
            <RefreshCw className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-semibold text-orange-700 mb-1">A New Job Function: AI Quality Assurance</h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                A March 2026 study found that half of Singapore's workers spend at least one hour per week
                fixing or rewriting AI-generated outputs — yet most still report net productivity gains.
                This "rework burden" is creating an under-counted job function not yet captured in official
                occupational classifications.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {REWORK_DATA.map((r) => (
              <div key={r.task} className="flex items-center gap-3">
                <div className="w-48 sm:w-56 text-xs text-slate-500 shrink-0">{r.task}</div>
                <div className="flex-1 h-5 rounded bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full ${r.color} rounded transition-all duration-700`}
                    style={{ width: `${r.pct}%`, opacity: 0.6 }}
                  />
                </div>
                <div className="w-10 text-xs font-mono text-slate-500 text-right">{r.pct}%</div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-[10px] text-slate-400 italic">
            Indicative distribution based on Staffing Industry Analysts survey, March 2026
          </div>
        </div>
      </div>

      {/* Bridge to detailed analysis */}
      <div className="p-5 rounded-xl border border-slate-200 bg-white">
        <div className="flex items-start gap-3">
          <Layers className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-semibold text-slate-600 mb-2">Detailed Analysis Below</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              The sections that follow provide granular data on how AI changes specific occupations:
              the <span className="text-amber-700/70">AI Force Multiplier</span> analysis shows augmentation
              pathways for high-leverage roles, the <span className="text-violet-700/70">Workforce Transformation</span> section
              maps emerging roles and redesign blueprints, and the <span className="text-teal-700/70">Exposure Study</span> scores
              all 1,001 SSOC occupations with demographic breakdowns.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
