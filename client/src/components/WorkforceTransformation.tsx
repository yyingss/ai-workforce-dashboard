/**
 * WorkforceTransformation.tsx
 * Design: Dark Intelligence Dashboard — Aptos headers, JetBrains Mono data
 * Three-panel section:
 *   1. Emerging AI-Complementary Roles — skill profiles, salary, demand growth
 *   2. Job Redesign Blueprints — before/after task composition with Sankey-style bars
 *   3. Progression Pathways — step-by-step career ladder from current SG roles
 */

import { useEffect, useState } from "react";
import {
  ArrowRight, Briefcase, ChevronDown, ChevronRight, ChevronUp,
  GraduationCap, Layers, Star, TrendingUp, Users, Zap,
  Building2, Heart, Scale, Code2, BarChart3, BookOpen, Target, Headphones,
  ShieldCheck, Cpu, Stethoscope, FlaskConical, Wrench
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Skill {
  skill: string;
  type: "Technical" | "Business" | "Human";
  priority: "Critical" | "High" | "Medium";
}

interface FeederRole {
  ssoc: string;
  title: string;
  ai_score: number;
  transition_effort: string;
}

interface EmergingRole {
  id: string;
  title: string;
  category: string;
  demand_growth: string;
  sg_median_salary: string;
  sg_job_postings_growth: string;
  description: string;
  why_complementary: string;
  core_skills: Skill[];
  feeder_roles: FeederRole[];
  sg_programmes: string[];
  redesigned_from: string;
  wef_category: string;
}

interface TaskItem {
  task: string;
  pct: number;
  fate?: string;
  type?: string;
}

interface BlueprintStep {
  step: number;
  title: string;
  duration: string;
  actions: string[];
  outcome: string;
  programme: string;
}

interface JobRedesignBlueprint {
  id: string;
  original_role: string;
  ssoc: string;
  ai_score: number;
  sector: string;
  sg_employment: number;
  redesigned_role: string;
  redesign_driver: string;
  task_before: TaskItem[];
  task_after: TaskItem[];
  scope_expansion: string;
  new_skills_needed: string[];
  wage_impact: string;
  timeline_to_redesign: string;
  sg_support: string;
  deloitte_4r: string;
}

interface PathwayStep {
  step: number;
  title: string;
  duration: string;
  actions: string[];
  outcome: string;
  programme: string;
}

interface ProgressionPathway {
  id: string;
  pathway_name: string;
  from_role: string;
  from_ssoc: string;
  from_ai_score: number;
  from_median_salary: string;
  to_role: string;
  to_median_salary: string;
  to_demand_growth: string;
  skills_similarity: number;
  wage_uplift: string;
  total_timeline: string;
  sg_workers_on_path: number;
  steps: PathwayStep[];
}

interface TransformationData {
  emerging_roles: EmergingRole[];
  job_redesign_blueprints: JobRedesignBlueprint[];
  progression_pathways: ProgressionPathway[];
  summary: Record<string, string | number>;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const categoryIcon: Record<string, React.ComponentType<{ className?: string }>> = {
  "Technology": Cpu,
  "Technical": Cpu,
  "Product & Strategy": Target,
  "Organisational Design": Users,
  "Human Resources": Users,
  "Data": BarChart3,
  "Governance & Risk": ShieldCheck,
  "Finance & Banking": BarChart3,
  "Finance": BarChart3,
  "Healthcare": Stethoscope,
  "Education": BookOpen,
  "Legal": Scale,
  "Technical Operations": Wrench,
  "Manufacturing": Wrench,
  "Construction": Building2,
  "Customer & Service": Headphones,
  "Customer Service": Headphones,
  "Operations & Logistics": Building2,
  "Marketing & Media": Star,
  "Retail": Star,
  "Government & Public Sector": ShieldCheck,
  "Sustainability": Heart,
  "Transportation": Code2,
  "Food & Hospitality": Heart,
  "Social Services": Heart,
};

const skillTypeColor: Record<string, string> = {
  Technical: "bg-sky-400/15 text-sky-300 border-sky-400/25",
  Business: "bg-amber-400/15 text-amber-300 border-amber-400/25",
  Human: "bg-emerald-400/15 text-emerald-300 border-emerald-400/25",
};

const priorityDot: Record<string, string> = {
  Critical: "bg-red-400",
  High: "bg-amber-400",
  Medium: "bg-teal-400",
};

const fateColor: Record<string, string> = {
  Automated: "bg-red-500/70",
  Augmented: "bg-amber-500/70",
  Elevated: "bg-emerald-500/70",
};

const taskTypeColor: Record<string, string> = {
  New: "bg-sky-500/70",
  Elevated: "bg-emerald-500/70",
  Retained: "bg-slate-500/70",
};

function fmt(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
}

function ScoreBar({ score }: { score: number }) {
  const pct = (score / 10) * 100;
  const color = score >= 7 ? "bg-red-400" : score >= 5 ? "bg-amber-400" : "bg-teal-400";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-mono text-white/50">{score.toFixed(1)}</span>
    </div>
  );
}

// ─── Panel 1: Emerging Roles ──────────────────────────────────────────────────

function EmergingRolesPanel({ roles }: { roles: EmergingRole[] }) {
  const [selected, setSelected] = useState(roles[0]);
  const [activeTab, setActiveTab] = useState<"skills" | "feeders" | "programmes">("skills");

  const Icon = categoryIcon[selected.category] || Zap;

  return (
    <div className="flex gap-4 h-full">
      {/* Role list */}
      <div className="w-64 shrink-0 flex flex-col gap-1.5 overflow-y-auto pr-1" style={{ maxHeight: 560 }}>
        {roles.map((r) => {
          const RIcon = categoryIcon[r.category] || Zap;
          const active = r.id === selected.id;
          return (
            <button
              key={r.id}
              onClick={() => { setSelected(r); setActiveTab("skills"); }}
              className={`w-full text-left p-3 rounded-xl border transition-all ${
                active
                  ? "border-violet-500/50 bg-violet-500/8"
                  : "border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
              }`}
            >
              <div className="flex items-start gap-2.5">
                <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${active ? "bg-violet-500/20" : "bg-white/5"}`}>
                  <RIcon className={`w-3.5 h-3.5 ${active ? "text-violet-400" : "text-white/40"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-xs font-semibold leading-snug ${active ? "text-white" : "text-white/70"}`}>{r.title}</div>
                  <div className="text-[10px] text-white/35 mt-0.5 font-mono">{r.demand_growth}</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detail panel */}
      <div className="flex-1 min-w-0 rounded-2xl border border-violet-500/20 bg-violet-500/[0.04] p-5 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-violet-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-lg font-bold text-white leading-tight">{selected.title}</div>
            <div className="text-xs text-violet-300/70 mt-0.5 font-mono">{selected.category} · {selected.wef_category}</div>
          </div>
          <div className="shrink-0 text-right">
            <div className="text-xs text-white/40 font-mono">SG Salary</div>
            <div className="text-sm font-bold text-emerald-400 font-mono">{selected.sg_median_salary}</div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl bg-white/[0.03] border border-white/8 p-3">
            <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider">Demand Growth</div>
            <div className="text-sm font-bold text-emerald-400 mt-1">{selected.demand_growth}</div>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/8 p-3">
            <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider">SG Job Postings</div>
            <div className="text-sm font-bold text-sky-400 mt-1">{selected.sg_job_postings_growth}</div>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/8 p-3">
            <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider">Redesigned From</div>
            <div className="text-xs font-semibold text-white/70 mt-1 leading-tight">{selected.redesigned_from}</div>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-white/60 leading-relaxed">{selected.description}</p>

        {/* Why complementary */}
        <div className="rounded-xl bg-emerald-500/8 border border-emerald-500/20 p-3">
          <div className="text-[10px] text-emerald-400/70 font-mono uppercase tracking-wider mb-1">Why AI Cannot Replace This Role</div>
          <p className="text-xs text-emerald-200/80 leading-relaxed">{selected.why_complementary}</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 border-b border-white/8 pb-0">
          {(["skills", "feeders", "programmes"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-t-lg transition-colors capitalize ${
                activeTab === tab
                  ? "text-violet-300 border-b-2 border-violet-400 bg-violet-500/10"
                  : "text-white/40 hover:text-white/60"
              }`}
            >
              {tab === "feeders" ? "Feeder Roles" : tab === "programmes" ? "SG Programmes" : "Core Skills"}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === "skills" && (
            <div className="flex flex-wrap gap-2">
              {selected.core_skills.map((s, i) => (
                <div key={i} className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs ${skillTypeColor[s.type]}`}>
                  <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${priorityDot[s.priority]}`} />
                  {s.skill}
                </div>
              ))}
              <div className="w-full mt-2 flex gap-3 text-[10px] text-white/40">
                {["Critical", "High", "Medium"].map((p) => (
                  <span key={p} className="flex items-center gap-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${priorityDot[p]}`} />
                    {p}
                  </span>
                ))}
                {["Technical", "Business", "Human"].map((t) => (
                  <span key={t} className={`px-1.5 py-0.5 rounded border text-[10px] ${skillTypeColor[t]}`}>{t}</span>
                ))}
              </div>
            </div>
          )}

          {activeTab === "feeders" && (
            <div className="flex flex-col gap-2">
              {selected.feeder_roles.map((f, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/8">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-white/80">{f.title}</div>
                    <div className="text-xs text-white/40 font-mono mt-0.5">SSOC {f.ssoc}</div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-xs font-mono text-amber-400">AI Score: {f.ai_score}</div>
                    <div className="text-[10px] text-white/40 mt-0.5">{f.transition_effort}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "programmes" && (
            <div className="flex flex-col gap-2">
              {selected.sg_programmes.map((p, i) => (
                <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/8">
                  <GraduationCap className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-white/70">{p}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Panel 2: Job Redesign Blueprints ─────────────────────────────────────────

function JobRedesignPanel({ blueprints }: { blueprints: JobRedesignBlueprint[] }) {
  const [selected, setSelected] = useState(blueprints[0]);

  return (
    <div className="flex gap-4 h-full">
      {/* Blueprint list */}
      <div className="w-56 shrink-0 flex flex-col gap-1.5">
        {blueprints.map((b) => {
          const active = b.id === selected.id;
          return (
            <button
              key={b.id}
              onClick={() => setSelected(b)}
              className={`w-full text-left p-3 rounded-xl border transition-all ${
                active
                  ? "border-amber-500/50 bg-amber-500/8"
                  : "border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
              }`}
            >
              <div className={`text-xs font-semibold leading-snug ${active ? "text-white" : "text-white/70"}`}>{b.original_role}</div>
              <div className="flex items-center gap-1 mt-1">
                <ArrowRight className="w-2.5 h-2.5 text-amber-400" />
                <span className="text-[10px] text-amber-300/70 leading-tight">{b.redesigned_role}</span>
              </div>
              <div className="text-[10px] text-white/30 font-mono mt-1">{fmt(b.sg_employment)} SG workers</div>
            </button>
          );
        })}
      </div>

      {/* Detail */}
      <div className="flex-1 min-w-0 rounded-2xl border border-amber-500/20 bg-amber-500/[0.03] p-5 flex flex-col gap-4 overflow-y-auto" style={{ maxHeight: 560 }}>
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono text-amber-400/60 uppercase tracking-wider">Job Redesign Blueprint</span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/20 text-amber-300">{selected.deloitte_4r}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-base font-bold text-white/70 line-through decoration-red-400/50">{selected.original_role}</div>
            <ArrowRight className="w-4 h-4 text-amber-400 shrink-0" />
            <div className="text-base font-bold text-white">{selected.redesigned_role}</div>
          </div>
          <p className="text-xs text-white/50 mt-2 leading-relaxed">{selected.redesign_driver}</p>
        </div>

        {/* Task composition bars */}
        <div className="grid grid-cols-2 gap-4">
          {/* Before */}
          <div>
            <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider mb-2">Task Composition — Before</div>
            <div className="flex flex-col gap-1.5">
              {selected.task_before.map((t, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[10px] text-white/50 mb-0.5">
                    <span className="truncate mr-2">{t.task}</span>
                    <span className="font-mono shrink-0">{t.pct}%</span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden flex">
                    <div
                      className={`h-full rounded-full transition-all ${fateColor[t.fate || "Augmented"]}`}
                      style={{ width: `${t.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-2 text-[10px] text-white/40">
              {["Automated", "Augmented", "Elevated"].map((f) => (
                <span key={f} className="flex items-center gap-1">
                  <span className={`w-2 h-2 rounded-sm ${fateColor[f]}`} />
                  {f}
                </span>
              ))}
            </div>
          </div>

          {/* After */}
          <div>
            <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider mb-2">Task Composition — After</div>
            <div className="flex flex-col gap-1.5">
              {selected.task_after.map((t, i) => (
                <div key={i}>
                  <div className="flex justify-between text-[10px] text-white/50 mb-0.5">
                    <span className="truncate mr-2">{t.task}</span>
                    <span className="font-mono shrink-0">{t.pct}%</span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${taskTypeColor[t.type || "Retained"]}`}
                      style={{ width: `${t.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-2 text-[10px] text-white/40">
              {["New", "Elevated", "Retained"].map((f) => (
                <span key={f} className="flex items-center gap-1">
                  <span className={`w-2 h-2 rounded-sm ${taskTypeColor[f]}`} />
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Scope expansion */}
        <div className="rounded-xl bg-sky-500/8 border border-sky-500/20 p-3">
          <div className="text-[10px] text-sky-400/70 font-mono uppercase tracking-wider mb-1">Scope Expansion</div>
          <p className="text-xs text-sky-200/80 leading-relaxed">{selected.scope_expansion}</p>
        </div>

        {/* New skills + wage + timeline */}
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2 rounded-xl bg-white/[0.03] border border-white/8 p-3">
            <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider mb-2">New Skills Required</div>
            <div className="flex flex-wrap gap-1.5">
              {selected.new_skills_needed.map((s, i) => (
                <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/15 border border-violet-500/25 text-violet-300">{s}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="rounded-xl bg-white/[0.03] border border-white/8 p-3">
              <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider">Wage Impact</div>
              <div className="text-xs font-semibold text-emerald-400 mt-1 leading-tight">{selected.wage_impact}</div>
            </div>
            <div className="rounded-xl bg-white/[0.03] border border-white/8 p-3">
              <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider">Timeline</div>
              <div className="text-xs font-semibold text-amber-400 mt-1">{selected.timeline_to_redesign}</div>
            </div>
          </div>
        </div>

        {/* SG support */}
        <div className="flex items-start gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/8">
          <Building2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider mb-0.5">Singapore Support</div>
            <div className="text-xs text-white/60">{selected.sg_support}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Panel 3: Progression Pathways ───────────────────────────────────────────

function ProgressionPathwaysPanel({ pathways }: { pathways: ProgressionPathway[] }) {
  const [selected, setSelected] = useState(pathways[0]);
  const [expandedStep, setExpandedStep] = useState<number | null>(1);

  return (
    <div className="flex gap-4 h-full">
      {/* Pathway list */}
      <div className="w-64 shrink-0 flex flex-col gap-1.5">
        {pathways.map((p) => {
          const active = p.id === selected.id;
          return (
            <button
              key={p.id}
              onClick={() => { setSelected(p); setExpandedStep(1); }}
              className={`w-full text-left p-3 rounded-xl border transition-all ${
                active
                  ? "border-emerald-500/50 bg-emerald-500/8"
                  : "border-white/8 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
              }`}
            >
              <div className={`text-xs font-semibold leading-snug ${active ? "text-white" : "text-white/70"}`}>{p.from_role}</div>
              <div className="flex items-center gap-1 mt-0.5">
                <ArrowRight className="w-2.5 h-2.5 text-emerald-400" />
                <span className="text-[10px] text-emerald-300/70 leading-tight">{p.to_role}</span>
              </div>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-[10px] font-mono text-emerald-400">{p.wage_uplift}</span>
                <span className="text-[10px] text-white/30">·</span>
                <span className="text-[10px] text-white/40">{p.total_timeline}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Detail */}
      <div className="flex-1 min-w-0 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.03] p-5 flex flex-col gap-4 overflow-y-auto" style={{ maxHeight: 560 }}>
        {/* Header */}
        <div>
          <div className="text-[10px] font-mono text-emerald-400/60 uppercase tracking-wider mb-2">Career Progression Pathway</div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="rounded-xl bg-white/5 border border-white/10 px-3 py-2">
              <div className="text-[10px] text-white/40 font-mono">FROM</div>
              <div className="text-sm font-bold text-white/80">{selected.from_role}</div>
              <div className="text-xs text-white/40 font-mono mt-0.5">{selected.from_median_salary} · AI {selected.from_ai_score}</div>
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <ArrowRight className="w-5 h-5 text-emerald-400" />
              <span className="text-[10px] font-mono text-emerald-400">{selected.wage_uplift}</span>
            </div>
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3 py-2">
              <div className="text-[10px] text-emerald-400/60 font-mono">TO</div>
              <div className="text-sm font-bold text-white">{selected.to_role}</div>
              <div className="text-xs text-emerald-400 font-mono mt-0.5">{selected.to_median_salary} · {selected.to_demand_growth}</div>
            </div>
          </div>
        </div>

        {/* Meta stats */}
        <div className="grid grid-cols-4 gap-2">
          <div className="rounded-xl bg-white/[0.03] border border-white/8 p-2.5 text-center">
            <div className="text-[10px] text-white/40 font-mono">Timeline</div>
            <div className="text-xs font-bold text-amber-400 mt-0.5">{selected.total_timeline}</div>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/8 p-2.5 text-center">
            <div className="text-[10px] text-white/40 font-mono">Steps</div>
            <div className="text-xs font-bold text-sky-400 mt-0.5">{selected.steps.length} phases</div>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/8 p-2.5 text-center">
            <div className="text-[10px] text-white/40 font-mono">Skills Overlap</div>
            <div className="text-xs font-bold text-violet-400 mt-0.5">{Math.round(selected.skills_similarity * 100)}%</div>
          </div>
          <div className="rounded-xl bg-white/[0.03] border border-white/8 p-2.5 text-center">
            <div className="text-[10px] text-white/40 font-mono">SG Workers</div>
            <div className="text-xs font-bold text-white/70 mt-0.5">{fmt(selected.sg_workers_on_path)}</div>
          </div>
        </div>

        {/* Steps accordion */}
        <div className="flex flex-col gap-2">
          <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider">Step-by-Step Pathway</div>
          {selected.steps.map((step) => {
            const isOpen = expandedStep === step.step;
            return (
              <div
                key={step.step}
                className={`rounded-xl border transition-all ${
                  isOpen ? "border-emerald-500/30 bg-emerald-500/5" : "border-white/8 bg-white/[0.02]"
                }`}
              >
                <button
                  className="w-full flex items-center gap-3 p-3 text-left"
                  onClick={() => setExpandedStep(isOpen ? null : step.step)}
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                    isOpen ? "bg-emerald-500/30 text-emerald-300" : "bg-white/8 text-white/50"
                  }`}>
                    {step.step}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-semibold ${isOpen ? "text-white" : "text-white/70"}`}>{step.title}</div>
                    <div className="text-[10px] text-white/40 font-mono">{step.duration}</div>
                  </div>
                  <div className={`text-[10px] font-mono px-2 py-0.5 rounded-full border shrink-0 ${
                    isOpen ? "text-emerald-300 border-emerald-400/30 bg-emerald-400/10" : "text-white/30 border-white/10"
                  }`}>
                    {step.outcome}
                  </div>
                  {isOpen ? <ChevronUp className="w-3.5 h-3.5 text-white/40 shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 text-white/40 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 flex flex-col gap-3">
                    <div>
                      <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider mb-1.5">Actions</div>
                      <ul className="flex flex-col gap-1">
                        {step.actions.map((a, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-white/60">
                            <ChevronRight className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-start gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-white/8">
                      <GraduationCap className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                      <span className="text-[10px] text-white/60">{step.programme}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function WorkforceTransformation() {
  const [data, setData] = useState<TransformationData | null>(null);
  const [activePanel, setActivePanel] = useState<"roles" | "redesign" | "pathways">("roles");

  useEffect(() => {
    fetch("/workforce_transformation.json")
      .then((r) => r.json())
      .then(setData)
      .catch(console.error);
  }, []);

  if (!data) {
    return (
      <section id="workforce-transformation" className="py-20 border-t border-white/5">
        <div className="container">
          <div className="flex items-center justify-center h-48 text-white/30 text-sm font-mono">Loading transformation data…</div>
        </div>
      </section>
    );
  }

  const panels = [
    { id: "roles" as const, label: "Emerging AI Roles", icon: Zap, count: data.emerging_roles.length, color: "violet" },
    { id: "redesign" as const, label: "Job Redesign Blueprints", icon: Layers, count: data.job_redesign_blueprints.length, color: "amber" },
    { id: "pathways" as const, label: "Progression Pathways", icon: TrendingUp, count: data.progression_pathways.length, color: "emerald" },
  ];

  const colorMap: Record<string, string> = {
    violet: "border-violet-500/50 bg-violet-500/8 text-violet-300",
    amber: "border-amber-500/50 bg-amber-500/8 text-amber-300",
    emerald: "border-emerald-500/50 bg-emerald-500/8 text-emerald-300",
  };
  const colorInactive = "border-white/8 bg-white/[0.02] text-white/50 hover:border-white/15 hover:bg-white/[0.04]";

  return (
    <section id="workforce-transformation" className="py-20 border-t border-white/5">
      <div className="container">
        {/* Section header */}
        <div className="mb-10">
          <div className="text-xs font-mono text-white/30 uppercase tracking-widest mb-3">Workforce Transformation</div>
          <h2 className="text-3xl font-bold text-white mb-3">
            From Disruption to Opportunity
          </h2>
          <p className="text-white/50 max-w-3xl leading-relaxed">
            AI is not eliminating jobs wholesale — it is restructuring task composition within roles. Workers who develop AI fluency and complementary human skills will see significant wage uplift. This section maps the emerging roles, how existing jobs are being redesigned, and the step-by-step pathways to get there.
          </p>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            { label: "Emerging AI Roles", value: data.summary.total_emerging_roles, unit: "roles identified", color: "text-violet-400" },
            { label: "Job Redesign Blueprints", value: data.summary.total_blueprints, unit: "role transformations", color: "text-amber-400" },
            { label: "SG Workers on Pathways", value: "691K", unit: "workers covered", color: "text-emerald-400" },
            { label: "Avg Wage Uplift Potential", value: "47–181%", unit: "after AI upskilling", color: "text-sky-400" },
          ].map((s, i) => (
            <div key={i} className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
              <div className="text-[10px] font-mono text-white/40 uppercase tracking-wider mb-1">{s.label}</div>
              <div className={`text-2xl font-bold font-mono ${s.color}`}>{s.value}</div>
              <div className="text-[10px] text-white/30 mt-0.5">{s.unit}</div>
            </div>
          ))}
        </div>

        {/* Research grounding */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          {[
            {
              source: "McKinsey MGI (2025)",
              finding: "70%+ of today's skills remain relevant in AI-augmented work. Demand for AI fluency has grown 7× in two years.",
              color: "border-sky-500/20 bg-sky-500/[0.03]",
              label: "text-sky-400/60",
            },
            {
              source: "WEF Future of Jobs (2025)",
              finding: "39% of key job skills will change by 2030. 170M new jobs created; 92M displaced — net +78M globally.",
              color: "border-violet-500/20 bg-violet-500/[0.03]",
              label: "text-violet-400/60",
            },
            {
              source: "Singapore MOM / SkillsFuture (2026)",
              finding: "MOM Job Redesign Grant covers 70% of costs up to S$150K. 13,000+ workers targeted. NTUC CTC Grant requires measurable wage increases.",
              color: "border-emerald-500/20 bg-emerald-500/[0.03]",
              label: "text-emerald-400/60",
            },
          ].map((r, i) => (
            <div key={i} className={`rounded-xl border p-3 ${r.color}`}>
              <div className={`text-[10px] font-mono uppercase tracking-wider mb-1 ${r.label}`}>{r.source}</div>
              <p className="text-xs text-white/55 leading-relaxed">{r.finding}</p>
            </div>
          ))}
        </div>

        {/* Panel tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {panels.map((p) => {
            const Icon = p.icon;
            const active = activePanel === p.id;
            return (
              <button
                key={p.id}
                onClick={() => setActivePanel(p.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                  active ? colorMap[p.color] : colorInactive
                }`}
              >
                <Icon className="w-4 h-4" />
                {p.label}
                <span className={`text-xs font-mono px-1.5 py-0.5 rounded-full ${active ? "bg-white/10" : "bg-white/5 text-white/30"}`}>
                  {p.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Panel content */}
        <div className="min-h-[560px]">
          {activePanel === "roles" && <EmergingRolesPanel roles={data.emerging_roles} />}
          {activePanel === "redesign" && <JobRedesignPanel blueprints={data.job_redesign_blueprints} />}
          {activePanel === "pathways" && <ProgressionPathwaysPanel pathways={data.progression_pathways} />}
        </div>

        {/* Singapore Programmes Banner */}
        <div className="mt-8 p-5 rounded-2xl border border-violet-500/20 bg-violet-950/20">
          <div className="text-[10px] font-mono text-violet-400 uppercase tracking-wider mb-3">Singapore Government Support Programmes</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { name: "Mentorship Support Grant (MSG)", provider: "Enterprise Singapore", quantum: "Up to 90% funding, S$30K cap", detail: "6-month AI integration, process optimisation & workforce transformation projects for SMEs", url: "https://www.enterprisesg.gov.sg" },
              { name: "SP Centre of Innovation (COI)", provider: "Singapore Polytechnic", quantum: "Technology adoption support", detail: "Hands-on AI/automation capability building for SMEs; co-develops workforce solutions with industry", url: "https://www.sp.edu.sg/coi" },
              { name: "NYP AI Ignitor Programme", provider: "Nanyang Polytechnic", quantum: "Up to 90% grant support", detail: "AI adoption roadmap + use case development for SMEs; pairs NYP AI expertise with company needs", url: "https://www.nyp.edu.sg" },
              { name: "ASME-ITE SME@AiTE", provider: "ASME & ITE", quantum: "Free resources & workshops", detail: "AI literacy and hands-on workshops for SME owners and ITE graduates entering the workforce", url: "https://www.asme.org.sg" },
              { name: "SkillsFuture Enterprise Credit (SFEC)", provider: "SkillsFuture Singapore", quantum: "S$10,000 one-off credit", detail: "Covers Job Redesign Initiatives and Skills Framework courses; for all Singapore-registered employers", url: "https://www.skillsfuture.gov.sg/sfec" },
              { name: "Job Redesign Grant (JRG)", provider: "MOM / WSG", quantum: "Up to S$150,000", detail: "Supports businesses redesigning jobs to integrate AI tools; requires NTUC CTC wage requirements", url: "https://www.wsg.gov.sg" },
            ].map((prog) => (
              <a key={prog.name} href={prog.url} target="_blank" rel="noopener noreferrer"
                className="block p-3 rounded-xl border border-white/8 bg-white/[0.02] hover:border-violet-500/30 hover:bg-violet-950/20 transition-all group">
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <p className="text-xs font-semibold text-white/90 leading-snug group-hover:text-violet-300 transition-colors">{prog.name}</p>
                  <span className="text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                  </span>
                </div>
                <p className="text-[10px] text-white/40 mb-1.5">{prog.provider}</p>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">{prog.quantum}</span>
                <p className="text-[10px] text-white/40 mt-1.5 leading-relaxed">{prog.detail}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Deloitte 4Rs framework note */}
        <div className="mt-4 p-4 rounded-2xl border border-white/8 bg-white/[0.02]">
          <div className="text-[10px] font-mono text-white/30 uppercase tracking-wider mb-2">Deloitte "4 Rs" Job Redesign Framework</div>
          <div className="flex gap-6 flex-wrap">
            {[
              { r: "Redesign", desc: "Restructure task composition around AI capabilities" },
              { r: "Reskill", desc: "Develop new competencies for AI-augmented work" },
              { r: "Redeploy", desc: "Move workers to higher-value roles within the organisation" },
              { r: "Rebalance", desc: "Shift responsibilities between humans and AI over time" },
            ].map((item) => (
              <div key={item.r} className="flex items-start gap-2">
                <span className="text-xs font-bold text-amber-400 font-mono shrink-0">{item.r}</span>
                <span className="text-xs text-white/40">{item.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
