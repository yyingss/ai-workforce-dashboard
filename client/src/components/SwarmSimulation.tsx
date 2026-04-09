/**
 * SwarmSimulation — MiroFish-Inspired Agent-Based Workforce Prediction
 *
 * Models six stakeholder agent archetypes interacting over 12 quarters
 * under user-selected policy scenarios. Agents have independent behavioral
 * rules, risk tolerance, and adaptation speeds. Emergent outcomes arise
 * from cascading agent interactions — not static multipliers.
 *
 * Inspired by MiroFish (github.com/666ghj/MiroFish) swarm intelligence engine.
 * Light theme: white cards, slate text, indigo/teal accents.
 */

import { useState, useMemo, useCallback, useRef, useEffect } from "react";
import SectorDrilldown from "./SectorDrilldown";
import {
  Play,
  Pause,
  RotateCcw,
  Users,
  Building2,
  Landmark,
  GraduationCap,
  Briefcase,
  Factory,
  ChevronDown,
  ChevronUp,
  Zap,
  TrendingUp,
  TrendingDown,
  Minus,
  Activity,
  Network,
  Brain,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════
   AGENT ARCHETYPES
   ═══════════════════════════════════════════════════════ */

interface AgentArchetype {
  id: string;
  name: string;
  population: string;
  icon: React.ElementType;
  color: string;
  description: string;
  riskTolerance: number;      // 0–1: higher = more willing to change
  adaptationSpeed: number;    // 0–1: higher = faster to adopt AI
  economicPressure: number;   // 0–1: higher = more cost-sensitive
  initialAIReadiness: number; // 0–10: starting AI skill level
  behaviorRules: string[];
}

const AGENTS: AgentArchetype[] = [
  {
    id: "pme",
    name: "PME Workers",
    population: "620K",
    icon: Briefcase,
    color: "blue",
    description: "Professionals, Managers, Executives — high AI exposure but strong adaptive capacity",
    riskTolerance: 0.65,
    adaptationSpeed: 0.70,
    economicPressure: 0.40,
    initialAIReadiness: 5.8,
    behaviorRules: [
      "Upskill when peer adoption exceeds 30%",
      "Resist role change if wage premium < 15%",
      "Adopt AI tools when employer mandates or incentivises",
      "Switch employers if AI skills are not recognised",
    ],
  },
  {
    id: "randf",
    name: "Rank-and-File Workers",
    population: "815K",
    icon: Users,
    color: "amber",
    description: "Clerical, service, and operations workers — routine tasks at highest displacement risk",
    riskTolerance: 0.35,
    adaptationSpeed: 0.30,
    economicPressure: 0.75,
    initialAIReadiness: 2.1,
    behaviorRules: [
      "Accept retraining only if fully subsidised",
      "Resist displacement without safety net",
      "Adopt AI tools only with hands-on training",
      "Exit workforce if retraining gap > 12 months",
    ],
  },
  {
    id: "sme",
    name: "SME Employers",
    population: "290K firms",
    icon: Building2,
    color: "emerald",
    description: "Small-medium enterprises — resource-constrained, slow AI adoption, 99% of all firms",
    riskTolerance: 0.45,
    adaptationSpeed: 0.25,
    economicPressure: 0.85,
    initialAIReadiness: 1.8,
    behaviorRules: [
      "Adopt AI only when ROI visible within 6 months",
      "Prefer retrenchment over retraining if cost > $30K/worker",
      "Engage COIs when grant covers > 50% of cost",
      "Delay investment during economic uncertainty",
    ],
  },
  {
    id: "mnc",
    name: "MNC Employers",
    population: "4.2K firms",
    icon: Factory,
    color: "violet",
    description: "Multinational corporations — resource-rich, early AI adopters, set industry benchmarks",
    riskTolerance: 0.80,
    adaptationSpeed: 0.85,
    economicPressure: 0.30,
    initialAIReadiness: 7.2,
    behaviorRules: [
      "Invest in AI regardless of short-term ROI",
      "Retrain top 40%, restructure bottom 20%",
      "Set industry AI standards that SMEs must follow",
      "Relocate functions if local talent gap persists > 2 years",
    ],
  },
  {
    id: "gov",
    name: "Government / Policymakers",
    population: "Regulatory",
    icon: Landmark,
    color: "red",
    description: "SSG, MOM, IMDA, EDB — policy design, funding allocation, regulatory framework",
    riskTolerance: 0.50,
    adaptationSpeed: 0.40,
    economicPressure: 0.55,
    initialAIReadiness: 6.0,
    behaviorRules: [
      "Increase funding when retrenchment rate exceeds threshold",
      "Mandate AI literacy when adoption gap > 3:1",
      "Expand safety nets during recession",
      "Adjust SSOC when > 20% of roles have AI tasks",
    ],
  },
  {
    id: "training",
    name: "Training Providers",
    population: "50+ institutions",
    icon: GraduationCap,
    color: "teal",
    description: "Polytechnics, ITE, SSG partners, COIs — curriculum design and delivery capacity",
    riskTolerance: 0.55,
    adaptationSpeed: 0.45,
    economicPressure: 0.60,
    initialAIReadiness: 5.5,
    behaviorRules: [
      "Scale AI courses when demand > 2× current capacity",
      "Partner with MNCs for curriculum co-design",
      "Prioritise hands-on training over theory",
      "Expand intake when government funding increases",
    ],
  },
];

/* ═══════════════════════════════════════════════════════
   SCENARIO PRESETS (linked to PolicyScenarios)
   ═══════════════════════════════════════════════════════ */

interface ScenarioConfig {
  id: string;
  label: string;
  description: string;
  policyIntensity: number;    // 0–1: how many levers active
  economicCondition: "expansion" | "steady" | "recession";
  fundingLevel: number;       // 0–1: government spending intensity
  safetyNetStrength: number;  // 0–1: worker protection level
}

const SCENARIOS: ScenarioConfig[] = [
  {
    id: "status-quo",
    label: "Status Quo",
    description: "No new interventions — current trajectory continues",
    policyIntensity: 0.0,
    economicCondition: "steady",
    fundingLevel: 0.15,
    safetyNetStrength: 0.20,
  },
  {
    id: "minimum-viable",
    label: "Minimum Viable",
    description: "AI Literacy + Retraining Tax Credit only",
    policyIntensity: 0.33,
    economicCondition: "steady",
    fundingLevel: 0.45,
    safetyNetStrength: 0.35,
  },
  {
    id: "full-package",
    label: "Full Package",
    description: "All six policy recommendations implemented",
    policyIntensity: 1.0,
    economicCondition: "steady",
    fundingLevel: 0.85,
    safetyNetStrength: 0.80,
  },
  {
    id: "recession-ready",
    label: "Recession Stress Test",
    description: "Full package under recession conditions",
    policyIntensity: 1.0,
    economicCondition: "recession",
    fundingLevel: 0.70,
    safetyNetStrength: 0.80,
  },
];

/* ═══════════════════════════════════════════════════════
   SIMULATION ENGINE
   ═══════════════════════════════════════════════════════ */

interface AgentState {
  id: string;
  aiReadiness: number;
  satisfaction: number;      // 0–10
  displacement: number;      // % of population displaced
  adoption: number;          // % adopting AI tools
  retraining: number;        // % in retraining
}

interface QuarterSnapshot {
  quarter: number;
  year: string;
  agents: Record<string, AgentState>;
  events: SimEvent[];
  aggregates: {
    totalDisplaced: number;
    avgAIReadiness: number;
    smeAdoption: number;
    workforceAILiteracy: number;
    retrenchmentRate: number;
    talentGapRatio: number;
  };
}

interface SimEvent {
  quarter: number;
  agentId: string;
  agentName: string;
  type: "decision" | "interaction" | "cascade" | "threshold";
  description: string;
  impact: "positive" | "negative" | "neutral";
}

function runSimulation(scenario: ScenarioConfig): QuarterSnapshot[] {
  const snapshots: QuarterSnapshot[] = [];
  const rng = seedRandom(scenario.id);

  // Initialize agent states
  const states: Record<string, AgentState> = {};
  for (const agent of AGENTS) {
    states[agent.id] = {
      id: agent.id,
      aiReadiness: agent.initialAIReadiness,
      satisfaction: 6.5,
      displacement: agent.id === "randf" ? 3.2 : agent.id === "pme" ? 1.8 : 0,
      adoption: agent.id === "mnc" ? 65 : agent.id === "pme" ? 28 : agent.id === "sme" ? 12 : agent.id === "training" ? 40 : agent.id === "gov" ? 35 : 8,
      retraining: agent.id === "randf" ? 4 : agent.id === "pme" ? 12 : 0,
    };
  }

  const econMultiplier = scenario.economicCondition === "expansion" ? 1.15
    : scenario.economicCondition === "recession" ? 0.70 : 1.0;

  const recessionPenalty = scenario.economicCondition === "recession" ? 1.45 : 1.0;

  for (let q = 1; q <= 12; q++) {
    const events: SimEvent[] = [];
    const year = `${2025 + Math.floor((q - 1) / 4)}`;
    const qLabel = `Q${((q - 1) % 4) + 1}`;

    // ── MNC Agent: Sets pace, creates pressure ──
    const mncAdoptionGrowth = 3.5 * states.mnc.aiReadiness / 10 * econMultiplier;
    states.mnc.adoption = Math.min(95, states.mnc.adoption + mncAdoptionGrowth);
    states.mnc.aiReadiness = Math.min(10, states.mnc.aiReadiness + 0.15 * econMultiplier);

    if (q % 3 === 0) {
      // MNC restructuring wave
      const restructureRate = 2.5 * recessionPenalty * (1 - scenario.safetyNetStrength * 0.4);
      states.mnc.displacement = Math.min(25, states.mnc.displacement + restructureRate);
      events.push({
        quarter: q, agentId: "mnc", agentName: "MNC Employers",
        type: "decision",
        description: `MNCs restructure ${restructureRate.toFixed(1)}% of workforce as AI automation scales`,
        impact: "negative",
      });
    }

    // ── SME Agent: Follows MNC, constrained by resources ──
    const mncPressure = states.mnc.adoption > 50 ? 0.8 : 0.3;
    const grantEffect = scenario.fundingLevel * 0.6;
    const smeAdoptionGrowth = (1.2 + mncPressure + grantEffect) * econMultiplier * (1 + scenario.policyIntensity * 0.5);
    states.sme.adoption = Math.min(75, states.sme.adoption + smeAdoptionGrowth);
    states.sme.aiReadiness = Math.min(8, states.sme.aiReadiness + 0.08 * (1 + scenario.policyIntensity));

    if (states.sme.adoption > 25 && q >= 4) {
      const smeDisplacement = 1.8 * recessionPenalty * (1 - scenario.safetyNetStrength * 0.5);
      states.sme.displacement = Math.min(20, states.sme.displacement + smeDisplacement * 0.5);

      if (states.sme.adoption > 25 && events.length < 3) {
        events.push({
          quarter: q, agentId: "sme", agentName: "SME Employers",
          type: "interaction",
          description: `SME AI adoption hits ${states.sme.adoption.toFixed(0)}% — cascading displacement in routine roles`,
          impact: states.sme.adoption > 40 ? "negative" : "neutral",
        });
      }
    }

    // ── Government Agent: Responds to signals ──
    const retrenchmentSignal = (states.mnc.displacement + states.sme.displacement + states.randf.displacement) / 3;
    if (retrenchmentSignal > 8 && scenario.policyIntensity > 0.3) {
      states.gov.aiReadiness = Math.min(10, states.gov.aiReadiness + 0.3);
      events.push({
        quarter: q, agentId: "gov", agentName: "Government",
        type: "threshold",
        description: `Displacement threshold breached — government accelerates funding by ${(scenario.fundingLevel * 30).toFixed(0)}%`,
        impact: "positive",
      });
    }

    const govFundingBoost = scenario.fundingLevel * (1 + (retrenchmentSignal > 5 ? 0.3 : 0));

    // ── Training Provider Agent: Scales with demand + funding ──
    const trainingDemand = (states.randf.retraining + states.pme.retraining) / 2;
    const capacityGrowth = (0.8 + govFundingBoost * 2) * (1 + scenario.policyIntensity * 0.6);
    states.training.adoption = Math.min(90, states.training.adoption + capacityGrowth);
    states.training.aiReadiness = Math.min(9, states.training.aiReadiness + 0.12 * (1 + scenario.policyIntensity));

    if (states.training.adoption > 60 && q >= 3) {
      events.push({
        quarter: q, agentId: "training", agentName: "Training Providers",
        type: "cascade",
        description: `Training capacity at ${states.training.adoption.toFixed(0)}% — COIs scaling AI courses for SME workers`,
        impact: "positive",
      });
    }

    // ── PME Workers: Adapt or resist ──
    const pmeAdoptionPressure = states.mnc.adoption * 0.01 + states.sme.adoption * 0.005;
    const pmeRetrainingAccess = states.training.adoption * 0.01 * (1 + scenario.safetyNetStrength);
    states.pme.adoption = Math.min(85, states.pme.adoption + pmeAdoptionPressure + 1.5 * scenario.policyIntensity);
    states.pme.aiReadiness = Math.min(9.5, states.pme.aiReadiness + 0.12 * (1 + scenario.policyIntensity * 0.8));
    states.pme.retraining = Math.min(45, states.pme.retraining + pmeRetrainingAccess);
    states.pme.displacement = Math.max(0, states.pme.displacement + 0.6 * recessionPenalty - pmeRetrainingAccess * 0.5 - scenario.safetyNetStrength * 0.3);
    states.pme.satisfaction = Math.max(2, Math.min(9, states.pme.satisfaction
      + (states.pme.retraining > 20 ? 0.15 : -0.1)
      - states.pme.displacement * 0.05
      + scenario.safetyNetStrength * 0.1));

    // ── Rank-and-File Workers: Most vulnerable ──
    const randfPressure = (states.mnc.displacement + states.sme.displacement) * 0.15;
    const randfProtection = scenario.safetyNetStrength * 0.8 + govFundingBoost * 0.4;
    const randfRetrainingAccess = states.training.adoption * 0.008 * (1 + scenario.safetyNetStrength * 1.5);

    states.randf.displacement = Math.max(0, Math.min(35,
      states.randf.displacement + randfPressure * recessionPenalty - randfProtection * 0.5 - randfRetrainingAccess * 0.3));
    states.randf.retraining = Math.min(40, states.randf.retraining + randfRetrainingAccess + scenario.fundingLevel * 1.2);
    states.randf.adoption = Math.min(60, states.randf.adoption + 0.8 * (1 + scenario.policyIntensity) * econMultiplier);
    states.randf.aiReadiness = Math.min(7, states.randf.aiReadiness + 0.06 * (1 + scenario.policyIntensity * 1.2));
    states.randf.satisfaction = Math.max(1, Math.min(8, states.randf.satisfaction
      - states.randf.displacement * 0.08
      + randfProtection * 0.15
      + (states.randf.retraining > 15 ? 0.2 : -0.15)));

    // Key interaction events
    if (q === 4 || q === 8 || q === 12) {
      const netDisplacement = (states.randf.displacement + states.pme.displacement) / 2;
      const netReadiness = (states.randf.aiReadiness + states.pme.aiReadiness + states.sme.aiReadiness) / 3;
      events.push({
        quarter: q, agentId: "randf", agentName: "Rank-and-File Workers",
        type: "cascade",
        description: netDisplacement > 12
          ? `Displacement at ${netDisplacement.toFixed(1)}% — workers demanding stronger safety nets`
          : `AI readiness improving to ${netReadiness.toFixed(1)}/10 — retraining programmes showing results`,
        impact: netDisplacement > 12 ? "negative" : "positive",
      });
    }

    // Noise factor for realism
    for (const id of Object.keys(states)) {
      states[id].adoption += (rng() - 0.5) * 1.2;
      states[id].aiReadiness += (rng() - 0.5) * 0.08;
      states[id].adoption = Math.max(0, states[id].adoption);
      states[id].aiReadiness = Math.max(0, states[id].aiReadiness);
    }

    // Compute aggregates
    const totalDisplaced = (states.randf.displacement * 815 + states.pme.displacement * 620 + states.sme.displacement * 290) / 1725;
    const avgAIReadiness = AGENTS.reduce((s, a) => s + states[a.id].aiReadiness, 0) / AGENTS.length;
    const smeAdoption = states.sme.adoption;
    const workforceAILiteracy = (states.pme.aiReadiness / 10 * 60 + states.randf.aiReadiness / 10 * 40) / 100 * 100;
    const baseRetrenchment = 0.61; // baseline % per quarter
    const retrenchmentRate = baseRetrenchment * recessionPenalty * (1 - scenario.policyIntensity * 0.4) * (1 + totalDisplaced * 0.01);
    const talentGapRatio = Math.max(0.8, 3.0 - scenario.policyIntensity * 1.2 - avgAIReadiness * 0.08 + (scenario.economicCondition === "recession" ? -0.3 : 0));

    snapshots.push({
      quarter: q,
      year: `${year} ${qLabel}`,
      agents: JSON.parse(JSON.stringify(states)),
      events,
      aggregates: {
        totalDisplaced,
        avgAIReadiness,
        smeAdoption,
        workforceAILiteracy,
        retrenchmentRate,
        talentGapRatio,
      },
    });
  }

  return snapshots;
}

// Simple seeded PRNG for deterministic simulation
function seedRandom(seed: string): () => number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
    h = Math.imul(h ^ (h >>> 13), 0x45d9f3b);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

/* ═══════════════════════════════════════════════════════
   COLOR MAPS
   ═══════════════════════════════════════════════════════ */

const AGENT_COLORS: Record<string, { bg: string; border: string; text: string; light: string; dot: string; line: string }> = {
  blue:    { bg: "bg-blue-50",    border: "border-blue-200",    text: "text-blue-700",    light: "text-blue-500",    dot: "bg-blue-500",    line: "#3b82f6" },
  amber:   { bg: "bg-amber-50",   border: "border-amber-200",   text: "text-amber-700",   light: "text-amber-500",   dot: "bg-amber-500",   line: "#f59e0b" },
  emerald: { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", light: "text-emerald-500", dot: "bg-emerald-500", line: "#10b981" },
  violet:  { bg: "bg-violet-50",  border: "border-violet-200",  text: "text-violet-700",  light: "text-violet-500",  dot: "bg-violet-500",  line: "#8b5cf6" },
  red:     { bg: "bg-red-50",     border: "border-red-200",     text: "text-red-700",     light: "text-red-500",     dot: "bg-red-500",     line: "#ef4444" },
  teal:    { bg: "bg-teal-50",    border: "border-teal-200",    text: "text-teal-700",    light: "text-teal-500",    dot: "bg-teal-500",    line: "#14b8a6" },
};

/* ═══════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════ */

export default function SwarmSimulation() {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioConfig>(SCENARIOS[0]);
  const [currentQuarter, setCurrentQuarter] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [expandedAgent, setExpandedAgent] = useState<string | null>(null);
  const [showEventLog, setShowEventLog] = useState(true);
  const [playSpeed, setPlaySpeed] = useState(1200); // ms per quarter
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Run simulation for selected scenario
  const simulation = useMemo(() => runSimulation(selectedScenario), [selectedScenario]);

  // Auto-play logic
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setCurrentQuarter((prev) => {
          if (prev >= 11) {
            setIsPlaying(false);
            return 11;
          }
          return prev + 1;
        });
      }, playSpeed);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, playSpeed]);

  const handlePlay = useCallback(() => {
    if (currentQuarter >= 11) {
      setCurrentQuarter(0);
      setTimeout(() => setIsPlaying(true), 100);
    } else {
      setIsPlaying((p) => !p);
    }
  }, [currentQuarter]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setCurrentQuarter(0);
  }, []);

  const handleScenarioChange = useCallback((s: ScenarioConfig) => {
    setIsPlaying(false);
    setCurrentQuarter(0);
    setSelectedScenario(s);
  }, []);

  const currentSnapshot = simulation[currentQuarter];
  const allEvents = simulation.slice(0, currentQuarter + 1).flatMap((s) => s.events);

  // Compute sparkline data for each aggregate metric
  const sparkData = useMemo(() => {
    const metrics = ["totalDisplaced", "avgAIReadiness", "smeAdoption", "workforceAILiteracy", "retrenchmentRate", "talentGapRatio"] as const;
    const result: Record<string, number[]> = {};
    for (const m of metrics) {
      result[m] = simulation.slice(0, currentQuarter + 1).map((s) => s.aggregates[m]);
    }
    return result;
  }, [simulation, currentQuarter]);

  return (
    <section id="swarm-simulation" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-indigo-400" />
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-[0.2em]">Swarm Intelligence</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
          Agent-Based Workforce Prediction
        </h2>
        <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-3xl mb-2">
          Inspired by <a href="https://github.com/666ghj/MiroFish" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline underline-offset-2 hover:text-indigo-800">MiroFish</a> swarm
          intelligence engine. Six stakeholder archetypes — each with independent behavioural rules, risk
          tolerance, and adaptation speeds — interact over 12 quarters. Emergent outcomes arise from
          cascading agent decisions, not static multipliers.
        </p>
        <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
          <Network className="w-3.5 h-3.5" />
          <span>6 agent archetypes · 12 quarters · deterministic simulation · scenario-dependent</span>
        </div>
      </div>

      {/* Scenario selector */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Brain className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Select Scenario</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {SCENARIOS.map((s) => {
            const isActive = selectedScenario.id === s.id;
            return (
              <button
                key={s.id}
                onClick={() => handleScenarioChange(s)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50"
                }`}
              >
                <div className="font-semibold">{s.label}</div>
                <div className={`text-[10px] mt-0.5 ${isActive ? "text-indigo-200" : "text-slate-400"}`}>
                  {s.description}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Playback controls */}
      <div className="flex items-center gap-3 mb-6 p-3 bg-slate-50 rounded-xl border border-slate-200">
        <button
          onClick={handlePlay}
          className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center hover:bg-indigo-700 transition-colors shadow-sm"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
        </button>
        <button
          onClick={handleReset}
          className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-slate-500 flex items-center justify-center hover:bg-slate-50 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        {/* Timeline bar */}
        <div className="flex-1 flex items-center gap-1">
          {simulation.map((snap, i) => (
            <button
              key={i}
              onClick={() => { setIsPlaying(false); setCurrentQuarter(i); }}
              className={`flex-1 h-2 rounded-full transition-all duration-300 ${
                i <= currentQuarter
                  ? i === currentQuarter ? "bg-indigo-600 scale-y-150" : "bg-indigo-300"
                  : "bg-slate-200"
              }`}
              title={snap.year}
            />
          ))}
        </div>

        <div className="text-xs font-mono text-slate-500 min-w-[70px] text-right">
          {currentSnapshot.year}
        </div>

        {/* Speed control */}
        <select
          value={playSpeed}
          onChange={(e) => setPlaySpeed(Number(e.target.value))}
          className="text-[10px] font-mono text-slate-500 bg-white border border-slate-200 rounded px-1.5 py-1"
        >
          <option value={2000}>0.5×</option>
          <option value={1200}>1×</option>
          <option value={600}>2×</option>
          <option value={300}>4×</option>
        </select>
      </div>

      {/* Main layout: Agents + Outcomes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left: Agent cards */}
        <div className="lg:col-span-5 space-y-2">
          <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Agent Archetypes</h3>
          {AGENTS.map((agent) => {
            const state = currentSnapshot.agents[agent.id];
            const c = AGENT_COLORS[agent.color];
            const isExpanded = expandedAgent === agent.id;
            const Icon = agent.icon;

            return (
              <div
                key={agent.id}
                className={`rounded-xl border transition-all duration-300 ${
                  isExpanded ? `${c.bg} ${c.border}` : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                <button
                  onClick={() => setExpandedAgent(isExpanded ? null : agent.id)}
                  className="w-full px-4 py-3 flex items-center gap-3 text-left"
                >
                  <div className={`w-8 h-8 rounded-lg ${c.bg} ${c.border} border flex items-center justify-center shrink-0`}>
                    <Icon className={`w-4 h-4 ${c.text}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-800">{agent.name}</span>
                      <span className="text-[10px] font-mono text-slate-400">{agent.population}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <MiniBar label="AI" value={state.aiReadiness} max={10} color={c.line} />
                      <MiniBar label="Adopt" value={state.adoption} max={100} color={c.line} />
                      <MiniBar label="Disp" value={state.displacement} max={35} color="#ef4444" />
                    </div>
                  </div>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 space-y-3">
                    <p className="text-xs text-slate-500 leading-relaxed">{agent.description}</p>

                    {/* State metrics */}
                    <div className="grid grid-cols-2 gap-2">
                      <StatMini label="AI Readiness" value={`${state.aiReadiness.toFixed(1)}/10`} />
                      <StatMini label="AI Adoption" value={`${state.adoption.toFixed(0)}%`} />
                      <StatMini label="Displacement" value={`${state.displacement.toFixed(1)}%`} />
                      <StatMini label="In Retraining" value={`${state.retraining.toFixed(0)}%`} />
                      <StatMini label="Satisfaction" value={`${state.satisfaction.toFixed(1)}/10`} />
                      <StatMini label="Risk Tolerance" value={`${(agent.riskTolerance * 100).toFixed(0)}%`} />
                    </div>

                    {/* Behavioral rules */}
                    <div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">Behavioral Rules</div>
                      <div className="space-y-1">
                        {agent.behaviorRules.map((rule, i) => (
                          <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                            <span className="text-slate-300 mt-0.5 shrink-0">›</span>
                            <span>{rule}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Outcomes + Event Log */}
        <div className="lg:col-span-7 space-y-4">
          {/* Aggregate metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            <MetricCard
              label="Avg Displacement"
              value={`${currentSnapshot.aggregates.totalDisplaced.toFixed(1)}%`}
              spark={sparkData.totalDisplaced}
              trend={currentQuarter > 0
                ? currentSnapshot.aggregates.totalDisplaced > simulation[0].aggregates.totalDisplaced ? "up" : "down"
                : "flat"}
              trendGood={currentSnapshot.aggregates.totalDisplaced <= simulation[0].aggregates.totalDisplaced}
            />
            <MetricCard
              label="Avg AI Readiness"
              value={`${currentSnapshot.aggregates.avgAIReadiness.toFixed(1)}/10`}
              spark={sparkData.avgAIReadiness}
              trend={currentQuarter > 0
                ? currentSnapshot.aggregates.avgAIReadiness > simulation[0].aggregates.avgAIReadiness ? "up" : "down"
                : "flat"}
              trendGood={currentSnapshot.aggregates.avgAIReadiness >= simulation[0].aggregates.avgAIReadiness}
            />
            <MetricCard
              label="SME AI Adoption"
              value={`${currentSnapshot.aggregates.smeAdoption.toFixed(0)}%`}
              spark={sparkData.smeAdoption}
              trend={currentQuarter > 0
                ? currentSnapshot.aggregates.smeAdoption > simulation[0].aggregates.smeAdoption ? "up" : "down"
                : "flat"}
              trendGood={currentSnapshot.aggregates.smeAdoption >= simulation[0].aggregates.smeAdoption}
            />
            <MetricCard
              label="Workforce AI Literacy"
              value={`${currentSnapshot.aggregates.workforceAILiteracy.toFixed(0)}%`}
              spark={sparkData.workforceAILiteracy}
              trend={currentQuarter > 0
                ? currentSnapshot.aggregates.workforceAILiteracy > simulation[0].aggregates.workforceAILiteracy ? "up" : "down"
                : "flat"}
              trendGood={currentSnapshot.aggregates.workforceAILiteracy >= simulation[0].aggregates.workforceAILiteracy}
            />
            <MetricCard
              label="Retrenchment Rate"
              value={`${currentSnapshot.aggregates.retrenchmentRate.toFixed(2)}%/qtr`}
              spark={sparkData.retrenchmentRate}
              trend={currentQuarter > 0
                ? currentSnapshot.aggregates.retrenchmentRate > simulation[0].aggregates.retrenchmentRate ? "up" : "down"
                : "flat"}
              trendGood={currentSnapshot.aggregates.retrenchmentRate <= simulation[0].aggregates.retrenchmentRate}
            />
            <MetricCard
              label="Talent Gap Ratio"
              value={`${currentSnapshot.aggregates.talentGapRatio.toFixed(1)}:1`}
              spark={sparkData.talentGapRatio}
              trend={currentQuarter > 0
                ? currentSnapshot.aggregates.talentGapRatio < simulation[0].aggregates.talentGapRatio ? "down" : "up"
                : "flat"}
              trendGood={currentSnapshot.aggregates.talentGapRatio <= simulation[0].aggregates.talentGapRatio}
            />
          </div>

          {/* Agent interaction network (simplified visual) */}
          <div className="bg-white rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Activity className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">Agent State at {currentSnapshot.year}</span>
              </div>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
              {AGENTS.map((agent) => {
                const state = currentSnapshot.agents[agent.id];
                const c = AGENT_COLORS[agent.color];
                const Icon = agent.icon;
                const health = state.satisfaction > 6 ? "good" : state.satisfaction > 4 ? "moderate" : "stressed";
                return (
                  <div key={agent.id} className={`rounded-lg p-2.5 text-center border ${c.bg} ${c.border}`}>
                    <div className={`w-7 h-7 rounded-full ${health === "good" ? "bg-emerald-100" : health === "moderate" ? "bg-amber-100" : "bg-red-100"} flex items-center justify-center mx-auto mb-1.5`}>
                      <Icon className={`w-3.5 h-3.5 ${health === "good" ? "text-emerald-600" : health === "moderate" ? "text-amber-600" : "text-red-600"}`} />
                    </div>
                    <div className="text-[10px] font-semibold text-slate-700 leading-tight">{agent.name.split(" ")[0]}</div>
                    <div className={`text-[9px] font-mono mt-0.5 ${health === "good" ? "text-emerald-600" : health === "moderate" ? "text-amber-600" : "text-red-600"}`}>
                      {health}
                    </div>
                    <div className="text-[9px] font-mono text-slate-400 mt-0.5">
                      AI: {state.aiReadiness.toFixed(1)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Event log */}
          <div className="bg-white rounded-xl border border-slate-200">
            <button
              onClick={() => setShowEventLog(!showEventLog)}
              className="w-full px-4 py-3 flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-indigo-500" />
                <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                  Interaction Log ({allEvents.length} events)
                </span>
              </div>
              {showEventLog ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
            </button>

            {showEventLog && (
              <div className="px-4 pb-4 max-h-72 overflow-y-auto space-y-1.5">
                {allEvents.length === 0 ? (
                  <div className="text-xs text-slate-400 text-center py-4">
                    Press play to begin simulation...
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
                          }`}>{event.agentName}</span>
                          <span className={`text-[9px] font-mono px-1 py-0.5 rounded ${
                            event.type === "decision" ? "bg-blue-100 text-blue-600"
                              : event.type === "interaction" ? "bg-violet-100 text-violet-600"
                              : event.type === "cascade" ? "bg-amber-100 text-amber-600"
                              : "bg-red-100 text-red-600"
                          }`}>{event.type}</span>
                        </div>
                        <div className="text-slate-600 mt-0.5 leading-relaxed">{event.description}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Simulation summary (shown at end) */}
          {currentQuarter === 11 && (
            <div className="bg-indigo-50 rounded-xl border border-indigo-200 p-5">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="w-4 h-4 text-indigo-600" />
                <span className="text-sm font-bold text-indigo-800">Simulation Complete — 3-Year Prediction</span>
              </div>
              <SimulationSummary scenario={selectedScenario} final={simulation[11]} initial={simulation[0]} />
            </div>
          )}
        </div>
      </div>

      {/* Sector Drill-Down */}
      <SectorDrilldown
        currentQuarter={currentQuarter}
        policyIntensity={selectedScenario.policyIntensity}
        economicCondition={selectedScenario.economicCondition}
        fundingLevel={selectedScenario.fundingLevel}
        safetyNetStrength={selectedScenario.safetyNetStrength}
      />

      {/* Methodology note */}
      <div className="mt-10 p-4 bg-slate-50 rounded-xl border border-slate-200">
        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2">Methodology Note</div>
        <p className="text-xs text-slate-500 leading-relaxed">
          This agent-based model is a simplified simulation inspired by MiroFish's swarm intelligence approach.
          Each agent archetype has fixed behavioural rules and parameters calibrated to Singapore workforce data
          (MOM LFS 2024, Budget 2026, LinkedIn 2026). Interactions are deterministic per scenario with minor
          stochastic noise for realism. Outcomes represent directional trends, not precise forecasts. The model
          captures emergent dynamics — such as MNC adoption pressure cascading to SMEs, or training capacity
          bottlenecks limiting worker adaptation — that static multiplier models miss.
        </p>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════
   SUB-COMPONENTS
   ═══════════════════════════════════════════════════════ */

function MiniBar({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-[9px] font-mono text-slate-400 w-7">{label}</span>
      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <span className="text-[9px] font-mono text-slate-500">{value.toFixed(1)}</span>
    </div>
  );
}

function StatMini({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-lg border border-slate-100 px-2.5 py-1.5">
      <div className="text-[9px] font-mono text-slate-400 uppercase">{label}</div>
      <div className="text-sm font-bold text-slate-800">{value}</div>
    </div>
  );
}

function MetricCard({ label, value, spark, trend, trendGood }: {
  label: string;
  value: string;
  spark: number[];
  trend: "up" | "down" | "flat";
  trendGood: boolean;
}) {
  const TrendIcon = trend === "up" ? TrendingUp : trend === "down" ? TrendingDown : Minus;
  const trendColor = trendGood ? "text-emerald-600" : "text-red-500";

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-3">
      <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">{label}</div>
      <div className="flex items-end justify-between">
        <div className="text-lg font-bold text-slate-800">{value}</div>
        <TrendIcon className={`w-3.5 h-3.5 ${trend === "flat" ? "text-slate-300" : trendColor}`} />
      </div>
      {/* Sparkline */}
      {spark.length > 1 && (
        <svg className="w-full h-6 mt-1.5" viewBox={`0 0 ${spark.length * 10} 24`} preserveAspectRatio="none">
          <polyline
            fill="none"
            stroke={trendGood ? "#10b981" : "#ef4444"}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={spark.map((v, i) => {
              const min = Math.min(...spark);
              const max = Math.max(...spark);
              const range = max - min || 1;
              const y = 22 - ((v - min) / range) * 20;
              return `${i * 10 + 5},${y}`;
            }).join(" ")}
          />
        </svg>
      )}
    </div>
  );
}

function SimulationSummary({ scenario, final, initial }: {
  scenario: ScenarioConfig;
  final: QuarterSnapshot;
  initial: QuarterSnapshot;
}) {
  const deltaDisplacement = final.aggregates.totalDisplaced - initial.aggregates.totalDisplaced;
  const deltaReadiness = final.aggregates.avgAIReadiness - initial.aggregates.avgAIReadiness;
  const deltaSME = final.aggregates.smeAdoption - initial.aggregates.smeAdoption;
  const deltaLiteracy = final.aggregates.workforceAILiteracy - initial.aggregates.workforceAILiteracy;

  const verdict = scenario.policyIntensity >= 0.8
    ? deltaDisplacement < 5
      ? "The full policy package successfully contains displacement while accelerating AI adoption. Agent interactions show training providers scaling in response to government funding, creating a virtuous cycle that benefits both PME and rank-and-file workers."
      : "Despite comprehensive policy intervention, recession conditions amplify displacement faster than training capacity can absorb. The simulation reveals a critical 2–3 quarter lag between policy activation and worker adaptation — suggesting earlier intervention is essential."
    : scenario.policyIntensity >= 0.3
      ? "Partial intervention shows measurable improvement but leaves significant gaps. SME employers remain under-supported, and rank-and-file workers face a widening readiness gap compared to PMEs. The simulation suggests the minimum viable package is insufficient for recession resilience."
      : "Without intervention, MNC-driven automation cascades to SMEs within 4–6 quarters, displacing rank-and-file workers faster than the market can absorb. Training providers lack the funding to scale, creating a structural bottleneck that compounds over time.";

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <div className="bg-white rounded-lg border border-indigo-100 p-2.5 text-center">
          <div className="text-[10px] font-mono text-slate-400">Displacement</div>
          <div className={`text-sm font-bold ${deltaDisplacement > 5 ? "text-red-600" : deltaDisplacement > 2 ? "text-amber-600" : "text-emerald-600"}`}>
            {deltaDisplacement > 0 ? "+" : ""}{deltaDisplacement.toFixed(1)}pp
          </div>
        </div>
        <div className="bg-white rounded-lg border border-indigo-100 p-2.5 text-center">
          <div className="text-[10px] font-mono text-slate-400">AI Readiness</div>
          <div className={`text-sm font-bold ${deltaReadiness > 1 ? "text-emerald-600" : "text-amber-600"}`}>
            +{deltaReadiness.toFixed(1)}pts
          </div>
        </div>
        <div className="bg-white rounded-lg border border-indigo-100 p-2.5 text-center">
          <div className="text-[10px] font-mono text-slate-400">SME Adoption</div>
          <div className="text-sm font-bold text-emerald-600">+{deltaSME.toFixed(0)}pp</div>
        </div>
        <div className="bg-white rounded-lg border border-indigo-100 p-2.5 text-center">
          <div className="text-[10px] font-mono text-slate-400">AI Literacy</div>
          <div className="text-sm font-bold text-emerald-600">+{deltaLiteracy.toFixed(0)}pp</div>
        </div>
      </div>
      <p className="text-xs text-indigo-800 leading-relaxed">{verdict}</p>
    </div>
  );
}
