/**
 * AI as Force Multiplier — Three-panel research section
 * Design: Dark Intelligence Dashboard — Aptos / Plus Jakarta Sans + JetBrains Mono
 *
 * Panel 1: AI-Augmented Workflows (8 workflow domains with productivity evidence)
 * Panel 2: Newly Created AI Roles (8 emerging job titles)
 * Panel 3: High-Leverage Upskilling Targets (5 worker groups with impact analysis)
 */

import { useState, useEffect } from "react";
import {
  Code2, BarChart3, PenLine, Headphones, Scale, Heart, Target, BookOpen,
  Zap, TrendingUp, Users, ArrowUpRight, Clock, Star, ChevronRight,
  Briefcase, Award, Building2, Layers, ArrowRight, Sparkles, Brain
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

interface NewAIRole {
  role: string;
  description: string;
  avg_salary_sgd: string;
  demand_growth: string;
  feeder_roles: string[];
  key_skills: string[];
  sg_context: string;
  ssoc_code: string;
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
  workers_impacted: number;
  difficulty: string;
}

interface ForceMultiplierData {
  workflow_categories: WorkflowCategory[];
  new_ai_roles: NewAIRole[];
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

// ─── Helpers ──────────────────────────────────────────────────────────────────
function fmt(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
}

const leverageColor: Record<string, string> = {
  EXTREME: "text-red-400",
  "VERY HIGH": "text-orange-400",
  HIGH: "text-amber-400",
  MODERATE: "text-teal-400",
};
const leverageBg: Record<string, string> = {
  EXTREME: "bg-red-400/10 border-red-400/25",
  "VERY HIGH": "bg-orange-400/10 border-orange-400/25",
  HIGH: "bg-amber-400/10 border-amber-400/25",
  MODERATE: "bg-teal-400/10 border-teal-400/25",
};
const difficultyColor: Record<string, string> = {
  Easy: "text-emerald-400",
  Moderate: "text-amber-400",
  Challenging: "text-orange-400",
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function WorkflowCard({ wf, active, onClick }: { wf: WorkflowCategory; active: boolean; onClick: () => void }) {
  const Icon = iconMap[wf.icon] || Zap;
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-xl border transition-all ${
        active
          ? "border-sky-500/50 bg-sky-500/8"
          : "border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`shrink-0 w-9 h-9 rounded-lg flex items-center justify-center ${active ? "bg-sky-500/20" : "bg-white/5"}`}>
          <Icon className={`w-4 h-4 ${active ? "text-sky-400" : "text-white/40"}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className={`text-sm font-semibold leading-snug ${active ? "text-white" : "text-white/70"}`}>
            {wf.category}
          </div>
          <div className="text-xs text-white/35 mt-0.5 font-mono">{fmt(wf.sg_workers_affected)} SG workers</div>
        </div>
        <div className={`shrink-0 text-xs font-bold font-mono px-2 py-0.5 rounded max-w-[90px] text-right leading-tight ${active ? "text-sky-400 bg-sky-400/15" : "text-white/30 bg-white/5"}`}>
          {wf.productivity_gain.split(",")[0].split(";")[0].trim()}
        </div>
      </div>
    </button>
  );
}

function WorkflowDetail({ wf }: { wf: WorkflowCategory }) {
  return (
    <div className="h-full flex flex-col gap-5">
      <div>
        <div className="text-xs text-white/30 uppercase tracking-widest mb-1 font-mono">Productivity Evidence</div>
        <div className="text-white/80 text-sm leading-relaxed italic border-l-2 border-sky-500/40 pl-3">
          "{wf.evidence}"
        </div>
      </div>
      <div>
        <div className="text-xs text-white/30 uppercase tracking-widest mb-2 font-mono">How AI Augments This Work</div>
        <p className="text-white/65 text-sm leading-relaxed">{wf.mechanism}</p>
      </div>
      <div className="p-4 rounded-xl bg-gradient-to-br from-sky-500/8 to-teal-500/5 border border-sky-500/15">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span className="text-xs text-sky-400 uppercase tracking-wider font-mono">Scope Expansion</span>
        </div>
        <p className="text-white/80 text-sm leading-relaxed">{wf.scope_expansion}</p>
      </div>
      <div>
        <div className="text-xs text-white/30 uppercase tracking-widest mb-2 font-mono">AI Tools</div>
        <div className="flex flex-wrap gap-2">
          {wf.ai_tool_examples.map((t, i) => (
            <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/55">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="mt-auto pt-3 border-t border-white/8 flex items-center justify-between">
        <span className="text-xs text-white/30">Singapore workers affected</span>
        <span className="text-lg font-bold font-mono text-white">{fmt(wf.sg_workers_affected)}</span>
      </div>
    </div>
  );
}

function RoleCard({ role }: { role: NewAIRole }) {
  const [expanded, setExpanded] = useState(false);
  const growthNum = parseInt(role.demand_growth.replace(/[^0-9]/g, ""));
  const growthColor = growthNum >= 300 ? "text-red-400" : growthNum >= 200 ? "text-orange-400" : "text-amber-400";

  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.02] overflow-hidden hover:border-white/15 transition-colors">
      <button className="w-full text-left p-5" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h4 className="text-white font-semibold text-base">{role.role}</h4>
              <span className={`text-xs font-bold font-mono ${growthColor}`}>{role.demand_growth.split(" ")[0]}</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">{role.description}</p>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-xs text-white/30 mb-0.5">Salary</div>
            <div className="text-sm font-mono font-semibold text-emerald-400">{role.avg_salary_sgd.split("–")[0]}+</div>
          </div>
        </div>

        {/* Feeder roles */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          <span className="text-xs text-white/25">From:</span>
          {role.feeder_roles.slice(0, 3).map((r, i) => (
            <span key={i} className="text-xs px-2 py-0.5 rounded bg-white/5 border border-white/8 text-white/45">
              {r}
            </span>
          ))}
          {role.feeder_roles.length > 3 && (
            <span className="text-xs text-white/25">+{role.feeder_roles.length - 3} more</span>
          )}
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 border-t border-white/5 pt-4 space-y-4">
          <div>
            <div className="text-xs text-white/30 uppercase tracking-wider mb-2 font-mono">Key Skills</div>
            <div className="flex flex-wrap gap-1.5">
              {role.key_skills.map((s, i) => (
                <span key={i} className="text-xs px-2.5 py-1 rounded-full border border-teal-400/25 bg-teal-400/8 text-teal-300">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/8">
            <div className="text-xs text-white/30 uppercase tracking-wider mb-1.5 font-mono flex items-center gap-1.5">
              <Building2 className="w-3 h-3" /> Singapore Context
            </div>
            <p className="text-white/55 text-sm">{role.sg_context}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function LeverageGroupCard({ group, rank }: { group: LeverageGroup; rank: number }) {
  const [expanded, setExpanded] = useState(rank === 0);
  const lc = leverageColor[group.leverage_ratio] || "text-white/50";
  const lb = leverageBg[group.leverage_ratio] || "bg-white/5 border-white/10";
  const dc = difficultyColor[group.difficulty] || "text-white/50";

  // Score bar
  const scoreWidth = (group.current_avg_score / 10) * 100;
  const scoreColor = group.current_avg_score >= 7 ? "#ef4444" : group.current_avg_score >= 5 ? "#f59e0b" : "#14b8a6";

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden">
      <button className="w-full text-left p-5" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-start gap-4">
          {/* Rank */}
          <div className="shrink-0 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center font-mono text-sm text-white/30">
            {rank + 1}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 flex-wrap mb-2">
              <h4 className="text-white font-bold text-base leading-snug">{group.group_name}</h4>
              <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded border ${lb} ${lc}`}>
                {group.leverage_ratio} LEVERAGE
              </span>
            </div>

            {/* Stats row */}
            <div className="flex items-center gap-4 flex-wrap text-xs mb-3">
              <span className="flex items-center gap-1 text-white/40">
                <Users className="w-3 h-3" />
                {(group.sg_employment / 1000).toFixed(0)}K employed
              </span>
              <span className="flex items-center gap-1 text-white/40">
                <TrendingUp className="w-3 h-3" />
                {group.expected_wage_uplift} wage uplift
              </span>
              <span className={`flex items-center gap-1 ${dc}`}>
                <Clock className="w-3 h-3" />
                {group.transition_timeline}
              </span>
            </div>

            {/* AI Exposure score bar */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-white/25 w-20 shrink-0">AI Exposure</span>
              <div className="flex-1 h-1.5 rounded-full bg-white/8">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${scoreWidth}%`, backgroundColor: scoreColor }}
                />
              </div>
              <span className="text-xs font-mono text-white/40 w-8 text-right">{group.current_avg_score}/10</span>
            </div>
          </div>
        </div>
      </button>

      {expanded && (
        <div className="px-5 pb-5 border-t border-white/5 pt-4 space-y-4">
          {/* Rationale */}
          <p className="text-white/60 text-sm leading-relaxed">{group.rationale}</p>

          {/* Current → Target roles */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-white/[0.02] border border-white/8">
              <div className="text-xs text-white/30 uppercase tracking-wider mb-2 font-mono">Current Roles</div>
              <div className="space-y-1">
                {group.current_role_examples.slice(0, 3).map((r, i) => (
                  <div key={i} className="text-sm text-white/55 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-white/20 shrink-0" />
                    {r}
                  </div>
                ))}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-gradient-to-br from-teal-500/8 to-sky-500/5 border border-teal-500/15">
              <div className="text-xs text-teal-400/70 uppercase tracking-wider mb-2 font-mono flex items-center gap-1">
                <ArrowRight className="w-3 h-3" /> After AI Upskilling
              </div>
              <div className="space-y-1">
                {group.ai_upskill_target_roles.slice(0, 3).map((r, i) => (
                  <div key={i} className="text-sm text-white/70 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-teal-400/50 shrink-0" />
                    {r}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Skills needed */}
          <div>
            <div className="text-xs text-white/30 uppercase tracking-wider mb-2 font-mono">AI Skills to Develop</div>
            <div className="flex flex-wrap gap-1.5">
              {group.key_ai_skills.map((s, i) => (
                <span key={i} className="text-xs px-2.5 py-1 rounded-full border border-sky-400/25 bg-sky-400/8 text-sky-300">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Programme + impact */}
          <div className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/8 flex-wrap">
            <div className="flex-1 min-w-0">
              <div className="text-xs text-white/30 uppercase tracking-wider mb-1 font-mono">SG Training Programme</div>
              <p className="text-white/60 text-sm">{group.sg_programme}</p>
            </div>
            <div className="text-right shrink-0">
              <div className="text-xs text-white/30 mb-0.5">Workers Impacted</div>
              <div className="text-xl font-bold font-mono text-white">{(group.workers_impacted / 1000).toFixed(0)}K</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Tab navigation ───────────────────────────────────────────────────────────
const TABS = [
  { id: "workflows", label: "AI-Augmented Workflows", icon: Layers, desc: "8 workflow domains transformed by AI" },
  { id: "roles", label: "Newly Created AI Roles", icon: Briefcase, desc: "8 emerging job titles" },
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
        <div className="text-center py-20 text-white/30">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white/60 rounded-full animate-spin mx-auto mb-4" />
          Loading AI force multiplier data…
        </div>
      </section>
    );
  }

  return (
    <section id="ai-force-multiplier" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.2em] text-white/30 mb-3 font-mono">RESEARCH INSIGHT</p>
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}
        >
          AI as a Force Multiplier
        </h2>
        <p className="text-white/50 max-w-2xl mx-auto text-base leading-relaxed">
          Beyond displacement — how AI augments workflows, creates entirely new roles, and enables workers
          to dramatically expand their job scope and career outcomes with targeted upskilling.
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Workflow Domains Augmented", value: "8", sub: "by AI tools", color: "text-sky-400" },
          { label: "New AI Job Titles", value: "8+", sub: "emerging roles", color: "text-teal-400" },
          { label: "Workers with High Leverage", value: "525K", sub: "22% of workforce", color: "text-amber-400" },
          { label: "Avg Wage Uplift Potential", value: "25–45%", sub: "after AI upskilling", color: "text-emerald-400" },
        ].map((kpi, i) => (
          <div key={i} className="p-4 rounded-xl border border-white/8 bg-white/[0.02] text-center">
            <div className={`text-2xl font-bold font-mono mb-1 ${kpi.color}`}>{kpi.value}</div>
            <div className="text-xs text-white/60 font-medium">{kpi.label}</div>
            <div className="text-xs text-white/30 mt-0.5">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Tab navigation */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-white/10 text-white border border-white/20"
                  : "text-white/40 hover:text-white/60 hover:bg-white/5 border border-transparent"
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
          <div className="lg:col-span-2 space-y-2">
            {data.workflow_categories.map((wf, i) => (
              <WorkflowCard
                key={i}
                wf={wf}
                active={activeWorkflow === i}
                onClick={() => setActiveWorkflow(i)}
              />
            ))}
          </div>

          {/* Right: detail */}
          <div className="lg:col-span-3 p-6 rounded-xl border border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3 mb-6">
              {(() => {
                const wf = data.workflow_categories[activeWorkflow];
                const Icon = iconMap[wf.icon] || Zap;
                return (
                  <>
                    <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-500/25 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-sky-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg" style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}>
                        {wf.category}
                      </h3>
                      <div className="text-sky-400 font-mono text-sm font-bold">{wf.productivity_gain}</div>
                    </div>
                  </>
                );
              })()}
            </div>
            <WorkflowDetail wf={data.workflow_categories[activeWorkflow]} />
          </div>
        </div>
      )}

      {/* ── Panel 2: New AI Roles ── */}
      {activeTab === "roles" && (
        <div>
          <div className="mb-5 p-4 rounded-xl bg-gradient-to-r from-teal-500/8 to-sky-500/5 border border-teal-500/15">
            <p className="text-white/60 text-sm leading-relaxed">
              <span className="text-teal-400 font-semibold">AI is a net job creator</span> — while it displaces
              routine tasks, it generates entirely new roles that didn't exist 3 years ago. Singapore's position
              as a regional AI hub means these roles are growing faster here than in most markets.
              MOM's new <span className="text-white/80">ONE Pass (AI and Tech)</span> track (Jan 2027) and
              the <span className="text-white/80">Workforce and Skills Singapore</span> merger signal strong
              government commitment to building this talent pipeline.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.new_ai_roles.map((role, i) => (
              <RoleCard key={i} role={role} />
            ))}
          </div>
        </div>
      )}

      {/* ── Panel 3: Leverage Groups ── */}
      {activeTab === "leverage" && (
        <div>
          <div className="mb-5 p-4 rounded-xl bg-gradient-to-r from-amber-500/8 to-orange-500/5 border border-amber-500/15">
            <p className="text-white/60 text-sm leading-relaxed">
              Not all workers benefit equally from AI upskilling. The groups below represent the
              <span className="text-amber-400 font-semibold"> highest return on investment</span> — where
              a relatively short AI training programme (1–6 months) produces a disproportionate jump
              in job scope, productivity, and wages. The key insight: workers who already operate in
              digital environments gain the most from AI augmentation.
            </p>
          </div>

          {/* Impact summary bar */}
          <div className="mb-6 p-4 rounded-xl border border-white/8 bg-white/[0.02]">
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
              <span className="text-sm text-white/60">Total High-Leverage Workers</span>
              <span className="text-xl font-bold font-mono text-white">
                {(data.summary.total_workers_impacted / 1000).toFixed(0)}K
                <span className="text-sm text-white/30 ml-2">({data.summary.pct_of_workforce}% of workforce)</span>
              </span>
            </div>
            <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
              {data.leverage_groups.map((g, i) => {
                const colors = ["bg-red-500", "bg-orange-500", "bg-amber-500", "bg-teal-500", "bg-sky-500"];
                const pct = (g.workers_impacted / data.summary.total_workers_impacted) * 100;
                return (
                  <div
                    key={i}
                    className={`${colors[i]} h-full transition-all`}
                    style={{ width: `${pct}%` }}
                    title={`${g.group_name}: ${(g.workers_impacted / 1000).toFixed(0)}K`}
                  />
                );
              })}
            </div>
            <div className="flex flex-wrap gap-3 mt-2">
              {data.leverage_groups.map((g, i) => {
                const colors = ["text-red-400", "text-orange-400", "text-amber-400", "text-teal-400", "text-sky-400"];
                return (
                  <span key={i} className={`text-xs ${colors[i]} flex items-center gap-1`}>
                    <span className="w-2 h-2 rounded-full bg-current" />
                    {g.group_name.split("—")[0].trim()} ({(g.workers_impacted / 1000).toFixed(0)}K)
                  </span>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            {data.leverage_groups.map((group, i) => (
              <LeverageGroupCard key={i} group={group} rank={i} />
            ))}
          </div>

          {/* Policy note */}
          <div className="mt-6 p-4 rounded-xl border border-white/8 bg-white/[0.02]">
            <div className="text-xs text-white/30 uppercase tracking-wider mb-2 font-mono">Singapore Policy Context</div>
            <p className="text-white/50 text-sm leading-relaxed">
              Singapore Budget 2026 allocates support through the{" "}
              <span className="text-white/70">Enterprise Workforce Transformation Package (EWTP)</span> —
              up to 70% of project costs (capped at $150K/company) for job redesign and AI adoption.
              The new <span className="text-white/70">Workforce and Skills Singapore (WSSG)</span> board
              (merging SSG + WSG) will provide end-to-end career guidance, skills advisory, and job matching
              specifically targeting the high-leverage groups identified here.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
