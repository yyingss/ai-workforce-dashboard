/**
 * AINativeCompanies — Section 2: What Do AI-Native Companies Look Like?
 * Uses award winners and COE case studies to paint a picture of AI-native orgs.
 */

import { useState } from "react";
import { Award, Users, Zap, Brain, ChevronRight, ExternalLink } from "lucide-react";

interface CaseStudy {
  company: string;
  sector: string;
  award: string;
  awardYear: string;
  aiInitiative: string;
  workforceImpact: string;
  keyMetric: string;
  metricLabel: string;
  paradox?: string;
  color: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    company: "DBS Bank",
    sector: "Finance",
    award: "IBF Inspire Award + IDC Best GenAI",
    awardYear: "2025",
    aiInitiative: "Centralised AI Platform with LLM-based automation of trade finance, cash operations, and KYC. GenAI adoption programme training all staff.",
    workforceImpact: "Cutting 4,000 contract/temp roles (9.7% of workforce) over 3 years while creating 1,000 new AI-focused positions.",
    keyMetric: "4:1",
    metricLabel: "Jobs cut to jobs created ratio",
    paradox: "Won the IBF Inspire Award for workforce training in the same year it announced 4,000 job cuts — illustrating that transformation and displacement coexist.",
    color: "text-amber-400",
  },
  {
    company: "OCBC",
    sector: "Finance",
    award: "IDC Best AI-Ready Platform",
    awardYear: "2025",
    aiInitiative: "Group Data Program — enterprise-scale AI-powered decision-making across all business units. Role-specific learning in Sustainable Finance and GenAI.",
    workforceImpact: "Invested in upskilling existing workforce rather than mass replacement. AI literacy embedded across all roles, not just tech teams.",
    keyMetric: "100%",
    metricLabel: "Staff with AI literacy training",
    color: "text-teal-400",
  },
  {
    company: "Income Insurance",
    sector: "Insurance",
    award: "IDC AI COE of the Year",
    awardYear: "2025",
    aiInitiative: "Analytics COE built on three pillars: in-house IP development, enterprise-wide AI tools, and external collaboration with academia and startups.",
    workforceImpact: "Created dedicated AI team while embedding analytics capability across underwriting, claims, and customer service functions.",
    keyMetric: "3-pillar",
    metricLabel: "COE operating model",
    color: "text-violet-400",
  },
  {
    company: "PKF-CAP",
    sector: "Accountancy",
    award: "WSG Workforce Transformation Award",
    awardYear: "2025",
    aiInitiative: "AI and automation tools for audit processes. Skills-first hiring accepting non-accounting graduates and mid-career switchers with structured mentorship.",
    workforceImpact: "Achieved up to 50% efficiency gains through AI automation while expanding hiring pool beyond traditional accounting graduates.",
    keyMetric: "50%",
    metricLabel: "Efficiency gains via AI",
    color: "text-emerald-400",
  },
  {
    company: "Razer",
    sector: "Gaming & Media",
    award: "AI COE Establishment",
    awardYear: "2025",
    aiInitiative: "150-person AI COE in Singapore covering AI-assisted game development, QA automation, and content generation across the Razer ecosystem.",
    workforceImpact: "Net job creation — 150 new hires including engineers, data scientists, and game developers. Augmenting creative roles rather than replacing them.",
    keyMetric: "150",
    metricLabel: "New AI COE hires",
    color: "text-pink-400",
  },
];

const AI_NATIVE_TRAITS = [
  {
    trait: "Centralised AI Platform",
    description: "A single, enterprise-wide AI infrastructure that all business units can access — not siloed experiments. DBS, OCBC, and Income Insurance all built centralised platforms before scaling.",
    icon: Brain,
  },
  {
    trait: "Skills-First Hiring",
    description: "Hiring for capability and learning agility rather than specific degrees. PKF-CAP accepts non-accounting graduates; DBS recruits from non-traditional tech backgrounds for AI roles.",
    icon: Users,
  },
  {
    trait: "Dual-Track Workforce Strategy",
    description: "Simultaneously upskilling existing staff and recruiting specialist AI talent. Every award winner invested in both tracks — none relied solely on external hiring.",
    icon: Zap,
  },
  {
    trait: "Ecosystem Collaboration",
    description: "Partnering with government agencies (WSG, SSG, IMDA), polytechnics (SP, NYP), and industry bodies (ISCA, ASME) to build talent pipelines beyond the firm boundary.",
    icon: Award,
  },
];

