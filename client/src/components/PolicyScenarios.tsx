/**
 * PolicyScenarios — Interactive "What If" Policy Simulator
 * Users toggle six policy levers and a macro-economic condition,
 * then see projected outcomes across workforce metrics in real time.
 *
 * Light theme: white cards, slate text, accent colors per lever.
 */

import { useState, useMemo, useCallback } from "react";
import {
  GraduationCap,
  Shield,
  Building2,
  Target,
  Zap,
  Users,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  BarChart3,
  Lightbulb,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Info,
} from "lucide-react";

/* ─── Types ─── */
interface PolicyLever {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: React.ElementType;
  color: string;
  costPerYear: string;
  mechanism: string;
}

interface MacroCondition {
  id: string;
  label: string;
  description: string;
  icon: React.ElementType;
  color: string;
}

interface OutcomeMetric {
  label: string;
  unit: string;
  baseline: number;
  format: "number" | "percent" | "currency" | "ratio";
  higherIsBetter: boolean;
  description: string;
}

/* ─── Data ─── */
const POLICY_LEVERS: PolicyLever[] = [
  {
    id: "ai-literacy",
    title: "AI Literacy as National Baseline",
    shortTitle: "AI Literacy",
    description: "Mandate AI literacy in all SkillsFuture courses; weight credits toward AI skills; integrate into polytechnic/ITE curricula.",
    icon: GraduationCap,
    color: "teal",
    costPerYear: "S$120M–180M",
    mechanism: "Universal upskilling closes the SME-enterprise AI literacy gap within 3–5 years.",
  },
  {
    id: "contract-support",
    title: "Contract Worker Displacement Fund",
    shortTitle: "Contract Support",
    description: "Extend EWTP to contract/temp workers; create a dedicated AI Displacement Fund with 3–6 months salary support + mandatory upskilling.",
    icon: Shield,
    color: "red",
    costPerYear: "S$80M–150M",
    mechanism: "Protects the most vulnerable worker segment from bearing disproportionate displacement risk.",
  },
  {
    id: "poly-coi",
    title: "Scale Polytechnic AI COIs",
    shortTitle: "Poly COIs",
    description: "Triple funding for SP COI, NYP AI Ignitor, ASME-ITE. Add AI tracks and target 500+ SMEs/year per COI.",
    icon: Building2,
    color: "violet",
    costPerYear: "S$40M–70M",
    mechanism: "Creates a distributed network of hands-on AI capability centres accessible to SMEs.",
  },
  {
    id: "sector-plans",
    title: "Sector-Specific AI Workforce Plans",
    shortTitle: "Sector Plans",
    description: "Require each National AI Mission to include workforce transition plans with measurable targets and annual reporting.",
    icon: Target,
    color: "amber",
    costPerYear: "S$10M–20M",
    mechanism: "Ensures AI investment and workforce preparation advance in lockstep across all four mission sectors.",
  },
  {
    id: "ssoc-update",
    title: "SSOC AI Task Recognition",
    shortTitle: "SSOC Update",
    description: "Update SSOC to include AI-augmented task categories; recognise AI QA, prompt engineering, and human-AI teaming as formal competencies.",
    icon: Zap,
    color: "emerald",
    costPerYear: "S$5M–10M",
    mechanism: "Makes AI-related work visible in labour statistics, enabling better policy targeting and fair compensation.",
  },
  {
    id: "retraining-credit",
    title: "Retraining Tax Credit",
    shortTitle: "Tax Credit",
    description: "Increase EWTP salary support to 80% for AI retraining; introduce 50% tax credit on AI upskilling costs; scale retrenchment obligations by firm size.",
    icon: Users,
    color: "orange",
    costPerYear: "S$200M–350M",
    mechanism: "Shifts economic calculus in favour of retraining. Per-worker saving of $16K–$75K vs retrenching.",
  },
];

