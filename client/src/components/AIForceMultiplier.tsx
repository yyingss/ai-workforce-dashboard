/**
 * AI as Force Multiplier — Two-panel research section
 * Design: Dark Intelligence Dashboard — Aptos / Plus Jakarta Sans + JetBrains Mono
 *
 * Panel 1: AI-Augmented Workflows (8 workflow domains with productivity evidence)
 * Panel 2: High-Leverage Upskilling Targets (5 worker groups with impact analysis)
 *
 * NOTE: "Newly Created AI Roles" has been consolidated into WorkforceTransformation
 * to avoid duplication. This section focuses on augmentation + upskilling ROI.
 */

import { useState, useEffect } from "react";
import {
  Code2, BarChart3, PenLine, Headphones, Scale, Heart, Target, BookOpen,
  Zap, TrendingUp, Users, ArrowRight, Layers, Brain, ChevronDown, ChevronUp,
  Sparkles, Award
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface WorkflowCategory {
  category: string;
  ai_tool_examples: string[];
  productivity_gain: string;
  evidence: string;
  mechanism: string;
  scope_expansion: string;
  sg_workers_affected: number;
  icon: string;
}

interface LeverageGroup {
  group_name: string;
  sg_employment: number;
  current_avg_score: number;
  current_role_examples: string[];
  ai_upskill_target_roles: string[];
  leverage_ratio: string;
  rationale: string;
  key_ai_skills: string[];
  expected_wage_uplift: string;
  transition_timeline: string;
  sg_programme: string;
  sg_programmes_list?: { name: string; detail: string }[];
  workers_impacted: number;
  difficulty: string;
}

interface ForceMultiplierData {
  workflow_categories: WorkflowCategory[];
  new_ai_roles: { role: string }[];
  leverage_groups: LeverageGroup[];
  summary: {
    total_workers_impacted: number;
    pct_of_workforce: number;
    workflow_categories_count: number;
    new_roles_count: number;
    leverage_groups_count: number;
  };
}

// ─── Icon map ─────────────────────────────────────────────────────────────────
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  code: Code2, chart: BarChart3, pen: PenLine, headset: Headphones,
  scale: Scale, heart: Heart, target: Target, book: BookOpen,
};

function fmt(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
}

// Leverage level order: EXTREME > VERY HIGH > HIGH > MODERATE
const LEVERAGE_ORDER: Record<string, number> = { EXTREME: 0, "VERY HIGH": 1, HIGH: 2, MODERATE: 3 };

const leverageColor: Record<string, string> = {
  EXTREME: "text-red-400",
  "VERY HIGH": "text-orange-400",
  HIGH: "text-amber-400",
  MODERATE: "text-teal-400",
};
const leverageDot: Record<string, string> = {
  EXTREME: "bg-red-400",
  "VERY HIGH": "bg-orange-400",
  HIGH: "bg-amber-400",
  MODERATE: "bg-teal-400",
};
const leverageBg: Record<string, string> = {
  EXTREME: "bg-red-400/10 border-red-400/30",
  "VERY HIGH": "bg-orange-400/10 border-orange-400/30",
  HIGH: "bg-amber-400/10 border-amber-400/30",
  MODERATE: "bg-teal-400/10 border-teal-400/30",
};