export default function AINativeCompanies() {
  const [selectedCase, setSelectedCase] = useState(0);
  const cs = CASE_STUDIES[selectedCase];

  return (
    <section id="ai-native" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-amber-500/60" />
          <span className="text-xs font-mono text-amber-400 uppercase tracking-[0.2em]">02</span>
        </div>
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}
        >
          What Do AI-Native Companies Look Like?
        </h2>
        <p className="text-white/50 text-sm md:text-base leading-relaxed max-w-3xl">
          Award winners and COE builders reveal a consistent pattern: AI-native companies don't just adopt
          technology — they restructure how work is organised, how talent is sourced, and how humans and
          AI systems collaborate. Here are the defining traits, drawn from Singapore's leading examples.
        </p>
      </div>

      {/* Defining traits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-14">
        {AI_NATIVE_TRAITS.map((t) => {
          const Icon = t.icon;
          return (
            <div key={t.trait} className="p-5 rounded-xl border border-white/8 bg-white/[0.02]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-amber-400" />
                </div>
                <h3 className="text-sm font-semibold text-white/85">{t.trait}</h3>
              </div>
              <p className="text-xs text-white/45 leading-relaxed">{t.description}</p>
            </div>
          );
        })}
      </div>

      {/* Case studies */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-6 h-px bg-white/20" />
          <h3 className="text-xs font-mono text-white/40 uppercase tracking-[0.15em]">Case Studies from Award Winners</h3>
        </div>

        {/* Company selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CASE_STUDIES.map((c, i) => (
            <button
              key={c.company}
              onClick={() => setSelectedCase(i)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                selectedCase === i
                  ? `${c.color} border-current bg-white/5`
                  : "text-white/40 border-white/8 hover:border-white/15 hover:text-white/60"
              }`}
            >
              {c.company}
            </button>
          ))}
        </div>

        {/* Selected case detail */}
        <div className={`rounded-xl border ${cs.color === "text-amber-400" ? "border-amber-500/20" : cs.color === "text-teal-400" ? "border-teal-500/20" : cs.color === "text-violet-400" ? "border-violet-500/20" : cs.color === "text-emerald-400" ? "border-emerald-500/20" : "border-pink-500/20"} bg-white/[0.02] p-6`}>
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            {/* Left: Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h4 className={`text-xl font-bold ${cs.color}`}>{cs.company}</h4>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono text-white/40 border border-white/10">
                  {cs.sector}
                </span>
              </div>
              <div className="text-xs text-white/35 mb-4">
                <Award className="w-3 h-3 inline mr-1" />
                {cs.award} ({cs.awardYear})
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-[10px] font-mono text-white/30 uppercase tracking-wider mb-1">AI Initiative</div>
                  <p className="text-xs text-white/60 leading-relaxed">{cs.aiInitiative}</p>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-white/30 uppercase tracking-wider mb-1">Workforce Impact</div>
                  <p className="text-xs text-white/60 leading-relaxed">{cs.workforceImpact}</p>
                </div>
                {cs.paradox && (
                  <div className="p-3 rounded-lg border border-amber-500/15 bg-amber-500/[0.03]">
                    <div className="text-[10px] font-mono text-amber-400/60 uppercase tracking-wider mb-1">The Paradox</div>
                    <p className="text-xs text-amber-200/60 leading-relaxed">{cs.paradox}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Key metric */}
            <div className="md:w-44 shrink-0">
              <div className="p-5 rounded-xl border border-white/8 bg-white/[0.02] text-center">
                <div className={`text-3xl font-bold font-mono ${cs.color} mb-1`}>{cs.keyMetric}</div>
                <div className="text-xs text-white/40">{cs.metricLabel}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SGTech AI-Ready Initiative */}
      <div className="mt-10 p-5 rounded-xl border border-violet-500/15 bg-violet-500/[0.03]">
        <div className="flex items-start gap-3">
          <Zap className="w-4 h-4 text-violet-400 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-semibold text-violet-300 mb-2">For SMEs: SGTech AI-Ready Enterprise Initiative (2026)</h4>
            <p className="text-xs text-white/50 leading-relaxed mb-3">
              Not every company can build a 150-person COE like Razer. SGTech launched a structured three-stage
              pathway — <span className="text-violet-300">Foundation → Engagement → Operation</span> — with hands-on
              workshops, expert clinics, and workflow-mapping guidance. Founding partners include Alibaba Cloud,
              AWS, and Singtel Stack-EZ.
            </p>
            <p className="text-xs text-white/35 leading-relaxed">
              This initiative addresses the critical finding that AI literacy is 5× lower at SMBs than at large
              enterprises. It provides the structured support that award-winning companies built internally but
              that most SMEs cannot resource on their own.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