const MACRO_CONDITIONS: MacroCondition[] = [
  {
    id: "expansion",
    label: "Economic Expansion",
    description: "GDP growth 2–4%, low unemployment, strong hiring",
    icon: TrendingUp,
    color: "emerald",
  },
  {
    id: "baseline",
    label: "Steady State",
    description: "GDP growth 1–2%, moderate hiring, current trajectory",
    icon: BarChart3,
    color: "blue",
  },
  {
    id: "recession",
    label: "Recession",
    description: "GDP contraction, elevated layoffs, budget pressure",
    icon: TrendingDown,
    color: "red",
  },
];

const OUTCOME_METRICS: OutcomeMetric[] = [
  {
    label: "Annual Retrenchments",
    unit: "workers",
    baseline: 14400,
    format: "number",
    higherIsBetter: false,
    description: "Projected annual technology-driven retrenchments",
  },
  {
    label: "AI Talent Gap Ratio",
    unit: ":1",
    baseline: 3.0,
    format: "ratio",
    higherIsBetter: false,
    description: "Demand-to-supply ratio for AI engineering roles",
  },
  {
    label: "SME AI Adoption Rate",
    unit: "%",
    baseline: 15,
    format: "percent",
    higherIsBetter: true,
    description: "Percentage of SMEs with at least one AI workflow",
  },
  {
    label: "Workers Retrained/Year",
    unit: "workers",
    baseline: 8500,
    format: "number",
    higherIsBetter: true,
    description: "Workers completing AI upskilling programmes annually",
  },
  {
    label: "Workforce AI Literacy",
    unit: "%",
    baseline: 22,
    format: "percent",
    higherIsBetter: true,
    description: "Share of workforce with demonstrable AI literacy",
  },
  {
    label: "Avg Displacement Cost",
    unit: "/worker",
    baseline: 76000,
    format: "currency",
    higherIsBetter: false,
    description: "Average total cost per displaced worker (severance + rehiring + lost productivity)",
  },
];

/* ─── Impact Model ─── */
// Each lever's effect on each metric: [multiplier applied to baseline]
// Positive = increase, negative = decrease
const LEVER_EFFECTS: Record<string, Record<string, number>> = {
  "ai-literacy": {
    "Annual Retrenchments": -0.08,
    "AI Talent Gap Ratio": -0.12,
    "SME AI Adoption Rate": 0.25,
    "Workers Retrained/Year": 0.35,
    "Workforce AI Literacy": 0.45,
    "Avg Displacement Cost": -0.05,
  },
  "contract-support": {
    "Annual Retrenchments": -0.12,
    "AI Talent Gap Ratio": -0.03,
    "SME AI Adoption Rate": 0.02,
    "Workers Retrained/Year": 0.15,
    "Workforce AI Literacy": 0.05,
    "Avg Displacement Cost": -0.25,
  },
  "poly-coi": {
    "Annual Retrenchments": -0.05,
    "AI Talent Gap Ratio": -0.08,
    "SME AI Adoption Rate": 0.30,
    "Workers Retrained/Year": 0.20,
    "Workforce AI Literacy": 0.15,
    "Avg Displacement Cost": -0.08,
  },
  "sector-plans": {
    "Annual Retrenchments": -0.06,
    "AI Talent Gap Ratio": -0.10,
    "SME AI Adoption Rate": 0.10,
    "Workers Retrained/Year": 0.12,
    "Workforce AI Literacy": 0.08,
    "Avg Displacement Cost": -0.10,
  },
  "ssoc-update": {
    "Annual Retrenchments": -0.02,
    "AI Talent Gap Ratio": -0.05,
    "SME AI Adoption Rate": 0.05,
    "Workers Retrained/Year": 0.05,
    "Workforce AI Literacy": 0.10,
    "Avg Displacement Cost": -0.03,
  },
  "retraining-credit": {
    "Annual Retrenchments": -0.18,
    "AI Talent Gap Ratio": -0.15,
    "SME AI Adoption Rate": 0.15,
    "Workers Retrained/Year": 0.40,
    "Workforce AI Literacy": 0.20,
    "Avg Displacement Cost": -0.30,
  },
};