// ─── Workflow detail panel ────────────────────────────────────────────────────
function WorkflowDetail({ wf }: { wf: WorkflowCategory }) {
  return (
    <div className="space-y-5">
      {/* Productivity gain badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-sky-100 border border-sky-200">
        <TrendingUp className="w-3.5 h-3.5 text-sky-400" />
        <span className="text-sky-700 font-mono text-sm font-semibold">{wf.productivity_gain}</span>
      </div>

      {/* Evidence */}
      <blockquote className="border-l-2 border-sky-500/40 pl-4">
        <p className="text-slate-500 text-sm italic leading-relaxed">"{wf.evidence}"</p>
      </blockquote>

      {/* Mechanism */}
      <div>
        <div className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 font-mono">How It Works</div>
        <p className="text-slate-600 text-sm leading-relaxed">{wf.mechanism}</p>
      </div>

      {/* Scope expansion */}
      <div className="p-3 rounded-lg bg-amber-500/8 border border-amber-200">
        <div className="text-xs text-amber-400/70 uppercase tracking-wider mb-1.5 font-mono flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> Scope Expansion
        </div>
        <p className="text-slate-900/65 text-sm leading-relaxed">{wf.scope_expansion}</p>
      </div>

      {/* AI tools */}
      <div>
        <div className="text-xs text-slate-400 uppercase tracking-wider mb-2 font-mono">Key AI Tools</div>
        <div className="flex flex-wrap gap-1.5">
          {wf.ai_tool_examples.map((t, i) => (
            <span key={i} className="text-xs px-2.5 py-1 rounded-full border border-sky-400/20 bg-sky-400/8 text-sky-700">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Workers affected */}
      <div className="flex items-center justify-between pt-2 border-t border-slate-200">
        <span className="text-xs text-slate-400 font-mono">SG Workers Affected</span>
        <span className="text-lg font-bold font-mono text-slate-900">{fmt(wf.sg_workers_affected)}</span>
      </div>
    </div>
  );
}

// ─── Leverage group card ──────────────────────────────────────────────────────
function LeverageGroupCard({ group, rank }: { group: LeverageGroup; rank: number }) {
  const [open, setOpen] = useState(rank === 0);
  const ratio = group.leverage_ratio;
  const colorClass = leverageColor[ratio] || "text-slate-900";
  const bgClass = leverageBg[ratio] || "bg-slate-100 border-slate-200";

  return (
    <div className={`rounded-xl border ${bgClass} overflow-hidden`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-4 text-left hover:bg-white transition-colors"
      >
        <div className="w-7 h-7 rounded-full bg-slate-200 flex items-center justify-center shrink-0">
          <span className="text-xs font-mono font-bold text-slate-500">#{rank + 1}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-slate-900">{group.group_name.split("—")[0].trim()}</span>
            <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${colorClass} bg-current/10`}>
              {ratio} LEVERAGE
            </span>
          </div>
          <div className="flex items-center gap-3 mt-0.5 text-xs text-slate-400 flex-wrap">
            <span>{fmt(group.workers_impacted)} workers</span>
            <span>·</span>
            <span>{group.expected_wage_uplift} wage uplift</span>
            <span>·</span>
            <span>{group.transition_timeline}</span>
          </div>
        </div>
        <div className="shrink-0">
          {open ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-4 border-t border-slate-200 pt-4">
          <p className="text-sm text-slate-500 leading-relaxed">{group.rationale}</p>

          {/* Before / After roles */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-xs text-slate-400 uppercase tracking-wider mb-2 font-mono">Current Roles</div>
              <div className="space-y-1">
                {group.current_role_examples.slice(0, 3).map((r, i) => (
                  <div key={i} className="text-sm text-slate-500 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-slate-500 shrink-0" />
                    {r}
                  </div>
                ))}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-teal-50 border border-teal-200">
              <div className="text-xs text-teal-400/70 uppercase tracking-wider mb-2 font-mono flex items-center gap-1">
                <ArrowRight className="w-3 h-3" /> After AI Upskilling
              </div>
              <div className="space-y-1">
                {group.ai_upskill_target_roles.slice(0, 3).map((r, i) => (
                  <div key={i} className="text-sm text-slate-600 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-teal-400/50 shrink-0" />
                    {r}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills */}
          <div>
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-2 font-mono">AI Skills to Develop</div>
            <div className="flex flex-wrap gap-1.5">
              {group.key_ai_skills.map((s, i) => (
                <span key={i} className="text-xs px-2.5 py-1 rounded-full border border-sky-400/25 bg-sky-400/8 text-sky-700">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Programme */}
          <div className="p-3 rounded-lg bg-white border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs text-slate-400 uppercase tracking-wider font-mono">Singapore Support Programmes</div>
              <div className="text-right">
                <span className="text-xs text-slate-400">Workers: </span>
                <span className="text-sm font-bold font-mono text-slate-900">{fmt(group.workers_impacted)}</span>
              </div>
            </div>
            {group.sg_programmes_list && group.sg_programmes_list.length > 0 ? (
              <div className="space-y-1.5">
                {group.sg_programmes_list.map((p, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs">
                    <span className="text-teal-400 mt-0.5 flex-shrink-0">▸</span>
                    <div>
                      <span className="text-slate-700 font-semibold">{p.name}</span>
                      <span className="text-slate-400 ml-1">— {p.detail.includes('(') ? p.detail.split('(')[1]?.replace(')', '') : p.detail.split('—')[1]?.trim() || ''}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-slate-500 text-sm">{group.sg_programme}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Tab navigation ───────────────────────────────────────────────────────────
const TABS = [
  { id: "workflows", label: "AI-Augmented Workflows", icon: Layers, desc: "8 workflow domains transformed by AI" },
  { id: "leverage", label: "Upskilling Leverage Groups", icon: Brain, desc: "525K workers with high ROI" },
];

// ─── Main component ───────────────────────────────────────────────────────────
export default function AIForceMultiplier() {
  const [data, setData] = useState<ForceMultiplierData | null>(null);
  const [activeTab, setActiveTab] = useState("workflows");
  const [activeWorkflow, setActiveWorkflow] = useState(0);

  useEffect(() => {
    fetch("/ai_force_multiplier.json")
      .then((r) => r.json())
      .then(setData)
      .catch(console.error);
  }, []);

  if (!data) {
    return (
      <section id="ai-force-multiplier" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center py-20 text-slate-400">
          <div className="w-8 h-8 border-2 border-slate-300 border-t-white/60 rounded-full animate-spin mx-auto mb-4" />
          Loading…
        </div>
      </section>
    );
  }

  return (
    <section id="ai-force-multiplier" className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-2 font-mono">AI as a Force Multiplier</p>
        <h2
          className="text-2xl md:text-3xl font-bold text-slate-900 mb-3"
          style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}
        >
          Beyond Displacement — How AI Augments Work
        </h2>
        <p className="text-slate-500 max-w-2xl text-sm leading-relaxed">
          AI is reshaping work by augmenting existing workflows and enabling workers to dramatically expand
          their job scope. The groups below represent the highest return on AI upskilling investment —
          where a 1–6 month programme produces disproportionate gains in productivity, scope, and wages.
        </p>
      </div>

      {/* Summary KPIs — compact row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {[
          { label: "Workflow Domains Augmented", value: `${data.summary.workflow_categories_count}`, color: "text-sky-400" },
          { label: "High-Leverage Worker Groups", value: `${data.summary.leverage_groups_count}`, color: "text-amber-400" },
          { label: "Workers with High Leverage", value: `${Math.round(data.summary.total_workers_impacted / 1000)}K`, color: "text-orange-400" },
          { label: "Avg Wage Uplift Potential", value: "25–45%", color: "text-emerald-400" },
        ].map((kpi, i) => (
          <div key={i} className="p-3 rounded-lg border border-slate-200 bg-white text-center">
            <div className={`text-2xl font-bold font-mono mb-0.5 ${kpi.color}`}>{kpi.value}</div>
            <div className="text-xs text-slate-400">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Tab navigation */}
      <div className="flex gap-2 mb-6 border-b border-slate-200 pb-4">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-slate-100 text-slate-900 border border-slate-300"
                  : "text-slate-400 hover:text-slate-500 hover:bg-slate-100 border border-transparent"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ── Panel 1: Workflows ── */}
      {activeTab === "workflows" && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left: list */}
          <div className="lg:col-span-2 space-y-1.5">
            {data.workflow_categories.map((wf, i) => {
              const Icon = iconMap[wf.icon] || Zap;
              return (
                <button
                  key={i}
                  onClick={() => setActiveWorkflow(i)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all ${
                    activeWorkflow === i
                      ? "bg-sky-500/12 border border-sky-500/25 text-slate-900"
                      : "text-slate-500 hover:text-slate-600 hover:bg-slate-100 border border-transparent"
                  }`}
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                    activeWorkflow === i ? "bg-sky-500/20" : "bg-slate-100"
                  }`}>
                    <Icon className={`w-3.5 h-3.5 ${activeWorkflow === i ? "text-sky-400" : "text-slate-400"}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{wf.category}</div>
                    <div className="text-xs text-slate-400 font-mono mt-0.5">{fmt(wf.sg_workers_affected)} workers</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: detail */}
          <div className="lg:col-span-3 p-5 rounded-xl border border-slate-200 bg-white">
            {(() => {
              const wf = data.workflow_categories[activeWorkflow];
              const Icon = iconMap[wf.icon] || Zap;
              return (
                <>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/25 flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5 text-sky-400" />
                    </div>
                    <div>
                      <h3 className="text-slate-900 font-bold text-base" style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}>
                        {wf.category}
                      </h3>
                      <div className="text-sky-400 font-mono text-xs font-bold">{wf.productivity_gain}</div>
                    </div>
                  </div>
                  <WorkflowDetail wf={wf} />
                </>
              );
            })()}
          </div>
        </div>
      )}

      {/* ── Panel 2: Leverage Groups ── */}
      {activeTab === "leverage" && (
        <div>
          <div className="mb-5 p-4 rounded-xl bg-amber-500/8 border border-amber-200">
            <p className="text-slate-500 text-sm leading-relaxed">
              Not all workers benefit equally from AI upskilling. The groups below represent the
              <span className="text-amber-400 font-semibold"> highest return on investment</span> — where
              a relatively short AI training programme (1–6 months) produces a disproportionate jump
              in job scope, productivity, and wages. Workers who already operate in digital environments
              gain the most from AI augmentation.
            </p>
          </div>

          {/* Stacked bar showing group breakdown */}
          <div className="mb-5 p-4 rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
              <span className="text-xs text-slate-400">Total High-Leverage Workers</span>
              <span className="text-lg font-bold font-mono text-slate-900">
                {Math.round(data.summary.total_workers_impacted / 1000)}K
                <span className="text-sm text-slate-400 ml-2">({data.summary.pct_of_workforce}% of workforce)</span>
              </span>
            </div>
            <div className="flex h-2 rounded-full overflow-hidden gap-px">
              {[...data.leverage_groups]
                .sort((a, b) => (LEVERAGE_ORDER[a.leverage_ratio] ?? 99) - (LEVERAGE_ORDER[b.leverage_ratio] ?? 99))
                .map((g) => {
                  const dotColor = leverageDot[g.leverage_ratio] || "bg-slate-500";
                  const pct = (g.workers_impacted / data.summary.total_workers_impacted) * 100;
                  return <div key={g.group_name} className={`${dotColor} h-full`} style={{ width: `${pct}%` }} title={`${g.group_name.split("—")[0].trim()}: ${Math.round(g.workers_impacted / 1000)}K`} />;
                })}
            </div>
            <div className="flex flex-wrap gap-3 mt-2">
              {[...data.leverage_groups]
                .sort((a, b) => (LEVERAGE_ORDER[a.leverage_ratio] ?? 99) - (LEVERAGE_ORDER[b.leverage_ratio] ?? 99))
                .map((g) => {
                  const textColor = leverageColor[g.leverage_ratio] || "text-slate-500";
                  return (
                    <span key={g.group_name} className={`text-xs ${textColor} flex items-center gap-1`}>
                      <span className="w-2 h-2 rounded-full bg-current" />
                      {g.group_name.split("—")[0].trim()} ({Math.round(g.workers_impacted / 1000)}K)
                  </span>
                );
              })}
            </div>
          </div>

          {/* Colour legend */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mb-3 px-1">
            <span className="text-[11px] text-slate-400 uppercase tracking-widest font-mono">Leverage Level:</span>
            {(["EXTREME", "VERY HIGH", "HIGH", "MODERATE"] as const).map((lvl) => (
              <span key={lvl} className="flex items-center gap-1.5 text-xs">
                <span className={`w-2.5 h-2.5 rounded-full ${leverageDot[lvl]}`} />
                <span className={leverageColor[lvl]}>{lvl}</span>
              </span>
            ))}
          </div>

          <div className="space-y-2.5">
            {[...data.leverage_groups]
              .sort((a, b) => (LEVERAGE_ORDER[a.leverage_ratio] ?? 99) - (LEVERAGE_ORDER[b.leverage_ratio] ?? 99))
              .map((group, i) => (
                <LeverageGroupCard key={group.group_name} group={group} rank={i} />
              ))}
          </div>

          {/* Policy note */}
          <div className="mt-5 p-4 rounded-xl border border-slate-200 bg-white">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-1.5 font-mono">Singapore Policy Context</div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Singapore Budget 2026 allocates support through the{" "}
              <span className="text-slate-600">Enterprise Workforce Transformation Package (EWTP)</span> —
              up to 70% of project costs (capped at $150K/company) for job redesign and AI adoption.
              The new <span className="text-slate-600">Workforce and Skills Singapore (WSSG)</span> board
              provides end-to-end career guidance, skills advisory, and job matching targeting these high-leverage groups.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
