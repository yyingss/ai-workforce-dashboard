/**
 * SkillsGap — Section 5: How Far Is the AI Skills Gap?
 * Quantifies the talent gap, compares retraining vs retrenching costs,
 * and maps the current programme landscape.
 */

import { GraduationCap, TrendingDown, TrendingUp, DollarSign, AlertTriangle, Scale } from "lucide-react";

const GAP_METRICS = [
  { label: "AI Engineering Job Postings", value: "4.2%", sub: "of all Singapore job ads", color: "text-teal-400" },
  { label: "Workers with AI Engineering Skills", value: "1.5%", sub: "of the workforce", color: "text-orange-400" },
  { label: "Talent Gap Ratio", value: "3:1", sub: "demand vs supply", color: "text-red-400" },
  { label: "AI Literacy YoY Growth", value: "70%+", sub: "appearing in non-tech roles", color: "text-emerald-400" },
];

const SIZE_GAP = [
  { segment: "Large Enterprises", aiEngineering: 20, aiLiteracy: 45, color: "bg-teal-500" },
  { segment: "SMBs", aiEngineering: 7.7, aiLiteracy: 9, color: "bg-amber-500" },
];

const COST_COMPARISON = [
  {
    approach: "Retrenching + External Hiring",
    icon: TrendingDown,
    costs: [
      { item: "Severance (avg 2-6 months salary)", range: "$12,000 – $36,000" },
      { item: "Recruitment cost (AI engineer)", range: "$15,000 – $30,000" },
      { item: "Onboarding & ramp-up (3-6 months)", range: "$20,000 – $40,000" },
      { item: "Lost institutional knowledge", range: "Unquantified" },
    ],
    totalRange: "$47,000 – $106,000+",
    timeToValue: "6-12 months",
    risk: "High — new hires may not fit culture; institutional knowledge lost permanently",
    color: "red",
  },
  {
    approach: "Retraining Existing Workers",
    icon: TrendingUp,
    costs: [
      { item: "AI literacy course (SkillsFuture-funded)", range: "$500 – $3,000" },
      { item: "Specialist AI upskilling (6-12 weeks)", range: "$5,000 – $15,000" },
      { item: "Productivity dip during training", range: "$3,000 – $8,000" },
      { item: "Mentorship & on-the-job learning", range: "$2,000 – $5,000" },
    ],
    totalRange: "$10,500 – $31,000",
    timeToValue: "3-6 months",
    risk: "Low-Medium — not all workers will successfully transition; requires management commitment",
    color: "emerald",
  },
];

const PROGRAMMES = [
  { name: "SkillsFuture Credit", coverage: "All workers", amount: "Up to $4,000 (top-ups)", gap: "Not targeted at AI specifically" },
  { name: "SkillsFuture Enterprise Credit (SFEC)", coverage: "Employers", amount: "$10,000 credit", gap: "Broad — not AI-specific" },
  { name: "Enterprise Workforce Transformation Programme (EWTP)", coverage: "Firms with transformation plans", amount: "Up to 70% salary support", gap: "Complex application; low SME uptake" },
  { name: "Productivity Solutions Grant (PSG)", coverage: "SMEs", amount: "Up to 50% of solution cost", gap: "Covers tools, not training" },
  { name: "Mentorship Support Grant (MSG)", coverage: "Innovation & workforce transformation", amount: "Varies", gap: "Limited awareness among SMEs" },
  { name: "SP Centre of Innovation", coverage: "Manufacturing SMEs", amount: "Technical consultation", gap: "Sector-specific; limited AI focus" },
  { name: "NYP AI Ignitor Programme", coverage: "SMEs seeking AI adoption", amount: "Workshops + prototyping", gap: "Capacity constraints" },
  { name: "ASME-ITE Partnership", coverage: "SMEs needing technical training", amount: "Subsidised courses", gap: "Not AI-specific yet" },
  { name: "SGTech AI-Ready Initiative", coverage: "SMEs at all AI readiness stages", amount: "Workshops + clinics", gap: "Just launched (Apr 2026); untested" },
];

