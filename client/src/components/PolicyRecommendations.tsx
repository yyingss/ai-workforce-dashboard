/**
 * PolicyRecommendations — Section 6: What Is the Best Policy to Reduce Cost and Maximise Output?
 * Synthesises all evidence into a policy framework with specific recommendations.
 */

import { Shield, Target, Zap, Users, Building2, GraduationCap, ArrowRight, CheckCircle2, AlertTriangle } from "lucide-react";

interface PolicyRec {
  title: string;
  rationale: string;
  mechanism: string;
  expectedImpact: string;
  costEfficiency: string;
  priority: "critical" | "high" | "medium";
  icon: React.ElementType;
  color: string;
}

const POLICY_RECS: PolicyRec[] = [
  {
    title: "AI Literacy as a National Baseline Skill",
    rationale: "AI literacy grew 70% YoY and is appearing in non-technical roles. Yet SMB workers are 5× less likely to have it than enterprise workers. Without universal AI literacy, productivity gains will be concentrated in large firms.",
    mechanism: "Mandate AI literacy modules in all SkillsFuture-funded courses. Weight SkillsFuture credits toward AI literacy. Integrate AI literacy into polytechnic and ITE curricula across all disciplines.",
    expectedImpact: "Closes the SME-enterprise AI literacy gap within 3-5 years. Enables economy-wide productivity gains rather than sector-specific ones.",
    costEfficiency: "High — AI literacy courses cost $500-$3,000 per worker, with multiplier effects across all job functions.",
    priority: "critical",
    icon: GraduationCap,
    color: "teal",
  },
  {
    title: "Targeted Displacement Support for Contract Workers",
    rationale: "DBS's 4,000 contract worker cuts reveal that the most precarious workers bear disproportionate AI displacement risk. Current schemes (EWTP, MSG) primarily support permanent staff transitions.",
    mechanism: "Extend EWTP eligibility to contract and temporary workers. Create a dedicated AI Displacement Fund providing 3-6 months of salary support + mandatory upskilling for displaced contract workers.",
    expectedImpact: "Protects the most vulnerable worker segment. Prevents a two-tier labour market where permanent staff are retrained while contract workers are simply released.",
    costEfficiency: "Medium — higher per-worker cost than prevention, but prevents long-term unemployment costs and social safety net burden.",
    priority: "critical",
    icon: Shield,
    color: "red",
  },
  {
    title: "Scale Polytechnic AI Centres of Innovation",
    rationale: "SP COI, NYP AI Ignitor, and ASME-ITE provide SME-accessible AI support but are capacity-constrained and sector-specific. SMEs need local, hands-on guidance — not just online courses.",
    mechanism: "Triple funding for polytechnic COIs. Add dedicated AI tracks to SP COI and NYP programmes. Expand ASME-ITE partnership to include AI-specific technical training. Target 500+ SMEs per year per COI.",
    expectedImpact: "Creates a distributed network of AI capability centres that SMEs can access locally, reducing the geographic and knowledge barriers to AI adoption.",
    costEfficiency: "High — polytechnic infrastructure already exists. Marginal cost of adding AI tracks is low relative to building new institutions.",
    priority: "high",
    icon: Building2,
    color: "violet",
  },
  {
    title: "Sector-Specific AI Workforce Transition Plans",
    rationale: "The four National AI Missions (manufacturing, logistics, finance, healthcare) will each create different displacement and creation patterns. A one-size-fits-all policy cannot address sector-specific needs.",
    mechanism: "Require each National AI Mission to include a workforce transition plan with measurable targets: number of workers retrained, new roles created, displacement support provided. Report progress annually.",
    expectedImpact: "Ensures that AI investment and workforce preparation advance in lockstep, preventing the gap from widening further.",
    costEfficiency: "High — adds accountability to existing budget allocations without requiring new funding.",
    priority: "high",
    icon: Target,
    color: "amber",
  },
  {
    title: "AI Rework Recognition in Occupational Standards",
    rationale: "50% of workers spend 1+ hour/week fixing AI outputs, but 'AI quality assurance' is not recognised in SSOC or any occupational framework. This invisible work is uncompensated and untracked.",
    mechanism: "Update SSOC to include AI-augmented task categories. Recognise AI output review, prompt engineering, and human-AI teaming as formal competencies in the Skills Framework.",
    expectedImpact: "Makes AI-related work visible in labour statistics, enabling better policy targeting and fair compensation for workers performing AI QA functions.",
    costEfficiency: "Low cost — primarily administrative. High long-term value for labour market data quality.",
    priority: "medium",
    icon: Zap,
    color: "emerald",
  },
  {
    title: "Incentivise Retraining Over Retrenching",
    rationale: "Retraining costs $10,500-$31,000 per worker vs $47,000-$106,000+ for retrenching and rehiring. Yet firms default to retrenching because the upfront cost is borne by the firm while retrenchment costs are partially socialised.",
    mechanism: "Increase EWTP salary support to 80% for AI-specific retraining. Introduce a 'retraining tax credit' that offsets 50% of AI upskilling costs against corporate tax. Make retrenchment benefit obligations proportional to firm size and profitability.",
    expectedImpact: "Shifts the economic calculus in favour of retraining. Reduces the 14,400 annual retrenchment figure while maintaining workforce productivity.",
    costEfficiency: "Very high — the $16,000-$75,000 per-worker saving from retraining over retrenching more than offsets the tax credit cost.",
    priority: "critical",
    icon: Users,
    color: "orange",
  },
];