const MACRO_MULTIPLIERS: Record<string, Record<string, number>> = {
  expansion: {
    "Annual Retrenchments": 0.75,
    "AI Talent Gap Ratio": 1.1,
    "SME AI Adoption Rate": 1.15,
    "Workers Retrained/Year": 1.2,
    "Workforce AI Literacy": 1.1,
    "Avg Displacement Cost": 0.85,
  },
  baseline: {
    "Annual Retrenchments": 1.0,
    "AI Talent Gap Ratio": 1.0,
    "SME AI Adoption Rate": 1.0,
    "Workers Retrained/Year": 1.0,
    "Workforce AI Literacy": 1.0,
    "Avg Displacement Cost": 1.0,
  },
  recession: {
    "Annual Retrenchments": 1.45,
    "AI Talent Gap Ratio": 0.85,
    "SME AI Adoption Rate": 0.75,
    "Workers Retrained/Year": 0.70,
    "Workforce AI Literacy": 0.90,
    "Avg Displacement Cost": 1.35,
  },
};

/* ─── Presets ─── */
interface Preset {
  id: string;
  label: string;
  description: string;
  levers: string[];
  macro: string;
}

const PRESETS: Preset[] = [
  {
    id: "status-quo",
    label: "Status Quo",
    description: "No new policy interventions; current trajectory",
    levers: [],
    macro: "baseline",
  },
  {
    id: "minimum-viable",
    label: "Minimum Viable",
    description: "Two critical-priority levers only",
    levers: ["ai-literacy", "retraining-credit"],
    macro: "baseline",
  },
  {
    id: "full-package",
    label: "Full Package",
    description: "All six recommendations implemented",
    levers: ["ai-literacy", "contract-support", "poly-coi", "sector-plans", "ssoc-update", "retraining-credit"],
    macro: "baseline",
  },
  {
    id: "recession-ready",
    label: "Recession-Ready",
    description: "Full package under recession conditions",
    levers: ["ai-literacy", "contract-support", "poly-coi", "sector-plans", "ssoc-update", "retraining-credit"],
    macro: "recession",
  },
];

