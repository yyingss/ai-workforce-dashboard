/**
 * AdvancedAnalysis — Three new analytical layers for the Research Insight section
 *
 * Design: Dark Intelligence Dashboard — charcoal bg, teal/amber/crimson spectrum
 * Font: "Aptos", "Plus Jakarta Sans", sans-serif
 * Typography: Space Grotesk headers → Plus Jakarta Sans body → JetBrains Mono data
 *
 * A3 — OECD Displacement vs Productivity Dual Index (scatter plot)
 * B5 — McKinsey Automation Timeline 2025–2045 (animated timeline)
 * C7 — BCG Jagged Frontier Task Suitability (inside/outside heatmap)
 */

import { useEffect, useState } from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from "recharts";

// ─── Types ────────────────────────────────────────────────────────────────────

interface OECDEntry {
  displacement_risk: number;
  productivity_uplift: number;
  net_impact: string;
  rationale: string;
  oecd_category: string;
  displacement_tasks: string[];
  augmented_tasks: string[];
  employment_sg: number;
  avg_ai_score: number;
}

interface TimelineMilestone {
  year: number;
  event: string;
  pct: number;
}

interface TimelineEntry {
  early_wave_pct: number;
  mid_wave_pct: number;
  late_wave_pct: number;
  peak_disruption_year: number;
  wave_label: string;
  wave_color: string;
  mckinsey_sector: string;
  key_milestones: TimelineMilestone[];
}

interface FrontierTask {
  task: string;
  ai_uplift?: string;
  ai_risk?: string;
  type: string;
}

interface FrontierEntry {
  inside_frontier_pct: number;
  outside_frontier_pct: number;
  inside_tasks: FrontierTask[];
  outside_tasks: FrontierTask[];
  bcg_performance_uplift: number;
  below_avg_uplift: number;
  above_avg_uplift: number;
}