export default function SkillsGap() {
  return (
    <section id="skills-gap" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-rose-500/60" />
          <span className="text-xs font-mono text-rose-400 uppercase tracking-[0.2em]">05</span>
        </div>
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}
        >
          How Far Is the AI Skills Gap?
        </h2>
        <p className="text-white/50 text-sm md:text-base leading-relaxed max-w-3xl">
          LinkedIn's February 2026 report quantified Singapore's AI talent mismatch at 3:1 — for every
          qualified AI worker, there are three unfilled positions. But the gap is not uniform: it varies
          dramatically by company size, and the economics of closing it favour retraining over retrenching.
        </p>
      </div>

      {/* Gap metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-14">
        {GAP_METRICS.map((m) => (
          <div key={m.label} className="p-4 rounded-xl border border-white/8 bg-white/[0.02]">
            <div className={`text-2xl md:text-3xl font-bold font-mono ${m.color} mb-1`}>{m.value}</div>
            <div className="text-xs text-white/60 font-medium mb-0.5">{m.label}</div>
            <div className="text-[10px] text-white/30">{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Enterprise vs SMB gap */}
      <div className="mb-14">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-6 h-px bg-white/20" />
          <h3 className="text-xs font-mono text-white/40 uppercase tracking-[0.15em]">The SME–Enterprise Divide</h3>
        </div>

        <div className="p-6 rounded-xl border border-amber-500/15 bg-amber-500/[0.03]">
          <p className="text-xs text-white/50 leading-relaxed mb-5">
            AI skills are <span className="text-amber-300 font-semibold">5× more prevalent at large enterprises than at SMBs</span>.
            This is the most critical structural gap in Singapore's AI readiness — and it means that
            economy-wide AI productivity gains will be constrained until SME capability catches up.
          </p>

          <div className="space-y-4">
            {SIZE_GAP.map((sg) => (
              <div key={sg.segment}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-white/60 font-medium">{sg.segment}</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-white/30">AI Engineering Skills</span>
                      <span className="text-[10px] font-mono text-white/50">{sg.aiEngineering}%</span>
                    </div>
                    <div className="h-3 rounded bg-white/5 overflow-hidden">
                      <div
                        className={`h-full ${sg.color} rounded transition-all duration-700`}
                        style={{ width: `${sg.aiEngineering * 2.5}%`, opacity: 0.7 }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] text-white/30">AI Literacy</span>
                      <span className="text-[10px] font-mono text-white/50">{sg.aiLiteracy}%</span>
                    </div>
                    <div className="h-3 rounded bg-white/5 overflow-hidden">
                      <div
                        className={`h-full ${sg.color} rounded transition-all duration-700`}
                        style={{ width: `${sg.aiLiteracy * 1.1}%`, opacity: 0.5 }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 text-[10px] text-white/25 italic">Source: LinkedIn APAC Special Report, February 2026</div>
        </div>
      </div>

      {/* Retraining vs Retrenching */}
      <div className="mb-14">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-6 h-px bg-white/20" />
          <h3 className="text-xs font-mono text-white/40 uppercase tracking-[0.15em]">The Economics: Retraining vs Retrenching</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COST_COMPARISON.map((cc) => {
            const colorMap: Record<string, { border: string; bg: string; text: string; totalBg: string }> = {
              red: { border: "border-red-500/20", bg: "bg-red-500/[0.03]", text: "text-red-400", totalBg: "bg-red-500/10" },
              emerald: { border: "border-emerald-500/20", bg: "bg-emerald-500/[0.03]", text: "text-emerald-400", totalBg: "bg-emerald-500/10" },
            };
            const c = colorMap[cc.color];
            const Icon = cc.icon;

            return (
              <div key={cc.approach} className={`rounded-xl border ${c.border} ${c.bg} p-5`}>
                <div className="flex items-center gap-2 mb-4">
                  <Icon className={`w-4 h-4 ${c.text}`} />
                  <h4 className={`text-sm font-semibold ${c.text}`}>{cc.approach}</h4>
                </div>

                <div className="space-y-2 mb-4">
                  {cc.costs.map((cost) => (
                    <div key={cost.item} className="flex items-center justify-between">
                      <span className="text-xs text-white/45">{cost.item}</span>
                      <span className="text-xs font-mono text-white/60 shrink-0 ml-2">{cost.range}</span>
                    </div>
                  ))}
                </div>

                <div className={`p-3 rounded-lg ${c.totalBg} mb-3`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white/60">Estimated Total per Worker</span>
                    <span className={`text-sm font-bold font-mono ${c.text}`}>{cc.totalRange}</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/30">Time to value</span>
                    <span className="text-white/50 font-mono">{cc.timeToValue}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-white/30">Risk: </span>
                    <span className="text-[10px] text-white/45">{cc.risk}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 p-4 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.03]">
          <div className="flex items-start gap-3">
            <Scale className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
            <div>
              <h4 className="text-sm font-semibold text-emerald-300 mb-1">The Verdict</h4>
              <p className="text-xs text-white/50 leading-relaxed">
                Retraining is <span className="text-emerald-300 font-semibold">2-3× cheaper per worker</span> than
                retrenching and externally hiring, with faster time-to-value and lower risk. PKF-CAP's experience
                confirms this: by investing in AI tools and structured mentorship, they achieved 50% efficiency
                gains while expanding their hiring pool — at a fraction of the cost of replacing their workforce.
                The economic case for retraining is clear; the policy challenge is making it accessible to SMEs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Current programme landscape */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          <span className="w-6 h-px bg-white/20" />
          <h3 className="text-xs font-mono text-white/40 uppercase tracking-[0.15em]">Current Programme Landscape</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-3 text-white/40 font-mono uppercase tracking-wider text-[10px]">Programme</th>
                <th className="text-left py-3 px-3 text-white/40 font-mono uppercase tracking-wider text-[10px]">Coverage</th>
                <th className="text-left py-3 px-3 text-white/40 font-mono uppercase tracking-wider text-[10px]">Support</th>
                <th className="text-left py-3 px-3 text-white/40 font-mono uppercase tracking-wider text-[10px]">Gap</th>
              </tr>
            </thead>
            <tbody>
              {PROGRAMMES.map((p, i) => (
                <tr key={p.name} className={`border-b border-white/5 ${i % 2 === 0 ? "bg-white/[0.01]" : ""}`}>
                  <td className="py-2.5 px-3 text-white/70 font-medium">{p.name}</td>
                  <td className="py-2.5 px-3 text-white/45">{p.coverage}</td>
                  <td className="py-2.5 px-3 text-white/45">{p.amount}</td>
                  <td className="py-2.5 px-3 text-amber-400/60">{p.gap}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