const PRIORITY_CONFIG = {
  critical: { label: "Critical Priority", bg: "bg-red-100", text: "text-red-400", border: "border-red-200" },
  high: { label: "High Priority", bg: "bg-amber-100", text: "text-amber-400", border: "border-amber-200" },
  medium: { label: "Medium Priority", bg: "bg-emerald-100", text: "text-emerald-400", border: "border-emerald-500/30" },
};

export default function PolicyRecommendations() {
  return (
    <section id="policy" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-emerald-400" />
          <span className="text-xs font-mono text-emerald-400 uppercase tracking-[0.2em]">06</span>
        </div>
        <h2
          className="text-3xl md:text-4xl font-bold text-slate-900 mb-4"
        >
          What Is the Best Policy Mix?
        </h2>
        <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-3xl">
          The evidence points to six policy interventions that would reduce the cost of AI transition
          while maximising workforce output. Three are critical priorities requiring immediate action;
          two are high-priority structural reforms; one is a medium-priority administrative update.
        </p>
      </div>

      {/* Policy recommendations */}
      <div className="space-y-4 mb-14">
        {POLICY_RECS.map((p, i) => {
          const colorMap: Record<string, { border: string; bg: string; text: string; iconBg: string }> = {
            teal: { border: "border-teal-200", bg: "bg-teal-50", text: "text-teal-700", iconBg: "bg-teal-100" },
            red: { border: "border-red-200", bg: "bg-red-50", text: "text-red-700", iconBg: "bg-red-100" },
            violet: { border: "border-violet-200", bg: "bg-violet-50", text: "text-violet-700", iconBg: "bg-violet-100" },
            amber: { border: "border-amber-200", bg: "bg-amber-50", text: "text-amber-700", iconBg: "bg-amber-100" },
            emerald: { border: "border-emerald-200", bg: "bg-emerald-50", text: "text-emerald-700", iconBg: "bg-emerald-100" },
            orange: { border: "border-orange-200", bg: "bg-orange-50", text: "text-orange-700", iconBg: "bg-orange-100" },
          };
          const c = colorMap[p.color];
          const pr = PRIORITY_CONFIG[p.priority];
          const Icon = p.icon;

          return (
            <div key={i} className={`rounded-xl border ${c.border} ${c.bg} p-6`}>
              {/* Header */}
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg ${c.iconBg} flex items-center justify-center shrink-0`}>
                    <Icon className={`w-4 h-4 ${c.text}`} />
                  </div>
                  <h3 className={`text-base font-semibold ${c.text}`}>{p.title}</h3>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${pr.bg} ${pr.text} ${pr.border} border shrink-0`}>
                  {pr.label}
                </span>
              </div>

              {/* Rationale */}
              <p className="text-xs text-slate-500 leading-relaxed mb-4">{p.rationale}</p>

              {/* Details grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Mechanism</div>
                  <p className="text-xs text-slate-500 leading-relaxed">{p.mechanism}</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Expected Impact</div>
                  <p className="text-xs text-slate-500 leading-relaxed">{p.expectedImpact}</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Cost Efficiency</div>
                  <p className="text-xs text-slate-500 leading-relaxed">{p.costEfficiency}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Global Evidence: Recession Risk */}
      <div className="mb-14 p-5 rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200">Global Evidence · Why Timing Matters</span>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed mb-4">
          Goldman Sachs’ longitudinal analysis reveals a critical policy timing dimension: the costs of
          technological displacement are <span className="text-red-600 font-semibold">significantly amplified during economic downturns</span>.
          If AI-driven retrenchments coincide with a recession, the damage to workers deepens substantially.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <div className="p-3 rounded-lg border border-red-200 bg-red-50">
            <div className="text-lg font-bold font-mono text-red-500 mb-1">+3 weeks</div>
            <div className="text-[10px] text-slate-600 font-medium">Additional unemployment duration when tech displacement occurs during a recession vs expansion</div>
          </div>
          <div className="p-3 rounded-lg border border-red-200 bg-red-50">
            <div className="text-lg font-bold font-mono text-red-500 mb-1">+5pp</div>
            <div className="text-[10px] text-slate-600 font-medium">Higher probability of subsequent unemployment spell during recessionary displacement</div>
          </div>
          <div className="p-3 rounded-lg border border-red-200 bg-red-50">
            <div className="text-lg font-bold font-mono text-red-500 mb-1">+5pp</div>
            <div className="text-[10px] text-slate-600 font-medium">Higher probability of exiting the labour force entirely</div>
          </div>
        </div>

        <div className="p-3 rounded-lg border border-blue-200 bg-blue-50">
          <p className="text-xs text-slate-600 leading-relaxed">
            <span className="font-semibold text-blue-700">Policy implication:</span> Singapore should implement
            retraining infrastructure and displacement support <em>before</em> a potential downturn — not in
            response to one. The six recommendations above are most cost-effective when deployed proactively.
            Firms disproportionately shed routine jobs during recessions, and displaced workers compete for
            fewer vacancies in rapidly contracting occupations. Pre-positioning retraining capacity and
            contract worker protections now would significantly reduce the amplified costs of recessionary displacement.
          </p>
        </div>

        <p className="text-[10px] text-slate-400 mt-3 italic">Source: Pierfrancesco Mei, Goldman Sachs Global Investment Research, April 2026</p>
      </div>

      {/* Summary framework */}
      <div className="p-6 rounded-xl border border-slate-200 bg-white">
        <h3 className="text-sm font-semibold text-slate-700 mb-4">Policy Framework Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg border border-red-500/15 bg-red-50">
            <div className="text-xs font-mono text-red-400 uppercase tracking-wider mb-2">Immediate (0-12 months)</div>
            <div className="space-y-2">
              <div className="flex items-start gap-2 text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                <span>AI literacy as national baseline</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                <span>Contract worker displacement fund</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                <span>Retraining tax credit</span>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-lg border border-amber-200 bg-amber-50">
            <div className="text-xs font-mono text-amber-400 uppercase tracking-wider mb-2">Structural (1-3 years)</div>
            <div className="space-y-2">
              <div className="flex items-start gap-2 text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                <span>Scale polytechnic AI COIs</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                <span>Sector-specific AI workforce plans</span>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-lg border border-emerald-200 bg-emerald-50">
            <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">Foundational (3-5 years)</div>
            <div className="space-y-2">
              <div className="flex items-start gap-2 text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                <span>SSOC AI task recognition</span>
              </div>
              <div className="flex items-start gap-2 text-xs text-slate-500">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                <span>Full AI literacy integration in education</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