interface AdvancedData {
  metadata: { sources: string[]; occupation_groups: string[] };
  oecd_dual_index: Record<string, OECDEntry>;
  mckinsey_timeline: Record<string, TimelineEntry>;
  bcg_jagged_frontier: Record<string, FrontierEntry>;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const NET_IMPACT_COLOR: Record<string, string> = {
  "Strongly Positive": "#10b981",
  "Moderately Positive": "#34d399",
  "Slightly Positive": "#6ee7b7",
  Neutral: "#94a3b8",
  "Neutral to Slightly Positive": "#a3e635",
  "Negative — High Risk": "#ef4444",
};

const WAVE_COLOR: Record<string, string> = {
  red: "#ef4444",
  orange: "#f97316",
  amber: "#f59e0b",
  yellow: "#eab308",
  green: "#22c55e",
};

const TASK_TYPE_COLOR: Record<string, string> = {
  Writing: "#818cf8",
  Analysis: "#38bdf8",
  Research: "#34d399",
  Coding: "#a78bfa",
  Summarisation: "#60a5fa",
  Translation: "#4ade80",
  Ideation: "#f472b6",
  Physical: "#94a3b8",
  "Novel Judgment": "#f97316",
  "Emotional Intelligence": "#fb7185",
  Adaptation: "#fbbf24",
  Social: "#e879f9",
};

function fmt(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(0)}K` : n.toString();
}

// ─── Custom Scatter Tooltip ───────────────────────────────────────────────────

function ScatterTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-[#1e293b] border border-white/10 rounded-lg p-3 max-w-xs shadow-xl">
      <p className="font-semibold text-white text-sm mb-1">{d.group}</p>
      <p className="text-xs text-slate-300">
        Displacement Risk: <span className="text-red-400 font-mono">{d.x.toFixed(1)}</span>
      </p>
      <p className="text-xs text-slate-300">
        Productivity Uplift: <span className="text-emerald-400 font-mono">{d.y.toFixed(1)}</span>
      </p>
      <p
        className="text-xs mt-1 font-semibold"
        style={{ color: NET_IMPACT_COLOR[d.net_impact] || "#94a3b8" }}
      >
        {d.net_impact}
      </p>
      <p className="text-xs text-slate-400 mt-1">{d.employment_sg.toLocaleString()} workers</p>
    </div>
  );
}

// ─── A3: OECD Dual Index ──────────────────────────────────────────────────────

function OECDDualIndex({ data }: { data: Record<string, OECDEntry> }) {
  const [selected, setSelected] = useState<string>(Object.keys(data)[0]);
  const entry = data[selected];

  const scatterData = Object.entries(data).map(([group, d]) => ({
    group,
    x: d.displacement_risk,
    y: d.productivity_uplift,
    net_impact: d.net_impact,
    employment_sg: d.employment_sg,
    r: Math.sqrt(d.employment_sg / 1000) * 3,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-teal-400 bg-teal-400/10 px-2 py-0.5 rounded">OECD 2023</span>
            <span className="text-xs text-slate-500">Generative AI and the Future of Work</span>
          </div>
          <h3 className="text-lg font-bold text-white">Displacement Risk vs. Productivity Uplift</h3>
          <p className="text-sm text-slate-400 mt-1">
            The OECD separates AI impact into two distinct forces: <span className="text-red-400">displacement</span> (tasks AI replaces) and{" "}
            <span className="text-emerald-400">productivity uplift</span> (tasks AI augments). A role can face high displacement yet still benefit
            enormously from AI — the net outcome depends on which force dominates.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scatter Plot */}
        <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4">
          <p className="text-xs text-slate-500 mb-3">Bubble size = SG employment. Click a group to see details.</p>
          <ResponsiveContainer width="100%" height={320}>
            <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis
                type="number"
                dataKey="x"
                domain={[0, 10]}
                label={{ value: "Displacement Risk →", position: "insideBottom", offset: -10, fill: "#ef4444", fontSize: 11 }}
                tick={{ fill: "#64748b", fontSize: 11 }}
              />
              <YAxis
                type="number"
                dataKey="y"
                domain={[0, 10]}
                label={{ value: "Productivity Uplift →", angle: -90, position: "insideLeft", offset: 10, fill: "#10b981", fontSize: 11 }}
                tick={{ fill: "#64748b", fontSize: 11 }}
              />
              <Tooltip content={<ScatterTooltip />} />
              {/* Quadrant reference lines */}
              <ReferenceLine x={5} stroke="#334155" strokeDasharray="4 4" />
              <ReferenceLine y={5} stroke="#334155" strokeDasharray="4 4" />
              <Scatter data={scatterData} onClick={(d) => setSelected(d.group)}>
                {scatterData.map((entry) => (
                  <Cell
                    key={entry.group}
                    fill={NET_IMPACT_COLOR[entry.net_impact] || "#94a3b8"}
                    fillOpacity={selected === entry.group ? 1 : 0.5}
                    stroke={selected === entry.group ? "#fff" : "transparent"}
                    strokeWidth={2}
                  />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
          {/* Quadrant labels */}
          <div className="grid grid-cols-2 gap-2 mt-2 text-xs text-center">
            <div className="bg-slate-800/50 rounded p-1.5">
              <span className="text-slate-500">Low displacement · Low uplift</span>
              <br /><span className="text-slate-400">Stable but limited AI benefit</span>
            </div>
            <div className="bg-emerald-900/20 rounded p-1.5">
              <span className="text-emerald-400">Low displacement · High uplift</span>
              <br /><span className="text-slate-400">Best position — AI as partner</span>
            </div>
            <div className="bg-red-900/20 rounded p-1.5">
              <span className="text-red-400">High displacement · Low uplift</span>
              <br /><span className="text-slate-400">Highest risk — urgent action</span>
            </div>
            <div className="bg-amber-900/20 rounded p-1.5">
              <span className="text-amber-400">High displacement · High uplift</span>
              <br /><span className="text-slate-400">Transition required to capture gains</span>
            </div>
          </div>
        </div>

        {/* Detail Panel */}
        {entry && (
          <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4 space-y-4">
            <div>
              <h4 className="font-bold text-white text-base">{selected}</h4>
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded mt-1 inline-block"
                style={{
                  color: NET_IMPACT_COLOR[entry.net_impact],
                  backgroundColor: NET_IMPACT_COLOR[entry.net_impact] + "22",
                }}
              >
                {entry.net_impact}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-red-950/30 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold font-mono text-red-400">{entry.displacement_risk.toFixed(1)}</div>
                <div className="text-xs text-slate-400 mt-0.5">Displacement Risk</div>
              </div>
              <div className="bg-emerald-950/30 rounded-lg p-3 text-center">
                <div className="text-2xl font-bold font-mono text-emerald-400">{entry.productivity_uplift.toFixed(1)}</div>
                <div className="text-xs text-slate-400 mt-0.5">Productivity Uplift</div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{entry.rationale}</p>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs font-semibold text-red-400 mb-1.5">Tasks at Risk</p>
                <ul className="space-y-1">
                  {entry.displacement_tasks.map((t) => (
                    <li key={t} className="text-xs text-slate-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-emerald-400 mb-1.5">Tasks Augmented</p>
                <ul className="space-y-1">
                  {entry.augmented_tasks.map((t) => (
                    <li key={t} className="text-xs text-slate-400 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-white/5">
              <span>{fmt(entry.employment_sg)} SG workers</span>
              <span className="font-mono text-slate-400">{entry.oecd_category}</span>
            </div>
          </div>
        )}
      </div>

      {/* Group selector */}
      <div className="flex flex-wrap gap-2">
        {Object.keys(data).map((group) => (
          <button
            key={group}
            onClick={() => setSelected(group)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
              selected === group
                ? "border-teal-500 bg-teal-500/20 text-teal-300"
                : "border-white/10 text-slate-400 hover:border-white/30 hover:text-slate-200"
            }`}
          >
            {group}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── B5: McKinsey Automation Timeline ────────────────────────────────────────