/* ─── Helpers ─── */
const COLOR_MAP: Record<string, { bg: string; border: string; text: string; light: string; dot: string; activeBg: string }> = {
  teal:    { bg: "bg-teal-50",    border: "border-teal-200",    text: "text-teal-700",    light: "text-teal-500",    dot: "bg-teal-500",    activeBg: "bg-teal-100" },
  red:     { bg: "bg-red-50",     border: "border-red-200",     text: "text-red-700",     light: "text-red-500",     dot: "bg-red-500",     activeBg: "bg-red-100" },
  violet:  { bg: "bg-violet-50",  border: "border-violet-200",  text: "text-violet-700",  light: "text-violet-500",  dot: "bg-violet-500",  activeBg: "bg-violet-100" },
  amber:   { bg: "bg-amber-50",   border: "border-amber-200",   text: "text-amber-700",   light: "text-amber-500",   dot: "bg-amber-500",   activeBg: "bg-amber-100" },
  emerald: { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", light: "text-emerald-500", dot: "bg-emerald-500", activeBg: "bg-emerald-100" },
  orange:  { bg: "bg-orange-50",  border: "border-orange-200",  text: "text-orange-700",  light: "text-orange-500",  dot: "bg-orange-500",  activeBg: "bg-orange-100" },
  blue:    { bg: "bg-blue-50",    border: "border-blue-200",    text: "text-blue-700",    light: "text-blue-500",    dot: "bg-blue-500",    activeBg: "bg-blue-100" },
};

const MACRO_COLOR_MAP: Record<string, { bg: string; border: string; text: string; ring: string }> = {
  emerald: { bg: "bg-emerald-50", border: "border-emerald-300", text: "text-emerald-700", ring: "ring-emerald-300" },
  blue:    { bg: "bg-blue-50",    border: "border-blue-300",    text: "text-blue-700",    ring: "ring-blue-300" },
  red:     { bg: "bg-red-50",     border: "border-red-300",     text: "text-red-700",     ring: "ring-red-300" },
};

function formatValue(value: number, format: string): string {
  switch (format) {
    case "number":
      return value >= 1000 ? `${(value / 1000).toFixed(1)}K` : Math.round(value).toLocaleString();
    case "percent":
      return `${Math.round(value)}%`;
    case "currency":
      return `S$${(value / 1000).toFixed(0)}K`;
    case "ratio":
      return `${value.toFixed(1)}:1`;
    default:
      return String(Math.round(value));
  }
}

function computeChange(baseline: number, projected: number, higherIsBetter: boolean): { delta: number; direction: "better" | "worse" | "neutral" } {
  const delta = ((projected - baseline) / baseline) * 100;
  if (Math.abs(delta) < 0.5) return { delta: 0, direction: "neutral" };
  const isIncrease = projected > baseline;
  const direction = (isIncrease === higherIsBetter) ? "better" : "worse";
  return { delta, direction };
}

/* ─── Component ─── */
export default function PolicyScenarios() {
  const [activeLevers, setActiveLevers] = useState<Set<string>>(new Set());
  const [macroCondition, setMacroCondition] = useState("baseline");
  const [expandedLever, setExpandedLever] = useState<string | null>(null);
  const [showMethodology, setShowMethodology] = useState(false);

  const toggleLever = useCallback((id: string) => {
    setActiveLevers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const applyPreset = useCallback((preset: Preset) => {
    setActiveLevers(new Set(preset.levers));
    setMacroCondition(preset.macro);
  }, []);

  const resetAll = useCallback(() => {
    setActiveLevers(new Set());
    setMacroCondition("baseline");
  }, []);

  /* Compute projected outcomes */
  const projections = useMemo(() => {
    return OUTCOME_METRICS.map((metric) => {
      let value = metric.baseline;

      // Apply lever effects (additive)
      let totalEffect = 0;
      activeLevers.forEach((leverId) => {
        const effect = LEVER_EFFECTS[leverId]?.[metric.label] ?? 0;
        totalEffect += effect;
      });

      // Diminishing returns: cap combined effect at 70% change
      const cappedEffect = totalEffect > 0
        ? Math.min(totalEffect, 0.70)
        : Math.max(totalEffect, -0.70);

      value = value * (1 + cappedEffect);

      // Apply macro multiplier
      const macroMult = MACRO_MULTIPLIERS[macroCondition]?.[metric.label] ?? 1;
      value = value * macroMult;

      // Floor values
      if (metric.format === "ratio") value = Math.max(value, 0.5);
      if (metric.format === "percent") value = Math.min(Math.max(value, 0), 95);
      if (metric.format === "number" || metric.format === "currency") value = Math.max(value, 0);

      const change = computeChange(metric.baseline, value, metric.higherIsBetter);

      return { ...metric, projected: value, ...change };
    });
  }, [activeLevers, macroCondition]);

  /* Compute total annual cost */
  const totalCost = useMemo(() => {
    let low = 0;
    let high = 0;
    POLICY_LEVERS.forEach((lever) => {
      if (activeLevers.has(lever.id)) {
        const match = lever.costPerYear.match(/S\$(\d+)M.*?(\d+)M/);
        if (match) {
          low += parseInt(match[1]);
          high += parseInt(match[2]);
        }
      }
    });
    return { low, high };
  }, [activeLevers]);

  const activeLeverCount = activeLevers.size;

  return (
    <section id="policy-scenarios" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-indigo-400" />
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-[0.2em]">Interactive</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Policy Scenario Explorer
        </h2>
        <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-3xl">
          Toggle policy levers on or off and select a macro-economic condition to see how different
          combinations affect projected workforce outcomes. The model uses evidence from Sections 1–6
          to estimate directional impacts — not precise forecasts.
        </p>
      </div>

      {/* Presets row */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <Lightbulb className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Quick Presets</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => {
            const isActive =
              preset.levers.length === activeLeverCount &&
              preset.levers.every((l) => activeLevers.has(l)) &&
              preset.macro === macroCondition;
            return (
              <button
                key={preset.id}
                onClick={() => applyPreset(preset)}
                className={`
                  px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200
                  ${isActive
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:border-indigo-300 hover:bg-indigo-50"
                  }
                `}
              >
                <div className="font-semibold">{preset.label}</div>
                <div className={`text-[10px] mt-0.5 ${isActive ? "text-indigo-200" : "text-slate-400"}`}>
                  {preset.description}
                </div>
              </button>
            );
          })}
          <button
            onClick={resetAll}
            className="px-3 py-2 rounded-lg text-xs font-medium bg-white border border-slate-200 text-slate-400 hover:text-slate-600 hover:border-slate-300 transition-all duration-200 flex items-center gap-1.5"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Main layout: Controls + Outcomes */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Policy Levers */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Policy Levers</h3>
            <span className="text-[10px] font-mono text-slate-400">
              {activeLeverCount}/6 active
            </span>
          </div>

          {POLICY_LEVERS.map((lever) => {
            const isActive = activeLevers.has(lever.id);
            const c = COLOR_MAP[lever.color];
            const Icon = lever.icon;
            const isExpanded = expandedLever === lever.id;

            return (
              <div
                key={lever.id}
                className={`
                  rounded-xl border transition-all duration-200 overflow-hidden
                  ${isActive ? `${c.border} ${c.activeBg}` : "border-slate-200 bg-white hover:border-slate-300"}
                `}
              >
                <div className="flex items-center gap-3 p-3.5 cursor-pointer" onClick={() => toggleLever(lever.id)}>
                  {/* Toggle indicator */}
                  <div
                    className={`
                      w-10 h-5.5 rounded-full relative transition-all duration-300 shrink-0
                      ${isActive ? `${c.dot}` : "bg-slate-200"}
                    `}
                    style={{ width: 40, height: 22 }}
                  >
                    <div
                      className={`
                        absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-all duration-300
                      `}
                      style={{
                        width: 18,
                        height: 18,
                        left: isActive ? 20 : 2,
                        top: 2,
                      }}
                    />
                  </div>

                  {/* Icon + Title */}
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${isActive ? c.bg : "bg-slate-100"}`}>
                    <Icon className={`w-3.5 h-3.5 ${isActive ? c.text : "text-slate-400"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-xs font-semibold ${isActive ? c.text : "text-slate-600"}`}>
                      {lever.title}
                    </div>
                    <div className="text-[10px] text-slate-400">{lever.costPerYear}/year</div>
                  </div>

                  {/* Expand toggle */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setExpandedLever(isExpanded ? null : lever.id);
                    }}
                    className="p-1 rounded hover:bg-slate-100 transition-colors"
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    )}
                  </button>
                </div>

                {/* Expanded detail */}
                {isExpanded && (
                  <div className="px-3.5 pb-3.5 pt-0">
                    <div className="p-3 rounded-lg bg-white/70 border border-slate-100">
                      <p className="text-[11px] text-slate-500 leading-relaxed mb-2">{lever.description}</p>
                      <div className="text-[10px] text-slate-400 italic">{lever.mechanism}</div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Macro condition selector */}
          <div className="mt-6">
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Economic Condition</h3>
            <div className="grid grid-cols-3 gap-2">
              {MACRO_CONDITIONS.map((mc) => {
                const isActive = macroCondition === mc.id;
                const mcColor = MACRO_COLOR_MAP[mc.color];
                const Icon = mc.icon;
                return (
                  <button
                    key={mc.id}
                    onClick={() => setMacroCondition(mc.id)}
                    className={`
                      p-3 rounded-xl border text-center transition-all duration-200
                      ${isActive
                        ? `${mcColor.bg} ${mcColor.border} ring-1 ${mcColor.ring}`
                        : "bg-white border-slate-200 hover:border-slate-300"
                      }
                    `}
                  >
                    <Icon className={`w-4 h-4 mx-auto mb-1.5 ${isActive ? mcColor.text : "text-slate-400"}`} />
                    <div className={`text-[11px] font-semibold ${isActive ? mcColor.text : "text-slate-600"}`}>
                      {mc.label}
                    </div>
                    <div className="text-[9px] text-slate-400 mt-0.5 leading-tight">{mc.description}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cost summary */}
          {activeLeverCount > 0 && (
            <div className="mt-4 p-3.5 rounded-xl border border-indigo-200 bg-indigo-50">
              <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-wider mb-1">
                Estimated Annual Policy Cost
              </div>
              <div className="text-lg font-bold text-indigo-700">
                S${totalCost.low}M – S${totalCost.high}M
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                {activeLeverCount} lever{activeLeverCount !== 1 ? "s" : ""} active
              </div>
            </div>
          )}
        </div>

        {/* Right: Projected Outcomes */}
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Projected Outcomes (3-Year Horizon)</h3>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
              macroCondition === "recession"
                ? "text-red-500 bg-red-50 border-red-200"
                : macroCondition === "expansion"
                  ? "text-emerald-500 bg-emerald-50 border-emerald-200"
                  : "text-blue-500 bg-blue-50 border-blue-200"
            }`}>
              {MACRO_CONDITIONS.find((m) => m.id === macroCondition)?.label}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projections.map((p) => {
              const changeColor =
                p.direction === "better"
                  ? "text-emerald-600"
                  : p.direction === "worse"
                    ? "text-red-500"
                    : "text-slate-400";
              const changeBg =
                p.direction === "better"
                  ? "bg-emerald-50 border-emerald-200"
                  : p.direction === "worse"
                    ? "bg-red-50 border-red-200"
                    : "bg-slate-50 border-slate-200";
              const arrow =
                p.direction === "better"
                  ? (p.higherIsBetter ? "↑" : "↓")
                  : p.direction === "worse"
                    ? (p.higherIsBetter ? "↓" : "↑")
                    : "→";

              // Bar width: show relative change
              const barPercent = Math.min(Math.abs(p.delta), 60);

              return (
                <div key={p.label} className="p-4 rounded-xl border border-slate-200 bg-white">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="text-[10px] text-slate-400 font-medium mb-0.5">{p.label}</div>
                      <div className="text-xl font-bold text-slate-800">
                        {formatValue(p.projected, p.format)}
                      </div>
                    </div>
                    <div className={`px-2 py-1 rounded-md border text-[10px] font-mono font-semibold ${changeBg} ${changeColor}`}>
                      {arrow} {Math.abs(p.delta).toFixed(1)}%
                    </div>
                  </div>

                  {/* Baseline comparison */}
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] text-slate-400">Baseline:</span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {formatValue(p.baseline, p.format)}
                    </span>
                  </div>

                  {/* Visual bar */}
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ease-out ${
                        p.direction === "better"
                          ? "bg-emerald-400"
                          : p.direction === "worse"
                            ? "bg-red-400"
                            : "bg-slate-300"
                      }`}
                      style={{ width: `${Math.max(barPercent, 2)}%` }}
                    />
                  </div>
                  <div className="text-[9px] text-slate-400 mt-1.5">{p.description}</div>
                </div>
              );
            })}
          </div>

          {/* Scenario narrative */}
          <div className="mt-5 p-4 rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-xs font-semibold text-slate-700">Scenario Analysis</span>
            </div>
            {activeLeverCount === 0 ? (
              <p className="text-xs text-slate-500 leading-relaxed">
                <span className="font-semibold text-slate-700">Status Quo:</span> Without new policy interventions,
                Singapore's 3:1 AI talent gap persists, SME adoption remains below 15%, and annual retrenchments
                continue at ~14,400 workers. Goldman Sachs evidence suggests that each displaced worker faces
                ~10pp lower earnings growth over 10 years — a cumulative economic cost that compounds annually.
                {macroCondition === "recession" && (
                  <span className="text-red-600 font-medium"> Under recession conditions, retrenchments could spike 45% while retraining capacity drops 30%, creating a compounding crisis.</span>
                )}
              </p>
            ) : activeLeverCount <= 2 ? (
              <p className="text-xs text-slate-500 leading-relaxed">
                <span className="font-semibold text-slate-700">Partial Intervention:</span> Activating {activeLeverCount} lever{activeLeverCount > 1 ? "s" : ""} produces
                measurable improvement but leaves significant gaps. The most impactful combination is AI Literacy + Retraining Tax Credit,
                which addresses both the supply side (more trained workers) and the demand side (economic incentive to retrain rather than retrench).
                {macroCondition === "recession" && (
                  <span className="text-red-600 font-medium"> However, recession conditions partially offset these gains — making pre-emptive implementation critical.</span>
                )}
              </p>
            ) : activeLeverCount <= 4 ? (
              <p className="text-xs text-slate-500 leading-relaxed">
                <span className="font-semibold text-slate-700">Substantial Package:</span> With {activeLeverCount} levers active,
                the model projects meaningful reductions in retrenchments and the talent gap, with significant gains in SME adoption
                and workforce AI literacy. The combination creates reinforcing effects — polytechnic COIs feed trained workers into
                sectors guided by workforce transition plans, while the tax credit incentivises firms to absorb them.
                {macroCondition === "recession" && (
                  <span className="text-red-600 font-medium"> Even under recession conditions, this package substantially cushions the workforce impact.</span>
                )}
              </p>
            ) : (
              <p className="text-xs text-slate-500 leading-relaxed">
                <span className="font-semibold text-slate-700">Full Package:</span> All six levers create a comprehensive
                ecosystem: universal AI literacy feeds into sector-specific training pathways, supported by polytechnic COIs
                and incentivised by the retraining tax credit. Contract worker protections prevent a two-tier displacement
                outcome, while SSOC updates ensure the new AI-augmented work is visible and fairly compensated.
                {macroCondition === "expansion" && (
                  <span className="text-emerald-700 font-medium"> Under expansion conditions, this package accelerates Singapore's position as a global AI talent hub.</span>
                )}
                {macroCondition === "recession" && (
                  <span className="text-red-600 font-medium"> Under recession conditions, the full package is essential — Goldman Sachs data shows displacement costs amplify significantly during downturns, making proactive investment the most cost-effective strategy.</span>
                )}
              </p>
            )}
          </div>

          {/* Methodology note */}
          <button
            onClick={() => setShowMethodology(!showMethodology)}
            className="mt-3 flex items-center gap-1.5 text-[10px] text-slate-400 hover:text-slate-600 transition-colors"
          >
            <Info className="w-3 h-3" />
            <span>How this model works</span>
            {showMethodology ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {showMethodology && (
            <div className="mt-2 p-4 rounded-xl border border-slate-200 bg-slate-50">
              <p className="text-[11px] text-slate-500 leading-relaxed mb-2">
                This is a <span className="font-semibold">directional scenario model</span>, not a precise forecast.
                Each policy lever has estimated effect sizes derived from the evidence presented in Sections 1–6:
                MOM retrenchment data, LinkedIn talent gap analysis, SkillsFuture programme outcomes, and Goldman Sachs
                displacement research.
              </p>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-2">
                <span className="font-semibold">Lever effects are additive</span> with diminishing returns (capped at 70% total change).
                Macro-economic conditions apply as multipliers after lever effects. The model assumes a 3-year implementation horizon.
              </p>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                <span className="font-semibold">Limitations:</span> The model does not account for interaction effects between
                specific lever combinations, implementation quality variance, or external shocks beyond the three macro conditions.
                It is designed to illustrate relative policy impact, not to produce budget-grade projections.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
