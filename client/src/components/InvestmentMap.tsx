/**
 * InvestmentMap — Section 1: Where Should Singapore Invest for AI?
 * Maps COE density by sector, National AI Missions, and sector risk profiles.
 */

import { useState } from "react";
import { Building2, TrendingUp, AlertTriangle, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

interface SectorProfile {
  sector: string;
  coeCount: string;
  keyCOEs: string[];
  aiMission: string | null;
  retrenchmentRate: string;
  newVacancyShare: string;
  riskLevel: "high" | "medium" | "emerging";
  investmentCase: string;
  color: string;
  borderColor: string;
}

const SECTORS: SectorProfile[] = [
  {
    sector: "Finance & Banking",
    coeCount: "10+",
    keyCOEs: ["UBS AI Factory (150+ staff)", "DBS AI Platform", "OCBC Group Data Program", "Income Insurance Analytics COE", "Trust Bank"],
    aiMission: "National AI Mission — Finance",
    retrenchmentRate: "0.22% (2nd highest)",
    newVacancyShare: "62.1%",
    riskLevel: "high",
    investmentCase: "Highest COE density and highest retrenchment — the epicentre of AI displacement and creation. DBS alone is cutting 4,000 contract roles while creating 1,000 AI positions. Investment should focus on transitioning displaced back-office workers into AI-adjacent roles.",
    color: "text-amber-400",
    borderColor: "border-amber-500/25",
  },
  {
    sector: "Information & Communications",
    coeCount: "15+",
    keyCOEs: ["Google DeepMind Singapore", "Microsoft Research Asia (1st in SEA)", "Grab AI COE (50+ hires)", "Multiple AI startups"],
    aiMission: null,
    retrenchmentRate: "0.27% (highest)",
    newVacancyShare: "74.2% (highest)",
    riskLevel: "high",
    investmentCase: "Paradoxically both the most disrupted and most generative sector. 74.2% of vacancies are newly created roles — the highest of any sector. The 3:1 talent gap is most acute here. Investment should prioritise pipeline acceleration through polytechnic and university AI programmes.",
    color: "text-teal-400",
    borderColor: "border-teal-500/25",
  },
  {
    sector: "Manufacturing",
    coeCount: "8+",
    keyCOEs: ["SIT × NVIDIA AI Centre (70 companies)", "A*STAR Sectoral AI COE", "Microsoft Research Asia manufacturing models"],
    aiMission: "National AI Mission — Advanced Manufacturing",
    retrenchmentRate: "0.15% (moderate)",
    newVacancyShare: "48.3%",
    riskLevel: "medium",
    investmentCase: "Earlier-stage transformation with strong government backing. The SIT × NVIDIA centre has already produced 50 AI solutions for 70 companies. SP Centre of Innovation and ASME-ITE provide SME pathways. Investment should scale applied AI training for production-floor workers.",
    color: "text-violet-400",
    borderColor: "border-violet-500/25",
  },
  {
    sector: "Transport & Logistics",
    coeCount: "5+",
    keyCOEs: ["Grab AI COE", "Changi Airport 5G/AI", "PSA port automation", "WeRide autonomous vehicles"],
    aiMission: "National AI Mission — Connectivity & Logistics",
    retrenchmentRate: "0.12% (low)",
    newVacancyShare: "44.7%",
    riskLevel: "emerging",
    investmentCase: "Autonomous operations are advancing (Grab × WeRide launched Singapore's first public autonomous ride service in Punggol). The workforce impact is still emerging but will accelerate. Investment should prepare logistics workers for human-AI teaming in warehouse and last-mile operations.",
    color: "text-emerald-400",
    borderColor: "border-emerald-500/25",
  },
  {
    sector: "Healthcare",
    coeCount: "4+",
    keyCOEs: ["Hospital AI pilots (diagnostic imaging)", "Clinical AI decision support", "Administrative AI automation"],
    aiMission: "National AI Mission — Healthcare",
    retrenchmentRate: "0.08% (low)",
    newVacancyShare: "39.2%",
    riskLevel: "emerging",
    investmentCase: "AI adoption is moving beyond pilot stage to wider clinical implementation. Hospitals face data and legacy system challenges. Investment should focus on AI literacy for clinical staff and interoperability standards to unlock AI value at scale.",
    color: "text-rose-400",
    borderColor: "border-rose-500/25",
  },
  {
    sector: "Gaming & Media",
    coeCount: "3+",
    keyCOEs: ["Razer AI COE (150 new hires)", "Media production AI tools", "Content generation platforms"],
    aiMission: null,
    retrenchmentRate: "N/A (within I&C)",
    newVacancyShare: "N/A (within I&C)",
    riskLevel: "medium",
    investmentCase: "Razer's 150-person AI COE signals that gaming and media are rapidly adopting AI for QA automation, game development, and content generation. Creative workers face augmentation rather than displacement. Investment should support creative-AI hybrid skills.",
    color: "text-pink-400",
    borderColor: "border-pink-500/25",
  },
];

const RISK_CONFIG = {
  high: { label: "High Disruption", bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/30" },
  medium: { label: "Active Transformation", bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/30" },
  emerging: { label: "Emerging Impact", bg: "bg-emerald-500/10", text: "text-emerald-400", border: "border-emerald-500/30" },
};

export default function InvestmentMap() {
  const [expandedSector, setExpandedSector] = useState<string | null>("Finance & Banking");

  return (
    <section id="invest" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-teal-500/60" />
          <span className="text-xs font-mono text-teal-400 uppercase tracking-[0.2em]">01</span>
        </div>
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}
        >
          Where Should Singapore Invest for AI?
        </h2>
        <p className="text-white/50 text-sm md:text-base leading-relaxed max-w-3xl">
          Budget 2026 confirmed four National AI Missions and 60+ AI Centres of Excellence. But COE density
          and retrenchment data reveal that investment is concentrated in sectors experiencing the most
          simultaneous disruption and creation — requiring targeted, sector-specific workforce strategies.
        </p>
      </div>

      {/* National AI Missions callout */}
      <div className="mb-10 p-5 rounded-xl border border-teal-500/20 bg-teal-500/[0.03]">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-teal-500/15 flex items-center justify-center shrink-0 mt-0.5">
            <Target className="w-4 h-4 text-teal-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-teal-300 mb-1">Budget 2026: Four National AI Missions</h3>
            <p className="text-xs text-white/40">Coordinated by a new National AI Council chaired by the Prime Minister</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { mission: "Advanced Manufacturing", icon: "🏭", focus: "Production AI, quality control, supply chain" },
            { mission: "Connectivity & Logistics", icon: "🚢", focus: "Autonomous ops, port automation, last-mile" },
            { mission: "Finance", icon: "🏦", focus: "Trade finance, fraud detection, KYC automation" },
            { mission: "Healthcare", icon: "🏥", focus: "Clinical AI, diagnostic imaging, admin automation" },
          ].map((m) => (
            <div key={m.mission} className="p-3 rounded-lg border border-teal-500/10 bg-teal-500/[0.02]">
              <div className="text-lg mb-1">{m.icon}</div>
              <div className="text-xs font-semibold text-teal-300 mb-1">{m.mission}</div>
              <div className="text-[11px] text-white/35 leading-relaxed">{m.focus}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sector profiles */}
      <div className="space-y-3">
        {SECTORS.map((s) => {
          const isExpanded = expandedSector === s.sector;
          const risk = RISK_CONFIG[s.riskLevel];

          return (
            <div
              key={s.sector}
              className={`rounded-xl border ${isExpanded ? s.borderColor : "border-white/8"} bg-white/[0.02] transition-all`}
            >
              {/* Header row */}
              <button
                onClick={() => setExpandedSector(isExpanded ? null : s.sector)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Building2 className={`w-4 h-4 ${s.color}`} />
                    <span className="text-sm font-semibold text-white/90">{s.sector}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${risk.bg} ${risk.text} ${risk.border} border`}>
                    {risk.label}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden sm:flex items-center gap-4 text-xs text-white/40">
                    <span><span className={`${s.color} font-mono font-bold`}>{s.coeCount}</span> COEs</span>
                    <span>Retrenchment: <span className="text-white/60 font-mono">{s.retrenchmentRate}</span></span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-white/30" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-white/30" />
                  )}
                </div>
              </button>

              {/* Expanded detail */}
              {isExpanded && (
                <div className="px-5 pb-5 border-t border-white/6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-5">
                    {/* COEs */}
                    <div>
                      <h4 className="text-xs font-mono text-white/40 uppercase tracking-wider mb-3">Key AI COEs</h4>
                      <div className="space-y-1.5">
                        {s.keyCOEs.map((coe) => (
                          <div key={coe} className="text-xs text-white/60 flex items-start gap-2">
                            <span className={`w-1 h-1 rounded-full ${s.color.replace("text-", "bg-")} mt-1.5 shrink-0`} />
                            {coe}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Metrics */}
                    <div>
                      <h4 className="text-xs font-mono text-white/40 uppercase tracking-wider mb-3">Labour Market Signals</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="text-[10px] text-white/30 mb-0.5">Retrenchment Rate (2025)</div>
                          <div className="text-sm font-mono text-white/70">{s.retrenchmentRate}</div>
                        </div>
                        <div>
                          <div className="text-[10px] text-white/30 mb-0.5">Newly Created Vacancies</div>
                          <div className="text-sm font-mono text-white/70">{s.newVacancyShare}</div>
                        </div>
                        {s.aiMission && (
                          <div>
                            <div className="text-[10px] text-white/30 mb-0.5">National AI Mission</div>
                            <div className="text-xs text-teal-400 font-medium">{s.aiMission}</div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Investment case */}
                    <div>
                      <h4 className="text-xs font-mono text-white/40 uppercase tracking-wider mb-3">Investment Case</h4>
                      <p className="text-xs text-white/50 leading-relaxed">{s.investmentCase}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Key insight callout */}
      <div className="mt-10 p-5 rounded-xl border border-amber-500/15 bg-amber-500/[0.03]">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-semibold text-amber-300 mb-2">Key Insight: Disruption and Creation Are Co-Located</h4>
            <p className="text-xs text-white/50 leading-relaxed">
              The sectors with the highest AI COE density (finance, I&C) are also the sectors with the highest
              retrenchment rates. This is not coincidental — it reflects the dual nature of AI adoption, where
              investment in automation simultaneously eliminates routine roles and creates new AI-adjacent positions.
              Policy must target these co-location zones with both displacement support and accelerated upskilling.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Target(props: React.SVGProps<SVGSVGElement> & { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
  );
}
