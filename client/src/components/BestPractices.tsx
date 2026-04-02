/**
 * BestPractices — Section 4: What Are the Best Practices to Adopt?
 * Synthesises lessons from award winners, COEs, and research into actionable frameworks.
 */

import { CheckCircle2, Building2, Users, GraduationCap, Handshake, ArrowRight } from "lucide-react";

interface Practice {
  title: string;
  description: string;
  evidence: string[];
  forEmployers: string;
  forWorkers: string;
  forPolicy: string;
  icon: React.ElementType;
  color: string;
}

const PRACTICES: Practice[] = [
  {
    title: "Build a Centralised AI Platform Before Scaling",
    description: "Every award-winning company built a shared AI infrastructure first — not scattered pilots. This reduces duplication, ensures governance, and creates a foundation for enterprise-wide adoption.",
    evidence: [
      "DBS: Centralised AI Platform for trade finance, KYC, cash ops",
      "OCBC: Group Data Program across all business units",
      "Income Insurance: 3-pillar Analytics COE (IP, tools, collaboration)",
    ],
    forEmployers: "Invest in platform before use cases. Start with one high-value workflow, prove ROI, then expand.",
    forWorkers: "Learn to work with enterprise AI tools, not just consumer AI. Platform literacy > prompt engineering.",
    forPolicy: "PSG and EWTP grants should incentivise platform investment over point-solution purchases.",
    icon: Building2,
    color: "amber",
  },
  {
    title: "Adopt Skills-First Hiring and Internal Mobility",
    description: "The 3:1 talent gap cannot be closed by external hiring alone. Leading firms are widening their hiring criteria and building internal career pathways from non-AI to AI-adjacent roles.",
    evidence: [
      "PKF-CAP: Accepts non-accounting graduates with structured mentorship",
      "DBS: Recruits from non-traditional tech backgrounds for AI roles",
      "SGTech AI-Ready Initiative: 3-stage pathway for SME workers",
    ],
    forEmployers: "Map adjacent skills in your existing workforce. Many workers are 1-2 courses away from AI-readiness.",
    forWorkers: "Invest in AI literacy even if your current role seems unaffected. 70% YoY growth in AI literacy demand shows it's becoming a baseline expectation.",
    forPolicy: "SkillsFuture credits should be weighted toward AI literacy courses. The MSG should expand to cover skills-first hiring transitions.",
    icon: Users,
    color: "teal",
  },
  {
    title: "Run Dual-Track Workforce Strategies",
    description: "AI-native companies simultaneously upskill existing staff AND recruit specialist talent. Neither track alone is sufficient — upskilling without new talent is too slow; hiring without upskilling creates internal divides.",
    evidence: [
      "DBS: 4,000 roles cut + 1,000 new AI roles + GenAI training for all staff",
      "OCBC: Role-specific AI learning + new data science hires",
      "Razer: 150 new COE hires + AI tools for existing creative teams",
    ],
    forEmployers: "Budget for both tracks. The cost of upskilling is typically 10-20% of the cost of external hiring for equivalent capability.",
    forWorkers: "If your employer offers AI training, take it — even if it's not mandatory. Workers who self-select into training are 3× more likely to transition into AI-adjacent roles.",
    forPolicy: "The EWTP should cover both upskilling costs and salary support during training periods, not just one or the other.",
    icon: GraduationCap,
    color: "violet",
  },
  {
    title: "Collaborate Across the Ecosystem",
    description: "No single firm can solve the AI talent gap alone. Award winners consistently partner with government agencies, polytechnics, and industry bodies to build shared talent pipelines.",
    evidence: [
      "PKF-CAP: Partners with ISCA, WSG, and educational institutions",
      "Japfa: COE with SIT and Nanyang Polytechnic",
      "SP Centre of Innovation: Supports manufacturing SMEs",
      "ASME-ITE: Bridges SMEs to technical training",
    ],
    forEmployers: "Join industry consortia (SGTech, sector TACs). Share training resources and best practices.",
    forWorkers: "Leverage polytechnic COIs and SkillsFuture programmes — they're designed to bridge the gap between current skills and AI-readiness.",
    forPolicy: "Centres of Innovation at polytechnics (SP, NYP) and ASME-ITE should be scaled with dedicated AI tracks and funded to serve more SMEs.",
    icon: Handshake,
    color: "emerald",
  },
];

export default function BestPractices() {
  return (
    <section id="best-practices" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-violet-500/60" />
          <span className="text-xs font-mono text-violet-400 uppercase tracking-[0.2em]">04</span>
        </div>
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}
        >
          What Are the Best Practices to Adopt?
        </h2>
        <p className="text-white/50 text-sm md:text-base leading-relaxed max-w-3xl">
          Four practices consistently distinguish companies that are managing the AI transition well
          from those that are not. Each is grounded in evidence from Singapore's award winners and
          COE builders, with specific recommendations for employers, workers, and policymakers.
        </p>
      </div>

      {/* Practices */}
      <div className="space-y-6">
        {PRACTICES.map((p, i) => {
          const colorMap: Record<string, { border: string; bg: string; text: string; dot: string; pillBg: string }> = {
            amber: { border: "border-amber-500/20", bg: "bg-amber-500/[0.03]", text: "text-amber-300", dot: "bg-amber-400", pillBg: "bg-amber-500/10" },
            teal: { border: "border-teal-500/20", bg: "bg-teal-500/[0.03]", text: "text-teal-300", dot: "bg-teal-400", pillBg: "bg-teal-500/10" },
            violet: { border: "border-violet-500/20", bg: "bg-violet-500/[0.03]", text: "text-violet-300", dot: "bg-violet-400", pillBg: "bg-violet-500/10" },
            emerald: { border: "border-emerald-500/20", bg: "bg-emerald-500/[0.03]", text: "text-emerald-300", dot: "bg-emerald-400", pillBg: "bg-emerald-500/10" },
          };
          const c = colorMap[p.color];
          const Icon = p.icon;

          return (
            <div key={i} className={`rounded-xl border ${c.border} ${c.bg} p-6`}>
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-8 h-8 rounded-lg ${c.pillBg} flex items-center justify-center shrink-0`}>
                  <Icon className={`w-4 h-4 ${c.text}`} />
                </div>
                <h3 className={`text-base font-semibold ${c.text}`}>{p.title}</h3>
              </div>

              <p className="text-xs text-white/50 leading-relaxed mb-5 max-w-3xl">{p.description}</p>

              {/* Evidence */}
              <div className="mb-5">
                <div className="text-[10px] font-mono text-white/30 uppercase tracking-wider mb-2">Evidence from Singapore</div>
                <div className="space-y-1.5">
                  {p.evidence.map((e, j) => (
                    <div key={j} className="flex items-start gap-2 text-xs text-white/45">
                      <CheckCircle2 className={`w-3.5 h-3.5 ${c.text} mt-0.5 shrink-0 opacity-60`} />
                      <span>{e}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Three-audience recommendations */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  { audience: "For Employers", text: p.forEmployers },
                  { audience: "For Workers", text: p.forWorkers },
                  { audience: "For Policy", text: p.forPolicy },
                ].map((rec) => (
                  <div key={rec.audience} className="p-3 rounded-lg bg-white/[0.03] border border-white/6">
                    <div className="text-[10px] font-mono text-white/30 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <ArrowRight className="w-3 h-3" />
                      {rec.audience}
                    </div>
                    <p className="text-xs text-white/50 leading-relaxed">{rec.text}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
