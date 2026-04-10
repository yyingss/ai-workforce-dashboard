/**
 * SectorDrilldown — Sector-level drill-down for the SwarmSimulation
 *
 * Five sectors (Finance, Manufacturing, Healthcare, Transport & Logistics, Infocomm & Connectivity) each with sub-agents,
 * sector-specific metrics, and simulation dynamics that respond to the same
 * policy scenario as the parent SwarmSimulation.
 *
 * Light theme: white cards, slate text, sector-specific accent colors.
 */

import { useState, useMemo } from "react";
import {
  Landmark,
  Factory,
  HeartPulse,
  TrendingUp,
  TrendingDown,
  Minus,
  ChevronDown,
  ChevronUp,
  Building2,
  Shield,
  Cpu,
  Wrench,
  Zap,
  Stethoscope,
  Pill,
  CircuitBoard,
  Banknote,
  CreditCard,
  BarChart3,
  Users,
  AlertTriangle,
  CheckCircle2,
  Truck,
  Plane,
  Ship,
  Wifi,
  Globe,
  Monitor,
  Gamepad2,
  Code,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════
   SECTOR DEFINITIONS
   ═══════════════════════════════════════════════════════ */

interface SubAgent {
  id: string;
  name: string;
  icon: React.ElementType;
  workforce: string;
  coeCount: number;
  aiExposure: number;       // 0–10
  adoptionRate: number;     // % baseline
  displacementRisk: number; // 0–1
  keyRoles: string[];
  transformationNotes: string;
}

interface SectorConfig {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  accentLight: string;
  accentLine: string;
  workforce: string;
  coeTotal: number;
  retrenchmentRate: string;
  riskLevel: string;
  description: string;
  subAgents: SubAgent[];
  sectorRules: string[];
  keyAwardWinners: string[];
}

const SECTORS: SectorConfig[] = [
  {
    id: "finance",
    name: "Finance & Banking",
    icon: Landmark,
    color: "indigo",
    accentBg: "bg-indigo-50",
    accentBorder: "border-indigo-200",
    accentText: "text-indigo-700",
    accentLight: "text-indigo-500",
    accentLine: "#6366f1",
    workforce: "220K",
    coeTotal: 10,
    retrenchmentRate: "0.22%",
    riskLevel: "High Disruption",
    description: "Highest COE density sector. DBS, OCBC, UBS, and Income Insurance lead AI adoption while simultaneously restructuring. The paradox: award-winning transformation programmes coexist with significant job cuts.",
    subAgents: [
      {
        id: "fin-banks",
        name: "Major Banks",
        icon: Banknote,
        workforce: "85K",
        coeCount: 5,
        aiExposure: 7.8,
        adoptionRate: 72,
        displacementRisk: 0.65,
        keyRoles: ["Relationship Managers", "Credit Analysts", "Compliance Officers", "Operations Staff"],
        transformationNotes: "DBS won IBF Inspire Award for workforce training while announcing 4,000 job cuts — demonstrating that transformation and reduction are not mutually exclusive.",
      },
      {
        id: "fin-insurance",
        name: "Insurance & Wealth",
        icon: Shield,
        workforce: "65K",
        coeCount: 3,
        aiExposure: 6.5,
        adoptionRate: 58,
        displacementRisk: 0.55,
        keyRoles: ["Underwriters", "Claims Processors", "Financial Advisors", "Actuaries"],
        transformationNotes: "Income Insurance won IDC AI COE of the Year 2025. AI-driven claims processing reducing manual review by 60%.",
      },
      {
        id: "fin-fintech",
        name: "Fintech & Digital",
        icon: CreditCard,
        workforce: "35K",
        coeCount: 2,
        aiExposure: 8.5,
        adoptionRate: 85,
        displacementRisk: 0.30,
        keyRoles: ["AI Engineers", "Data Scientists", "Product Managers", "DevOps"],
        transformationNotes: "Trust Bank and Grab Financial represent AI-native entrants disrupting traditional models. Net job creators despite high AI exposure.",
      },
    ],
    sectorRules: [
      "Banks automate back-office first, then move to client-facing roles",
      "MAS regulatory sandbox enables faster AI experimentation than other sectors",
      "IBF frameworks create structured upskilling pathways unique to finance",
      "High wage premium attracts top AI talent, widening gap with other sectors",
    ],
    keyAwardWinners: ["DBS — IBF Inspire Award", "Income Insurance — IDC AI COE of the Year", "OCBC — IDC AI-Ready Platform", "PKF-CAP — WSG Workforce Transformation Award"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: Factory,
    color: "emerald",
    accentBg: "bg-emerald-50",
    accentBorder: "border-emerald-200",
    accentText: "text-emerald-700",
    accentLight: "text-emerald-500",
    accentLine: "#10b981",
    workforce: "310K",
    coeTotal: 8,
    retrenchmentRate: "0.15%",
    riskLevel: "Active Transformation",
    description: "National AI Mission sector with SIT × NVIDIA partnership reaching 70 companies. Lower retrenchment than finance despite active automation — suggesting a more gradual, worker-inclusive transformation model.",
    subAgents: [
      {
        id: "mfg-precision",
        name: "Precision Engineering",
        icon: Wrench,
        workforce: "95K",
        coeCount: 3,
        aiExposure: 4.2,
        adoptionRate: 35,
        displacementRisk: 0.40,
        keyRoles: ["CNC Operators", "Quality Inspectors", "Process Engineers", "Maintenance Technicians"],
        transformationNotes: "SIT × NVIDIA AI COE has deployed 50 AI solutions across precision engineering firms. Focus on predictive maintenance and quality control.",
      },
      {
        id: "mfg-electronics",
        name: "Electronics & Semiconductors",
        icon: CircuitBoard,
        workforce: "120K",
        coeCount: 3,
        aiExposure: 5.8,
        adoptionRate: 52,
        displacementRisk: 0.45,
        keyRoles: ["Chip Designers", "Test Engineers", "Fab Operators", "Supply Chain Planners"],
        transformationNotes: "A*STAR Sectoral AI COE for Manufacturing driving AI adoption in semiconductor fabs. AI-powered yield optimisation reducing defect rates by 30%.",
      },
      {
        id: "mfg-food",
        name: "Food & Agri-tech",
        icon: Factory,
        workforce: "45K",
        coeCount: 2,
        aiExposure: 3.1,
        adoptionRate: 22,
        displacementRisk: 0.35,
        keyRoles: ["Food Scientists", "Production Operators", "Quality Assurance", "Logistics Coordinators"],
        transformationNotes: "Japfa AI COE (with SIT and NYP) pioneering AI in food production — predictive analytics for supply chain and automated quality grading.",
      },
    ],
    sectorRules: [
      "Automation targets repetitive physical tasks before cognitive ones",
      "Union presence slows displacement but also slows AI adoption",
      "Government co-investment (PSG, EDB grants) critical for SME adoption",
      "Polytechnic COIs (SP, NYP) provide sector-specific training pipelines",
    ],
    keyAwardWinners: ["SIT × NVIDIA — Sectoral AI COE", "A*STAR — Manufacturing AI COE", "Japfa — AI COE with NYP/SIT"],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    icon: HeartPulse,
    color: "rose",
    accentBg: "bg-rose-50",
    accentBorder: "border-rose-200",
    accentText: "text-rose-700",
    accentLight: "text-rose-500",
    accentLine: "#f43f5e",
    workforce: "140K",
    coeTotal: 4,
    retrenchmentRate: "0.08%",
    riskLevel: "Emerging Impact",
    description: "National AI Mission sector with lowest retrenchment rate. AI augments rather than replaces — clinical decision support, administrative automation, and diagnostic assistance. Regulatory caution and patient safety create natural adoption brakes.",
    subAgents: [
      {
        id: "hc-hospitals",
        name: "Public Hospitals & Polyclinics",
        icon: Stethoscope,
        workforce: "75K",
        coeCount: 2,
        aiExposure: 5.2,
        adoptionRate: 38,
        displacementRisk: 0.20,
        keyRoles: ["Nurses", "Admin Staff", "Radiologists", "Lab Technicians"],
        transformationNotes: "NUHS and SingHealth deploying AI for triage, radiology screening, and appointment scheduling. Administrative staff most affected by automation.",
      },
      {
        id: "hc-clinics",
        name: "Private Clinics & Allied Health",
        icon: HeartPulse,
        workforce: "40K",
        coeCount: 1,
        aiExposure: 3.8,
        adoptionRate: 22,
        displacementRisk: 0.15,
        keyRoles: ["GPs", "Physiotherapists", "Medical Assistants", "Receptionists"],
        transformationNotes: "Slower AI adoption due to cost constraints and smaller scale. Telemedicine platforms driving initial AI integration.",
      },
      {
        id: "hc-pharma",
        name: "Pharma & Biotech",
        icon: Pill,
        workforce: "25K",
        coeCount: 1,
        aiExposure: 6.8,
        adoptionRate: 55,
        displacementRisk: 0.25,
        keyRoles: ["Research Scientists", "Clinical Trial Managers", "Regulatory Affairs", "Data Analysts"],
        transformationNotes: "AI accelerating drug discovery and clinical trial design. High-skill roles augmented rather than displaced. Net job creation in AI-bio intersection.",
      },
    ],
    sectorRules: [
      "Patient safety regulations create 12–18 month AI deployment lag",
      "Clinical AI requires extensive validation before workforce impact",
      "Administrative roles displaced first; clinical roles augmented",
      "Chronic workforce shortage means AI fills gaps rather than displaces",
    ],
    keyAwardWinners: ["NUHS — SkillsFuture Employer Award", "SingHealth — AI in Healthcare Innovation"],
  },
  {
    id: "transport",
    name: "Transport & Logistics",
    icon: Truck,
    color: "amber",
    accentBg: "bg-amber-50",
    accentBorder: "border-amber-200",
    accentText: "text-amber-700",
    accentLight: "text-amber-500",
    accentLine: "#f59e0b",
    workforce: "185K",
    coeTotal: 5,
    retrenchmentRate: "0.12%",
    riskLevel: "Emerging Impact",
    description: "National AI Mission sector for Connectivity & Logistics. Grab's AI COE (50+ hires), Changi Airport's autonomous systems, PSA's port automation, and WeRide's autonomous vehicles are reshaping the sector. Lower retrenchment reflects gradual adoption and strong union presence.",
    subAgents: [
      {
        id: "tl-aviation",
        name: "Aviation & Airport Ops",
        icon: Plane,
        workforce: "55K",
        coeCount: 2,
        aiExposure: 5.4,
        adoptionRate: 42,
        displacementRisk: 0.30,
        keyRoles: ["Ground Handlers", "Air Traffic Controllers", "Baggage Ops", "Customer Service Agents"],
        transformationNotes: "Changi Airport deploying AI for passenger flow optimisation, predictive maintenance, and automated baggage handling. Ground crew roles shifting from manual to supervisory.",
      },
      {
        id: "tl-maritime",
        name: "Maritime & Port Logistics",
        icon: Ship,
        workforce: "45K",
        coeCount: 1,
        aiExposure: 4.8,
        adoptionRate: 38,
        displacementRisk: 0.35,
        keyRoles: ["Port Operators", "Crane Operators", "Logistics Planners", "Warehouse Staff"],
        transformationNotes: "PSA's Next Generation Port at Tuas integrates AI-driven automated guided vehicles and smart scheduling. Crane operators transitioning to remote monitoring roles.",
      },
      {
        id: "tl-ridehail",
        name: "Ride-Hail & Last-Mile Delivery",
        icon: Truck,
        workforce: "85K",
        coeCount: 2,
        aiExposure: 6.2,
        adoptionRate: 55,
        displacementRisk: 0.45,
        keyRoles: ["Drivers", "Delivery Riders", "Fleet Managers", "Route Optimisers"],
        transformationNotes: "Grab AI COE (50+ new hires) driving dynamic pricing, route optimisation, and fraud detection. WeRide autonomous vehicle trials signal long-term driver displacement risk.",
      },
    ],
    sectorRules: [
      "Autonomous vehicle regulations create 3–5 year buffer before mass driver displacement",
      "Strong union presence in aviation and maritime negotiates gradual transition timelines",
      "Grab and ride-hail platforms adopt AI fastest — gig workers most exposed",
      "Government co-investment through National AI Mission (Connectivity & Logistics) accelerates port and airport modernisation",
    ],
    keyAwardWinners: ["Grab — AI COE (50+ hires)", "Changi Airport — Smart Airport Programme", "PSA — Next Gen Port Tuas"],
  },
  {
    id: "infocomm",
    name: "Infocomm & Connectivity",
    icon: Wifi,
    color: "violet",
    accentBg: "bg-violet-50",
    accentBorder: "border-violet-200",
    accentText: "text-violet-700",
    accentLight: "text-violet-500",
    accentLine: "#8b5cf6",
    workforce: "230K",
    coeTotal: 15,
    retrenchmentRate: "0.27%",
    riskLevel: "High Disruption",
    description: "Highest retrenchment rate of any sector at 0.27%/qtr, yet also the highest new vacancy creation rate (74.2%). Google DeepMind, Microsoft Research Asia, and 15+ AI COEs make Singapore a global AI R&D hub. The paradox: the sector that builds AI is also most disrupted by it.",
    subAgents: [
      {
        id: "ic-bigtech",
        name: "Big Tech & AI Research",
        icon: Globe,
        workforce: "65K",
        coeCount: 8,
        aiExposure: 8.9,
        adoptionRate: 92,
        displacementRisk: 0.25,
        keyRoles: ["AI Researchers", "ML Engineers", "Cloud Architects", "Product Managers"],
        transformationNotes: "Google DeepMind and Microsoft Research Asia (first in SEA) anchor Singapore's AI R&D ecosystem. Net job creators despite internal restructuring — 74.2% of vacancies are newly created roles.",
      },
      {
        id: "ic-enterprise",
        name: "Enterprise Software & SaaS",
        icon: Monitor,
        workforce: "95K",
        coeCount: 4,
        aiExposure: 7.2,
        adoptionRate: 78,
        displacementRisk: 0.40,
        keyRoles: ["Software Engineers", "QA Engineers", "DevOps", "Technical Writers"],
        transformationNotes: "AI coding assistants (Copilot, Cursor) restructuring software development workflows. Junior developer and QA roles most at risk as AI handles routine coding and testing.",
      },
      {
        id: "ic-gaming",
        name: "Gaming, Media & Creative Tech",
        icon: Gamepad2,
        workforce: "35K",
        coeCount: 3,
        aiExposure: 7.8,
        adoptionRate: 75,
        displacementRisk: 0.35,
        keyRoles: ["Game Developers", "3D Artists", "Content Creators", "UX Designers"],
        transformationNotes: "Razer AI COE (150 new hires) and IMDA's AIDA Centre of Excellence driving AI adoption in gaming and media. Generative AI reshaping content creation pipelines.",
      },
      {
        id: "ic-cyber",
        name: "Cybersecurity & Infrastructure",
        icon: Code,
        workforce: "35K",
        coeCount: 2,
        aiExposure: 6.5,
        adoptionRate: 68,
        displacementRisk: 0.20,
        keyRoles: ["Security Analysts", "Network Engineers", "Penetration Testers", "SOC Operators"],
        transformationNotes: "AI-powered threat detection augments rather than replaces cybersecurity professionals. Chronic talent shortage means AI fills gaps. CSA's AI security guidelines create structured adoption pathways.",
      },
    ],
    sectorRules: [
      "AI coding tools compress junior developer career ladders — 3:1 talent gap persists at senior level",
      "Big Tech restructures globally but expands Singapore AI R&D headcount",
      "SGTech AI-Ready Enterprise Initiative targets SME software firms for AI adoption",
      "Highest wage premium for AI skills — 5× more prevalent at large enterprises than SMBs",
    ],
    keyAwardWinners: ["Google DeepMind — Singapore AI Lab", "Microsoft Research Asia — First SEA Lab", "Razer — AI COE (150 hires)", "IMDA — AIDA Centre of Excellence"],
  },
];

/* ═══════════════════════════════════════════════════════
   SECTOR SIMULATION ENGINE
   ═══════════════════════════════════════════════════════ */

interface SectorSnapshot {
  quarter: number;
  subAgents: Record<string, {
    aiReadiness: number;
    adoption: number;
    displacement: number;
    retraining: number;
    productivity: number;
  }>;
  sectorMetrics: {
    avgAdoption: number;
    avgDisplacement: number;
    avgReadiness: number;
    jobsCreated: number;
    jobsDisplaced: number;
    netEmploymentChange: number;
    trainingEnrollment: number;
  };
  events: Array<{
    quarter: number;
    subAgentName: string;
    description: string;
    impact: "positive" | "negative" | "neutral";
  }>;
}

interface PolicyParams {
  policyIntensity: number;
  economicCondition: "expansion" | "steady" | "recession";
  fundingLevel: number;
  safetyNetStrength: number;
}

function runSectorSimulation(sector: SectorConfig, policy: PolicyParams): SectorSnapshot[] {
  const snapshots: SectorSnapshot[] = [];
  const econMult = policy.economicCondition === "expansion" ? 1.15
    : policy.economicCondition === "recession" ? 0.70 : 1.0;
  const recPenalty = policy.economicCondition === "recession" ? 1.45 : 1.0;

  // Sector-specific modifiers
  const sectorMod = sector.id === "finance" ? { adoptSpeed: 1.4, dispRisk: 1.3, regBrake: 0.85 }
    : sector.id === "manufacturing" ? { adoptSpeed: 0.9, dispRisk: 0.8, regBrake: 0.95 }
    : sector.id === "transport" ? { adoptSpeed: 0.85, dispRisk: 0.75, regBrake: 0.80 }
    : sector.id === "infocomm" ? { adoptSpeed: 1.5, dispRisk: 1.1, regBrake: 0.95 }
    : { adoptSpeed: 0.7, dispRisk: 0.5, regBrake: 0.70 }; // healthcare

  const states: Record<string, { aiReadiness: number; adoption: number; displacement: number; retraining: number; productivity: number }> = {};

  for (const sub of sector.subAgents) {
    states[sub.id] = {
      aiReadiness: sub.aiExposure * 0.6,
      adoption: sub.adoptionRate,
      displacement: sub.displacementRisk * 5,
      retraining: 5 + policy.policyIntensity * 10,
      productivity: 100,
    };
  }

  for (let q = 1; q <= 12; q++) {
    const events: SectorSnapshot["events"] = [];

    for (const sub of sector.subAgents) {
      const s = states[sub.id];

      // Adoption growth — sector-adjusted
      const adoptGrowth = (1.5 + policy.fundingLevel * 2 + policy.policyIntensity * 1.5)
        * sectorMod.adoptSpeed * econMult * sectorMod.regBrake;
      s.adoption = Math.min(95, s.adoption + adoptGrowth);

      // AI readiness growth
      const readinessGrowth = 0.1 * (1 + policy.policyIntensity * 0.8) * sectorMod.adoptSpeed;
      s.aiReadiness = Math.min(9.5, s.aiReadiness + readinessGrowth);

      // Displacement — higher adoption creates displacement pressure, offset by safety nets
      const dispPressure = (s.adoption / 100) * sub.displacementRisk * 2.5 * sectorMod.dispRisk * recPenalty;
      const dispProtection = policy.safetyNetStrength * 1.2 + s.retraining * 0.03;
      s.displacement = Math.max(0, Math.min(30, s.displacement + dispPressure * 0.3 - dispProtection * 0.2));

      // Retraining — scales with policy and training provider capacity
      const retrainGrowth = (0.5 + policy.fundingLevel * 1.5 + policy.policyIntensity * 1.0) * econMult;
      s.retraining = Math.min(60, s.retraining + retrainGrowth);

      // Productivity — grows with adoption, dips during displacement
      s.productivity = 100 + (s.adoption - sub.adoptionRate) * 0.4 - s.displacement * 0.3;

      // Generate events at key quarters
      if (q === 3 && s.adoption > sub.adoptionRate + 15) {
        events.push({
          quarter: q,
          subAgentName: sub.name,
          description: `AI adoption accelerates to ${s.adoption.toFixed(0)}% — early movers seeing ${(s.productivity - 100).toFixed(0)}% productivity gains`,
          impact: "positive",
        });
      }
      if (q === 6 && s.displacement > sub.displacementRisk * 8) {
        events.push({
          quarter: q,
          subAgentName: sub.name,
          description: `Displacement reaches ${s.displacement.toFixed(1)}% — ${Math.round(parseInt(sub.workforce.replace("K", "")) * s.displacement / 100 * 1000).toLocaleString()} workers affected`,
          impact: "negative",
        });
      }
      if (q === 9 && s.retraining > 25) {
        events.push({
          quarter: q,
          subAgentName: sub.name,
          description: `${s.retraining.toFixed(0)}% of workforce enrolled in AI retraining — skills gap narrowing`,
          impact: "positive",
        });
      }
      if (q === 12) {
        const netChange = (s.adoption - sub.adoptionRate) * 0.1 - s.displacement * 0.5;
        events.push({
          quarter: q,
          subAgentName: sub.name,
          description: netChange > 0
            ? `Net positive: AI creates ${Math.abs(netChange).toFixed(1)}% more roles than displaced — transformation succeeding`
            : `Net negative: ${Math.abs(netChange).toFixed(1)}% net job loss — retraining not keeping pace with automation`,
          impact: netChange > 0 ? "positive" : "negative",
        });
      }
    }

    // Compute sector aggregates
    const subs = sector.subAgents;
    const totalWorkforce = subs.reduce((s, a) => s + parseInt(a.workforce.replace("K", "")) * 1000, 0);
    const avgAdoption = subs.reduce((s, a) => s + states[a.id].adoption, 0) / subs.length;
    const avgDisplacement = subs.reduce((s, a) => s + states[a.id].displacement, 0) / subs.length;
    const avgReadiness = subs.reduce((s, a) => s + states[a.id].aiReadiness, 0) / subs.length;
    const jobsDisplaced = Math.round(subs.reduce((s, a) => s + parseInt(a.workforce.replace("K", "")) * 1000 * states[a.id].displacement / 100, 0));
    const jobsCreated = Math.round(avgAdoption * 0.15 * totalWorkforce / 100);
    const trainingEnrollment = subs.reduce((s, a) => s + states[a.id].retraining, 0) / subs.length;

    snapshots.push({
      quarter: q,
      subAgents: JSON.parse(JSON.stringify(states)),
      sectorMetrics: {
        avgAdoption,
        avgDisplacement,
        avgReadiness,
        jobsCreated,
        jobsDisplaced,
        netEmploymentChange: jobsCreated - jobsDisplaced,
        trainingEnrollment,
      },
      events,
    });
  }

  return snapshots;
}

/* ═══════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════ */

interface SectorDrilldownProps {
  currentQuarter: number;
  policyIntensity: number;
  economicCondition: "expansion" | "steady" | "recession";
  fundingLevel: number;
  safetyNetStrength: number;
}

export default function SectorDrilldown({
  currentQuarter,
  policyIntensity,
  economicCondition,
  fundingLevel,
  safetyNetStrength,
}: SectorDrilldownProps) {
  const [activeSector, setActiveSector] = useState<string>("finance");
  const [expandedSub, setExpandedSub] = useState<string | null>(null);

  const policy: PolicyParams = { policyIntensity, economicCondition, fundingLevel, safetyNetStrength };

  // Run simulations for all sectors
  const sectorSims = useMemo(() => {
    const result: Record<string, SectorSnapshot[]> = {};
    for (const sector of SECTORS) {
      result[sector.id] = runSectorSimulation(sector, policy);
    }
    return result;
  }, [policyIntensity, economicCondition, fundingLevel, safetyNetStrength]);

  const sector = SECTORS.find((s) => s.id === activeSector)!;
  const sim = sectorSims[activeSector];
  const qIdx = Math.min(currentQuarter, 11);
  const snap = sim[qIdx];
  const initialSnap = sim[0];

  // Sparkline data
  const sparkData = useMemo(() => {
    const sliced = sim.slice(0, qIdx + 1);
    return {
      adoption: sliced.map((s) => s.sectorMetrics.avgAdoption),
      displacement: sliced.map((s) => s.sectorMetrics.avgDisplacement),
      readiness: sliced.map((s) => s.sectorMetrics.avgReadiness),
      netJobs: sliced.map((s) => s.sectorMetrics.netEmploymentChange),
    };
  }, [sim, qIdx]);

  const allEvents = sim.slice(0, qIdx + 1).flatMap((s) => s.events);

  return (
    <div className="mt-8">
      {/* Section header */}
      <div className="flex items-center gap-3 mb-5">
        <span className="w-6 h-px bg-slate-300" />
        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-[0.2em]">Sector Drill-Down</span>
        <span className="w-6 h-px bg-slate-300" />
      </div>

      {/* Sector tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {SECTORS.map((s) => {
          const isActive = activeSector === s.id;
          const Icon = s.icon;
          return (
            <button
              key={s.id}
              onClick={() => { setActiveSector(s.id); setExpandedSub(null); }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                isActive
                  ? `${s.accentBg} ${s.accentBorder} border ${s.accentText} shadow-sm`
                  : "bg-white border border-slate-200 text-slate-500 hover:border-slate-300"
              }`}
            >
              <Icon className="w-4 h-4" />
              <div className="text-left">
                <div className="font-semibold">{s.name}</div>
                <div className={`text-[10px] ${isActive ? s.accentLight : "text-slate-400"}`}>
                  {s.workforce} workers · {s.coeTotal}+ COEs
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Sector overview card */}
      <div className={`rounded-xl border p-5 mb-5 ${sector.accentBg} ${sector.accentBorder}`}>
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs font-mono px-2 py-0.5 rounded ${sector.accentBg} ${sector.accentText} border ${sector.accentBorder}`}>
                {sector.riskLevel}
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                Retrenchment: {sector.retrenchmentRate}/qtr
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed max-w-2xl">{sector.description}</p>
          </div>
        </div>

        {/* Award winners */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {sector.keyAwardWinners.map((aw, i) => (
            <span key={i} className="text-[10px] font-mono bg-white/70 border border-slate-200 rounded px-2 py-0.5 text-slate-500">
              {aw}
            </span>
          ))}
        </div>
      </div>

      {/* Sector metrics grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        <SectorMetricCard
          label="Avg AI Adoption"
          value={`${snap.sectorMetrics.avgAdoption.toFixed(0)}%`}
          spark={sparkData.adoption}
          delta={snap.sectorMetrics.avgAdoption - initialSnap.sectorMetrics.avgAdoption}
          deltaLabel="pp"
          goodUp={true}
          accentLine={sector.accentLine}
        />
        <SectorMetricCard
          label="Avg Displacement"
          value={`${snap.sectorMetrics.avgDisplacement.toFixed(1)}%`}
          spark={sparkData.displacement}
          delta={snap.sectorMetrics.avgDisplacement - initialSnap.sectorMetrics.avgDisplacement}
          deltaLabel="pp"
          goodUp={false}
          accentLine={sector.accentLine}
        />
        <SectorMetricCard
          label="AI Readiness"
          value={`${snap.sectorMetrics.avgReadiness.toFixed(1)}/10`}
          spark={sparkData.readiness}
          delta={snap.sectorMetrics.avgReadiness - initialSnap.sectorMetrics.avgReadiness}
          deltaLabel="pts"
          goodUp={true}
          accentLine={sector.accentLine}
        />
        <SectorMetricCard
          label="Net Job Impact"
          value={snap.sectorMetrics.netEmploymentChange > 0
            ? `+${snap.sectorMetrics.netEmploymentChange.toLocaleString()}`
            : snap.sectorMetrics.netEmploymentChange.toLocaleString()}
          spark={sparkData.netJobs}
          delta={snap.sectorMetrics.netEmploymentChange - initialSnap.sectorMetrics.netEmploymentChange}
          deltaLabel=""
          goodUp={true}
          accentLine={sector.accentLine}
        />
      </div>

      {/* Sub-agent cards + Events */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Sub-agents */}
        <div className="lg:col-span-7 space-y-2">
          <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2">Sub-Sector Agents</h4>
          {sector.subAgents.map((sub) => {
            const state = snap.subAgents[sub.id];
            const isExpanded = expandedSub === sub.id;
            const Icon = sub.icon;

            return (
              <div
                key={sub.id}
                className={`rounded-xl border transition-all duration-300 ${
                  isExpanded ? `${sector.accentBg} ${sector.accentBorder}` : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <button
                  onClick={() => setExpandedSub(isExpanded ? null : sub.id)}
                  className="w-full px-4 py-3 flex items-center gap-3 text-left"
                >
                  <div className={`w-8 h-8 rounded-lg ${sector.accentBg} ${sector.accentBorder} border flex items-center justify-center shrink-0`}>
                    <Icon className={`w-4 h-4 ${sector.accentText}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-800">{sub.name}</span>
                      <span className="text-[10px] font-mono text-slate-400">{sub.workforce}</span>
                      <span className="text-[10px] font-mono text-slate-400">· {sub.coeCount} COEs</span>
                    </div>
                    <div className="flex items-center gap-4 mt-1">
                      <SubMiniBar label="Adopt" value={state.adoption} max={100} color={sector.accentLine} />
                      <SubMiniBar label="Disp" value={state.displacement} max={30} color="#ef4444" />
                      <SubMiniBar label="AI" value={state.aiReadiness} max={10} color="#6366f1" />
                      <SubMiniBar label="Train" value={state.retraining} max={60} color="#10b981" />
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 space-y-3">
                    <p className="text-xs text-slate-500 leading-relaxed">{sub.transformationNotes}</p>

                    {/* Detailed metrics */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white rounded-lg border border-slate-100 px-2.5 py-1.5">
                        <div className="text-[9px] font-mono text-slate-400 uppercase">AI Adoption</div>
                        <div className="text-sm font-bold text-slate-800">{state.adoption.toFixed(0)}%</div>
                        <div className="text-[9px] text-slate-400">from {sub.adoptionRate}%</div>
                      </div>
                      <div className="bg-white rounded-lg border border-slate-100 px-2.5 py-1.5">
                        <div className="text-[9px] font-mono text-slate-400 uppercase">Displacement</div>
                        <div className="text-sm font-bold text-slate-800">{state.displacement.toFixed(1)}%</div>
                        <div className="text-[9px] text-slate-400">
                          ~{Math.round(parseInt(sub.workforce.replace("K", "")) * 1000 * state.displacement / 100).toLocaleString()} workers
                        </div>
                      </div>
                      <div className="bg-white rounded-lg border border-slate-100 px-2.5 py-1.5">
                        <div className="text-[9px] font-mono text-slate-400 uppercase">Productivity</div>
                        <div className={`text-sm font-bold ${state.productivity >= 100 ? "text-emerald-700" : "text-red-600"}`}>
                          {state.productivity >= 100 ? "+" : ""}{(state.productivity - 100).toFixed(0)}%
                        </div>
                        <div className="text-[9px] text-slate-400">vs baseline</div>
                      </div>
                    </div>

                    {/* Key roles affected */}
                    <div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Key Roles Affected</div>
                      <div className="flex flex-wrap gap-1.5">
                        {sub.keyRoles.map((role, i) => (
                          <span key={i} className="text-[10px] bg-slate-100 rounded px-2 py-0.5 text-slate-600">{role}</span>
                        ))}
                      </div>
                    </div>

                    {/* AI exposure indicator */}
                    <div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">AI Exposure Score</div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${(sub.aiExposure / 10) * 100}%`,
                              backgroundColor: sub.aiExposure > 7 ? "#ef4444" : sub.aiExposure > 5 ? "#f59e0b" : "#10b981",
                            }}
                          />
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-700">{sub.aiExposure}/10</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Sector behavioral rules */}
          <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2">Sector-Specific Dynamics</div>
            <div className="space-y-1.5">
              {sector.sectorRules.map((rule, i) => (
                <div key={i} className="flex items-start gap-2 text-[11px] text-slate-600">
                  <Cpu className="w-3 h-3 text-slate-300 mt-0.5 shrink-0" />
                  <span>{rule}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Sector events + summary */}
        <div className="lg:col-span-5 space-y-4">
          {/* Jobs impact visualization */}
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Employment Impact</span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-xs text-slate-600">Jobs Created</span>
                </div>
                <span className="text-sm font-bold text-emerald-700">
                  +{snap.sectorMetrics.jobsCreated.toLocaleString()}
                </span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden flex">
                <div
                  className="h-full bg-emerald-400 rounded-l-full transition-all duration-500"
                  style={{ width: `${Math.min(100, snap.sectorMetrics.jobsCreated / (snap.sectorMetrics.jobsCreated + snap.sectorMetrics.jobsDisplaced) * 100)}%` }}
                />
                <div
                  className="h-full bg-red-400 rounded-r-full transition-all duration-500"
                  style={{ width: `${Math.min(100, snap.sectorMetrics.jobsDisplaced / (snap.sectorMetrics.jobsCreated + snap.sectorMetrics.jobsDisplaced) * 100)}%` }}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                  <span className="text-xs text-slate-600">Jobs Displaced</span>
                </div>
                <span className="text-sm font-bold text-red-600">
                  -{snap.sectorMetrics.jobsDisplaced.toLocaleString()}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">Net Change</span>
                <span className={`text-sm font-bold ${snap.sectorMetrics.netEmploymentChange >= 0 ? "text-emerald-700" : "text-red-600"}`}>
                  {snap.sectorMetrics.netEmploymentChange >= 0 ? "+" : ""}{snap.sectorMetrics.netEmploymentChange.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Training enrollment */}
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Training Enrollment</span>
            </div>
            <div className="flex items-end justify-between mb-2">
              <div className="text-2xl font-bold text-slate-800">{snap.sectorMetrics.trainingEnrollment.toFixed(0)}%</div>
              <div className="text-[10px] text-slate-400">of sector workforce</div>
            </div>
            <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500 bg-teal-400"
                style={{ width: `${Math.min(100, snap.sectorMetrics.trainingEnrollment)}%` }}
              />
            </div>
          </div>

          {/* Sector events */}
          <div className="bg-white rounded-xl border border-slate-200">
            <div className="px-4 py-3 flex items-center gap-2 border-b border-slate-100">
              <Zap className="w-3.5 h-3.5 text-indigo-500" />
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                Sector Events ({allEvents.length})
              </span>
            </div>
            <div className="px-4 py-3 max-h-56 overflow-y-auto space-y-1.5">
              {allEvents.length === 0 ? (
                <div className="text-xs text-slate-400 text-center py-3">
                  Events will appear as the simulation progresses...
                </div>
              ) : (
                [...allEvents].reverse().map((event, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-2 p-2 rounded-lg text-xs ${
                      event.impact === "positive" ? "bg-emerald-50 border border-emerald-100"
                        : event.impact === "negative" ? "bg-red-50 border border-red-100"
                        : "bg-slate-50 border border-slate-100"
                    }`}
                  >
                    <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                      event.impact === "positive" ? "bg-emerald-500"
                        : event.impact === "negative" ? "bg-red-500"
                        : "bg-slate-400"
                    }`} />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] text-slate-400">Q{event.quarter}</span>
                        <span className={`font-semibold ${
                          event.impact === "positive" ? "text-emerald-700"
                            : event.impact === "negative" ? "text-red-700"
                            : "text-slate-600"
                        }`}>{event.subAgentName}</span>
                      </div>
                      <div className="text-slate-600 mt-0.5 leading-relaxed">{event.description}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Sector verdict at Q12 */}
          {qIdx === 11 && (
            <div className={`rounded-xl border p-4 ${sector.accentBg} ${sector.accentBorder}`}>
              <div className="flex items-center gap-2 mb-2">
                <sector.icon className={`w-4 h-4 ${sector.accentText}`} />
                <span className={`text-xs font-bold ${sector.accentText}`}>
                  {sector.name} — 3-Year Outlook
                </span>
              </div>
              <SectorVerdict sector={sector} final={snap} initial={initialSnap} policy={policy} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SUB-COMPONENTS
   ═══════════════════════════════════════════════════════ */

function SubMiniBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="flex items-center gap-1">
      <span className="text-[9px] font-mono text-slate-400 w-7">{label}</span>
      <div className="w-14 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-[9px] font-mono text-slate-500">{value.toFixed(1)}</span>
    </div>
  );
}

function SectorMetricCard({ label, value, spark, delta, deltaLabel, goodUp, accentLine }: {
  label: string;
  value: string;
  spark: number[];
  delta: number;
  deltaLabel: string;
  goodUp: boolean;
  accentLine: string;
}) {
  const isGood = goodUp ? delta >= 0 : delta <= 0;
  const TrendIcon = delta > 0.1 ? TrendingUp : delta < -0.1 ? TrendingDown : Minus;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-3">
      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">{label}</div>
      <div className="flex items-end justify-between">
        <div className="text-lg font-bold text-slate-800">{value}</div>
        <div className="flex items-center gap-1">
          <span className={`text-[10px] font-mono ${isGood ? "text-emerald-600" : "text-red-500"}`}>
            {delta > 0 ? "+" : ""}{delta.toFixed(1)}{deltaLabel}
          </span>
          <TrendIcon className={`w-3 h-3 ${Math.abs(delta) < 0.1 ? "text-slate-300" : isGood ? "text-emerald-600" : "text-red-500"}`} />
        </div>
      </div>
      {spark.length > 1 && (
        <svg className="w-full h-5 mt-1.5" viewBox={`0 0 ${spark.length * 10} 20`} preserveAspectRatio="none">
          <polyline
            fill="none"
            stroke={accentLine}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={spark.map((v, i) => {
              const min = Math.min(...spark);
              const max = Math.max(...spark);
              const range = max - min || 1;
              const y = 18 - ((v - min) / range) * 16;
              return `${i * 10 + 5},${y}`;
            }).join(" ")}
          />
        </svg>
      )}
    </div>
  );
}

function SectorVerdict({ sector, final, initial, policy }: {
  sector: SectorConfig;
  final: SectorSnapshot;
  initial: SectorSnapshot;
  policy: PolicyParams;
}) {
  const deltaAdoption = final.sectorMetrics.avgAdoption - initial.sectorMetrics.avgAdoption;
  const deltaDisplacement = final.sectorMetrics.avgDisplacement - initial.sectorMetrics.avgDisplacement;
  const netJobs = final.sectorMetrics.netEmploymentChange;

  let verdict = "";
  if (sector.id === "finance") {
    verdict = policy.policyIntensity >= 0.8
      ? netJobs >= 0
        ? `Finance emerges as a net job creator (+${netJobs.toLocaleString()}) despite ${deltaAdoption.toFixed(0)}pp adoption surge. IBF-structured upskilling and MAS regulatory sandbox enable managed transformation. Banks retrain relationship managers while automating back-office — the DBS model scales sector-wide.`
        : `Finance experiences net displacement (${netJobs.toLocaleString()}) as automation outpaces retraining. Despite full policy support, the 3:1 talent gap in AI engineering persists. Insurance and wealth management sub-sectors absorb the largest impact.`
      : `Without comprehensive intervention, finance faces accelerating displacement as MNC banks set automation benchmarks that smaller institutions must follow. The sector's high wage premium attracts AI talent but leaves mid-career professionals vulnerable to role compression.`;
  } else if (sector.id === "manufacturing") {
    verdict = policy.policyIntensity >= 0.8
      ? `Manufacturing's gradual transformation model proves resilient — ${deltaAdoption.toFixed(0)}pp adoption growth with only ${deltaDisplacement.toFixed(1)}pp displacement increase. SIT × NVIDIA COE and polytechnic COIs create effective training pipelines. Union-negotiated transition periods buffer workers.`
      : `Manufacturing's slower adoption pace provides a window for intervention, but without policy support, SME manufacturers fall further behind MNC benchmarks. Precision engineering workers face growing obsolescence as AI-powered quality control and predictive maintenance become industry standard.`;
  } else if (sector.id === "transport") {
    verdict = policy.policyIntensity >= 0.8
      ? `Transport & Logistics benefits from regulatory buffers on autonomous vehicles and strong union negotiation — ${deltaAdoption.toFixed(0)}pp adoption growth with managed ${deltaDisplacement.toFixed(1)}pp displacement. The National AI Mission for Connectivity & Logistics channels investment into port automation and smart airport systems, creating supervisory roles that absorb displaced manual workers. Gig economy workers (ride-hail, delivery) remain the most vulnerable segment.`
      : `Without policy intervention, Transport & Logistics faces a bifurcated workforce: port and airport workers protected by union agreements and gradual automation timelines, while gig economy drivers and delivery riders face unmanaged displacement as autonomous vehicle trials scale. The 3–5 year regulatory buffer on AVs provides a window for retraining that current policy does not exploit.`;
  } else if (sector.id === "infocomm") {
    verdict = policy.policyIntensity >= 0.8
      ? `Infocomm & Connectivity shows the highest churn — ${deltaAdoption.toFixed(0)}pp adoption surge with ${deltaDisplacement.toFixed(1)}pp displacement, yet net employment remains ${netJobs >= 0 ? "positive" : "negative"} (${netJobs >= 0 ? "+" : ""}${netJobs.toLocaleString()}). The sector that builds AI is also most disrupted by it. Full policy support helps mid-career software engineers retool via SGTech's AI-Ready programme, while Big Tech continues expanding Singapore R&D headcount. Junior developer roles compress but senior AI roles multiply.`
      : `The I&C sector's 0.27%/qtr retrenchment rate — highest of any sector — accelerates without policy support. AI coding assistants compress junior developer career ladders while Big Tech restructures globally. Singapore's 3:1 AI talent gap widens as displaced mid-career professionals lack retraining pathways. The sector risks becoming a net importer of AI talent rather than a developer of local capability.`;
  } else {
    verdict = policy.policyIntensity >= 0.8
      ? `Healthcare's regulatory caution creates a natural buffer — lowest displacement at ${deltaDisplacement.toFixed(1)}pp despite ${deltaAdoption.toFixed(0)}pp adoption growth. AI augments clinical decision-making rather than replacing practitioners. Administrative roles bear the primary impact, but chronic workforce shortages mean displaced workers are reabsorbed.`
      : `Healthcare's chronic labour shortage means AI fills gaps rather than displaces workers, even without policy intervention. However, without structured retraining, administrative staff face displacement while clinical AI adoption remains sub-optimal. The sector risks a two-speed workforce: AI-augmented clinicians vs. displaced support staff.`;
  }

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white/70 rounded-lg border border-slate-100 p-2 text-center">
          <div className="text-[9px] font-mono text-slate-400">Adoption</div>
          <div className="text-xs font-bold text-emerald-700">+{deltaAdoption.toFixed(0)}pp</div>
        </div>
        <div className="bg-white/70 rounded-lg border border-slate-100 p-2 text-center">
          <div className="text-[9px] font-mono text-slate-400">Displacement</div>
          <div className={`text-xs font-bold ${deltaDisplacement > 5 ? "text-red-600" : "text-amber-600"}`}>
            +{deltaDisplacement.toFixed(1)}pp
          </div>
        </div>
        <div className="bg-white/70 rounded-lg border border-slate-100 p-2 text-center">
          <div className="text-[9px] font-mono text-slate-400">Net Jobs</div>
          <div className={`text-xs font-bold ${netJobs >= 0 ? "text-emerald-700" : "text-red-600"}`}>
            {netJobs >= 0 ? "+" : ""}{netJobs.toLocaleString()}
          </div>
        </div>
      </div>
      <p className="text-xs text-slate-700 leading-relaxed">{verdict}</p>
    </div>
  );
}