function McKinseyTimeline({ data }: { data: Record<string, TimelineEntry> }) {
  const [selected, setSelected] = useState<string>("Clerical Support Workers");
  const entry = data[selected];
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  const urgencyOrder = Object.entries(data).sort((a, b) => a[1].peak_disruption_year - b[1].peak_disruption_year);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-mono text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">McKinsey MGI 2023</span>
          <span className="text-xs text-slate-500">The Economic Potential of Generative AI</span>
        </div>
        <h3 className="text-lg font-bold text-white">Automation Timeline 2025–2045</h3>
        <p className="text-sm text-slate-400 mt-1">
          McKinsey projects that 50–70% of work activities will be automated between 2030–2060 (midpoint 2045). Each occupation group faces a
          distinct automation wave — from <span className="text-red-400">early-wave urgent</span> roles like clerical workers to{" "}
          <span className="text-green-400">late-wave stable</span> roles in agriculture and trades.
        </p>
      </div>

      {/* Urgency overview bar */}
      <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4">
        <p className="text-xs text-slate-500 mb-3">Automation wave urgency — sorted by peak disruption year</p>
        <div className="space-y-2">
          {urgencyOrder.map(([group, d]) => (
            <button
              key={group}
              onClick={() => setSelected(group)}
              className={`w-full text-left flex items-center gap-3 p-2 rounded-lg transition-all ${
                selected === group ? "bg-white/5 ring-1 ring-white/20" : "hover:bg-white/5"
              }`}
            >
              <div className="w-24 text-right">
                <span className="text-xs font-mono" style={{ color: WAVE_COLOR[d.wave_color] }}>
                  {d.peak_disruption_year}
                </span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs text-slate-300 truncate">{group}</span>
                  <span className="text-xs font-mono text-slate-500 ml-2">{d.late_wave_pct}% by 2045</span>
                </div>
                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${d.late_wave_pct}%`,
                      backgroundColor: WAVE_COLOR[d.wave_color],
                    }}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Detail: milestone timeline */}
      {entry && (
        <div className="bg-slate-900/60 rounded-xl border border-white/5 p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h4 className="font-bold text-white">{selected}</h4>
              <span
                className="text-xs font-semibold px-2 py-0.5 rounded mt-1 inline-block"
                style={{ color: WAVE_COLOR[entry.wave_color], backgroundColor: WAVE_COLOR[entry.wave_color] + "22" }}
              >
                {entry.wave_label}
              </span>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold font-mono" style={{ color: WAVE_COLOR[entry.wave_color] }}>
                {entry.late_wave_pct}%
              </div>
              <div className="text-xs text-slate-500">automated by 2045</div>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-16 top-0 bottom-0 w-px bg-slate-700" />
            <div className="space-y-4">
              {entry.key_milestones.map((m) => (
                <div
                  key={m.year}
                  className="flex items-start gap-4 cursor-pointer"
                  onMouseEnter={() => setHoveredYear(m.year)}
                  onMouseLeave={() => setHoveredYear(null)}
                >
                  <div className="w-16 text-right flex-shrink-0">
                    <span className="text-xs font-mono text-slate-400">{m.year}</span>
                  </div>
                  <div
                    className={`w-3 h-3 rounded-full flex-shrink-0 mt-0.5 transition-all ${
                      hoveredYear === m.year ? "scale-150" : ""
                    }`}
                    style={{ backgroundColor: WAVE_COLOR[entry.wave_color] }}
                  />
                  <div className="flex-1">
                    <p className="text-xs text-slate-300">{m.event}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="h-1 bg-slate-800 rounded-full flex-1 max-w-32">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${m.pct}%`, backgroundColor: WAVE_COLOR[entry.wave_color] }}
                        />
                      </div>
                      <span className="text-xs font-mono text-slate-500">{m.pct}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-white/5 text-xs text-slate-500">
            McKinsey sector: {entry.mckinsey_sector} · Peak disruption: {entry.peak_disruption_year}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── C7: BCG Jagged Frontier ──────────────────────────────────────────────────

function BCGJaggedFrontier({ data }: { data: Record<string, FrontierEntry> }) {
  const [selected, setSelected] = useState<string>("Professionals");
  const entry = data[selected];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-mono text-violet-400 bg-violet-400/10 px-2 py-0.5 rounded">BCG / Harvard 2023</span>
          <span className="text-xs text-slate-500">Navigating the Jagged Technological Frontier</span>
        </div>
        <h3 className="text-lg font-bold text-white">Task Suitability for AI Assistance</h3>
        <p className="text-sm text-slate-400 mt-1">
          BCG's controlled experiment with 758 consultants revealed an uneven "jagged frontier" — AI dramatically improves performance on tasks
          inside the frontier (writing, analysis, coding) but <span className="text-red-400">degrades performance</span> on tasks outside it
          (novel judgment, emotional intelligence, physical work). The key is knowing which is which.
        </p>
      </div>

      {/* Overview grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-2">
        {Object.entries(data).map(([group, d]) => (
          <button
            key={group}
            onClick={() => setSelected(group)}
            className={`p-3 rounded-xl border text-left transition-all ${
              selected === group
                ? "border-violet-500 bg-violet-500/10"
                : "border-white/5 bg-slate-900/40 hover:border-white/20"
            }`}
          >
            <div className="text-xs text-slate-400 mb-2 leading-tight line-clamp-2">{group}</div>
            <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden mb-1">
              <div
                className="absolute left-0 top-0 h-full bg-violet-500 rounded-full"
                style={{ width: `${d.inside_frontier_pct}%` }}
              />
            </div>
            <div className="text-xs font-mono text-violet-400">{d.inside_frontier_pct}% inside</div>
            <div className="text-xs font-mono text-emerald-400">+{d.bcg_performance_uplift}% uplift</div>
          </button>
        ))}
      </div>

      {/* Detail */}
      {entry && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Inside frontier */}
          <div className="bg-slate-900/60 rounded-xl border border-violet-500/20 p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-violet-300">Inside the Frontier</h4>
              <span className="text-xs font-mono text-violet-400 bg-violet-400/10 px-2 py-0.5 rounded">
                {entry.inside_frontier_pct}% of tasks
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-3">AI assistance significantly improves performance on these tasks.</p>
            <div className="space-y-2">
              {entry.inside_tasks.map((t) => (
                <div key={t.task} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded flex-shrink-0"
                      style={{
                        color: TASK_TYPE_COLOR[t.type] || "#94a3b8",
                        backgroundColor: (TASK_TYPE_COLOR[t.type] || "#94a3b8") + "22",
                      }}
                    >
                      {t.type}
                    </span>
                    <span className="text-xs text-slate-300 truncate">{t.task}</span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400 flex-shrink-0">{t.ai_uplift}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-white/5 grid grid-cols-2 gap-2 text-center">
              <div>
                <div className="text-lg font-bold font-mono text-emerald-400">+{entry.below_avg_uplift}%</div>
                <div className="text-xs text-slate-500">Below-avg performers</div>
              </div>
              <div>
                <div className="text-lg font-bold font-mono text-teal-400">+{entry.above_avg_uplift}%</div>
                <div className="text-xs text-slate-500">Above-avg performers</div>
              </div>
            </div>
          </div>

          {/* Outside frontier */}
          <div className="bg-slate-900/60 rounded-xl border border-red-500/20 p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-red-300">Outside the Frontier</h4>
              <span className="text-xs font-mono text-red-400 bg-red-400/10 px-2 py-0.5 rounded">
                {entry.outside_frontier_pct}% of tasks
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-3">
              AI assistance can <span className="text-red-400">degrade performance</span> on these tasks — human judgment is essential.
            </p>
            <div className="space-y-2">
              {entry.outside_tasks.map((t) => (
                <div key={t.task} className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span
                      className="text-xs px-1.5 py-0.5 rounded flex-shrink-0"
                      style={{
                        color: TASK_TYPE_COLOR[t.type] || "#94a3b8",
                        backgroundColor: (TASK_TYPE_COLOR[t.type] || "#94a3b8") + "22",
                      }}
                    >
                      {t.type}
                    </span>
                    <span className="text-xs text-slate-300 truncate">{t.task}</span>
                  </div>
                  <span className="text-xs text-red-400 flex-shrink-0 text-right max-w-28">{t.ai_risk}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-white/5 bg-amber-950/20 rounded-lg p-2">
              <p className="text-xs text-amber-300">
                <span className="font-semibold">BCG finding:</span> Workers who over-relied on AI for outside-frontier tasks performed{" "}
                <span className="font-mono">19% worse</span> than those who worked without AI.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

const TABS = [
  { id: "oecd", label: "OECD Dual Index", badge: "A3", color: "teal" },
  { id: "mckinsey", label: "Automation Timeline", badge: "B5", color: "amber" },
  { id: "bcg", label: "Jagged Frontier", badge: "C7", color: "violet" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const TAB_COLORS: Record<string, { active: string; bg: string }> = {
  teal: { active: "text-teal-300 border-teal-500", bg: "bg-teal-500/10" },
  amber: { active: "text-amber-300 border-amber-500", bg: "bg-amber-500/10" },
  violet: { active: "text-violet-300 border-violet-500", bg: "bg-violet-500/10" },
};

export default function AdvancedAnalysis() {
  const [activeTab, setActiveTab] = useState<TabId>("oecd");
  const [data, setData] = useState<AdvancedData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/advanced_layers.json")
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!data) return null;

  return (
    <section id="advanced-analysis" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />
          <span className="text-xs font-mono text-teal-400 tracking-widest uppercase">Multi-Framework Analysis</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-teal-500/50 to-transparent" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">
          Three Lenses on AI's Impact
        </h2>
        <p className="text-slate-400 text-center mt-2 max-w-2xl mx-auto text-sm">
          Cross-referencing Singapore's SSOC occupations against three independent research frameworks — OECD, McKinsey, and BCG/Harvard — to
          triangulate a comprehensive view of AI's workforce impact.
        </p>
      </div>

      {/* Source badges */}
      <div className="flex flex-wrap justify-center gap-2 mb-8">
        {data.metadata.sources.map((s) => (
          <span key={s} className="text-xs text-slate-500 bg-slate-800/50 border border-white/5 px-3 py-1 rounded-full">
            {s}
          </span>
        ))}
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 bg-slate-900/60 rounded-xl p-1 border border-white/5 mb-8">
        {TABS.map((tab) => {
          const colors = TAB_COLORS[tab.color];
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
                isActive ? `${colors.active} ${colors.bg} border` : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span
                className={`text-xs font-mono px-1.5 py-0.5 rounded ${isActive ? "" : "bg-slate-800 text-slate-500"}`}
                style={isActive ? { color: "inherit" } : {}}
              >
                {tab.badge}
              </span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div className="bg-slate-900/30 rounded-2xl border border-white/5 p-6">
        {activeTab === "oecd" && <OECDDualIndex data={data.oecd_dual_index} />}
        {activeTab === "mckinsey" && <McKinseyTimeline data={data.mckinsey_timeline} />}
        {activeTab === "bcg" && <BCGJaggedFrontier data={data.bcg_jagged_frontier} />}
      </div>
    </section>
  );
}
