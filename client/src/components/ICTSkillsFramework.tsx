/**
 * ICTSkillsFramework — Updated IMDA Skills Framework for ICT
 * Shows how AI augmentation lowers skill barriers and enables
 * non-technical professionals to access ICT roles.
 *
 * Design: Professional light theme, Aptos font, matches ChangeWork section style.
 * Data: /ict_skills_framework.json (8 tracks, 33 sub-tracks, 123 roles)
 */

import { useEffect, useState, useMemo } from "react";
import {
  Brain,
  Code,
  Package,
  Shield,
  Lock,
  Server,
  Headphones,
  Megaphone,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Users,
  TrendingUp,
  Zap,
  BookOpen,
  Target,
} from "lucide-react";

/* ─── Types ─── */
interface Role {
  title: string;
  level: string;
  pre_ai_barrier: string;
  ai_tools: string[];
  post_ai_accessibility: "very_high" | "high" | "medium" | "low";
  transition_from: string[];
  remaining_gap: string;
}

interface Track {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  sub_tracks: string[];
  total_roles: number;
  accessibility_breakdown: {
    very_high: number;
    high: number;
    medium: number;
    low: number;
  };
  roles: Role[];
}

interface TransitionStory {
  persona: string;
  from_role: string;
  to_role: string;
  ai_enablers: string[];
  timeline: string;
  narrative: string;
}

interface FrameworkData {
  summary: {
    total_tracks: number;
    total_sub_tracks: number;
    total_roles: number;
    very_high_access: number;
    high_access: number;
    medium_access: number;
    low_access: number;
    pct_significantly_accessible: number;
    source: string;
    key_insight: string;
  };
  tracks: Track[];
  transition_stories: TransitionStory[];
}

/* ─── Constants ─── */
const ICON_MAP: Record<string, React.ElementType> = {
  brain: Brain,
  code: Code,
  package: Package,
  shield: Shield,
  lock: Lock,
  server: Server,
  headphones: Headphones,
  megaphone: Megaphone,
};

const ACCESS_CONFIG = {
  very_high: {
    label: "Very High",
    short: "70%+ tasks AI-accessible",
    color: "text-emerald-700",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    dot: "bg-emerald-500",
    barColor: "#059669",
  },
  high: {
    label: "High",
    short: "50–70% tasks AI-accessible",
    color: "text-teal-700",
    bg: "bg-teal-50",
    border: "border-teal-200",
    dot: "bg-teal-500",
    barColor: "#0d9488",
  },
  medium: {
    label: "Medium",
    short: "30–50% tasks AI-accessible",
    color: "text-amber-700",
    bg: "bg-amber-50",
    border: "border-amber-200",
    dot: "bg-amber-500",
    barColor: "#d97706",
  },
  low: {
    label: "Low",
    short: "Deep expertise still required",
    color: "text-slate-600",
    bg: "bg-slate-50",
    border: "border-slate-200",
    dot: "bg-slate-400",
    barColor: "#94a3b8",
  },
};

const COLOR_MAP: Record<string, {
  bg: string; border: string; text: string; lightBg: string;
  headerBg: string; headerBorder: string; accent: string;
}> = {
  violet: {
    bg: "bg-violet-50", border: "border-violet-200", text: "text-violet-700",
    lightBg: "bg-violet-50/50", headerBg: "bg-violet-100/60", headerBorder: "border-violet-200",
    accent: "text-violet-600",
  },
  blue: {
    bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700",
    lightBg: "bg-blue-50/50", headerBg: "bg-blue-100/60", headerBorder: "border-blue-200",
    accent: "text-blue-600",
  },
  emerald: {
    bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700",
    lightBg: "bg-emerald-50/50", headerBg: "bg-emerald-100/60", headerBorder: "border-emerald-200",
    accent: "text-emerald-600",
  },
  amber: {
    bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-700",
    lightBg: "bg-amber-50/50", headerBg: "bg-amber-100/60", headerBorder: "border-amber-200",
    accent: "text-amber-600",
  },
  red: {
    bg: "bg-red-50", border: "border-red-200", text: "text-red-700",
    lightBg: "bg-red-50/50", headerBg: "bg-red-100/60", headerBorder: "border-red-200",
    accent: "text-red-600",
  },
  slate: {
    bg: "bg-slate-50", border: "border-slate-200", text: "text-slate-700",
    lightBg: "bg-slate-50/50", headerBg: "bg-slate-100/60", headerBorder: "border-slate-200",
    accent: "text-slate-600",
  },
  teal: {
    bg: "bg-teal-50", border: "border-teal-200", text: "text-teal-700",
    lightBg: "bg-teal-50/50", headerBg: "bg-teal-100/60", headerBorder: "border-teal-200",
    accent: "text-teal-600",
  },
  pink: {
    bg: "bg-pink-50", border: "border-pink-200", text: "text-pink-700",
    lightBg: "bg-pink-50/50", headerBg: "bg-pink-100/60", headerBorder: "border-pink-200",
    accent: "text-pink-600",
  },
};

/* ─── View Mode Toggle ─── */
type ViewMode = "tracks" | "transitions" | "matrix";

/* ─── Sub-components ─── */

function AccessibilityBar({ breakdown, total }: { breakdown: Track["accessibility_breakdown"]; total: number }) {
  const segments = [
    { key: "very_high" as const, count: breakdown.very_high },
    { key: "high" as const, count: breakdown.high },
    { key: "medium" as const, count: breakdown.medium },
    { key: "low" as const, count: breakdown.low },
  ];

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-3 rounded-full overflow-hidden bg-slate-100 flex">
        {segments.map((seg) => {
          const pct = (seg.count / total) * 100;
          if (pct === 0) return null;
          return (
            <div
              key={seg.key}
              className="h-full transition-all duration-500"
              style={{
                width: `${pct}%`,
                backgroundColor: ACCESS_CONFIG[seg.key].barColor,
                opacity: 0.75,
              }}
              title={`${ACCESS_CONFIG[seg.key].label}: ${seg.count} roles`}
            />
          );
        })}
      </div>
      <span className="text-[10px] font-mono text-slate-400 w-8 text-right">{total}</span>
    </div>
  );
}

function RoleCard({ role, trackColor }: { role: Role; trackColor: string }) {
  const [expanded, setExpanded] = useState(false);
  const ac = ACCESS_CONFIG[role.post_ai_accessibility];
  const tc = COLOR_MAP[trackColor] || COLOR_MAP.slate;

  return (
    <div className={`rounded-lg border ${ac.border} ${ac.bg} transition-all duration-200`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 text-left flex items-start gap-3"
      >
        <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${ac.dot}`} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-slate-800">{role.title}</span>
            <span className="text-[10px] font-mono text-slate-400 px-1.5 py-0.5 rounded bg-white/60 border border-slate-200">
              {role.level}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className={`text-[10px] font-semibold ${ac.color}`}>{ac.label} Accessibility</span>
            <span className="text-[10px] text-slate-400">·</span>
            <span className="text-[10px] text-slate-400">{ac.short}</span>
          </div>
        </div>
        {expanded ? (
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
        ) : (
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
        )}
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3">
          {/* Before AI */}
          <div className="p-3 rounded-lg bg-white border border-slate-200">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">
              Pre-AI Skill Barrier
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{role.pre_ai_barrier}</p>
          </div>

          {/* AI Tools */}
          <div className={`p-3 rounded-lg bg-white border ${tc.headerBorder}`}>
            <div className="text-[10px] font-mono uppercase tracking-wider mb-1.5 flex items-center gap-1" style={{ color: tc.accent.replace("text-", "") }}>
              <Sparkles className={`w-3 h-3 ${tc.accent}`} />
              <span className={tc.accent}>AI Augmentation Tools</span>
            </div>
            <div className="space-y-1">
              {role.ai_tools.map((tool, i) => (
                <div key={i} className="flex items-start gap-1.5">
                  <Zap className="w-3 h-3 text-amber-400 mt-0.5 shrink-0" />
                  <span className="text-xs text-slate-600">{tool}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Transition from */}
          <div className="p-3 rounded-lg bg-white border border-emerald-200">
            <div className="text-[10px] font-mono text-emerald-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <Users className="w-3 h-3" />
              <span>Who Can Transition In</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {role.transition_from.map((from, i) => (
                <span
                  key={i}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200"
                >
                  {from}
                </span>
              ))}
            </div>
          </div>

          {/* Remaining gap */}
          <div className="p-3 rounded-lg bg-white border border-slate-200">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <Target className="w-3 h-3" />
              <span>Remaining Skill Gap (Still Needs Human Expertise)</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">{role.remaining_gap}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function TrackPanel({ track }: { track: Track }) {
  const [expanded, setExpanded] = useState(false);
  const IconComp = ICON_MAP[track.icon] || Brain;
  const tc = COLOR_MAP[track.color] || COLOR_MAP.slate;
  const accessibleCount = track.accessibility_breakdown.very_high + track.accessibility_breakdown.high;
  const accessiblePct = Math.round((accessibleCount / track.total_roles) * 100);

  return (
    <div className={`rounded-xl border ${tc.border} overflow-hidden transition-all duration-300`}>
      {/* Track header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className={`w-full p-5 text-left ${tc.headerBg} border-b ${tc.headerBorder} transition-colors duration-200 hover:brightness-95`}
      >
        <div className="flex items-start gap-4">
          <div className={`w-10 h-10 rounded-lg ${tc.bg} border ${tc.border} flex items-center justify-center shrink-0`}>
            <IconComp className={`w-5 h-5 ${tc.accent}`} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className={`text-base font-bold ${tc.text}`}>{track.name}</h3>
              {expanded ? (
                <ChevronDown className="w-4 h-4 text-slate-400" />
              ) : (
                <ChevronRight className="w-4 h-4 text-slate-400" />
              )}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed mb-3">{track.description}</p>

            {/* Sub-tracks */}
            <div className="flex flex-wrap gap-1 mb-3">
              {track.sub_tracks.map((st) => (
                <span key={st} className="text-[10px] px-2 py-0.5 rounded bg-white/70 text-slate-500 border border-slate-200">
                  {st}
                </span>
              ))}
            </div>

            {/* Accessibility bar */}
            <AccessibilityBar breakdown={track.accessibility_breakdown} total={track.total_roles} />

            {/* Summary stat */}
            <div className="mt-2 flex items-center gap-2">
              <span className="text-[10px] font-mono text-emerald-600 font-semibold">{accessiblePct}%</span>
              <span className="text-[10px] text-slate-400">of roles become highly accessible with AI ({accessibleCount} of {track.total_roles})</span>
            </div>
          </div>
        </div>
      </button>

      {/* Expanded roles */}
      {expanded && (
        <div className="p-4 space-y-2 bg-white/50">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-2">
            Sample Roles — Click to expand
          </div>
          {track.roles.map((role, i) => (
            <RoleCard key={i} role={role} trackColor={track.color} />
          ))}
          {track.roles.length < track.total_roles && (
            <div className="text-[10px] text-slate-400 text-center py-2 italic">
              Showing {track.roles.length} of {track.total_roles} roles in this track
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function TransitionCard({ story }: { story: TransitionStory }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-bold text-slate-700 px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200">
          {story.persona}
        </span>
        <span className="text-[10px] font-mono text-slate-400">{story.timeline}</span>
      </div>

      {/* From → To */}
      <div className="flex items-center gap-2 mb-3">
        <div className="flex-1 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">From</div>
          <div className="text-xs font-medium text-slate-600">{story.from_role}</div>
        </div>
        <ArrowRight className="w-4 h-4 text-emerald-500 shrink-0" />
        <div className="flex-1 p-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
          <div className="text-[10px] font-mono text-emerald-600 uppercase tracking-wider mb-1">To</div>
          <div className="text-xs font-medium text-emerald-700">{story.to_role}</div>
        </div>
      </div>

      {/* Narrative */}
      <p className="text-xs text-slate-500 leading-relaxed mb-3">{story.narrative}</p>

      {/* AI Enablers */}
      <div className="flex flex-wrap gap-1.5">
        {story.ai_enablers.map((tool, i) => (
          <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1">
            <Zap className="w-2.5 h-2.5" />
            {tool}
          </span>
        ))}
      </div>
    </div>
  );
}

function AccessibilityMatrix({ tracks }: { tracks: Track[] }) {
  const levels = ["very_high", "high", "medium", "low"] as const;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr>
            <th className="text-left p-3 text-[10px] font-mono text-slate-400 uppercase tracking-wider border-b border-slate-200 bg-slate-50">
              Track
            </th>
            {levels.map((level) => (
              <th key={level} className="text-center p-3 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center justify-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full ${ACCESS_CONFIG[level].dot}`} />
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    {ACCESS_CONFIG[level].label}
                  </span>
                </div>
              </th>
            ))}
            <th className="text-center p-3 text-[10px] font-mono text-slate-400 uppercase tracking-wider border-b border-slate-200 bg-slate-50">
              Total
            </th>
            <th className="text-center p-3 text-[10px] font-mono text-emerald-600 uppercase tracking-wider border-b border-slate-200 bg-emerald-50/50">
              % Accessible
            </th>
          </tr>
        </thead>
        <tbody>
          {tracks.map((track) => {
            const tc = COLOR_MAP[track.color] || COLOR_MAP.slate;
            const accessibleCount = track.accessibility_breakdown.very_high + track.accessibility_breakdown.high;
            const accessiblePct = Math.round((accessibleCount / track.total_roles) * 100);
            const IconComp = ICON_MAP[track.icon] || Brain;

            return (
              <tr key={track.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <IconComp className={`w-3.5 h-3.5 ${tc.accent}`} />
                    <span className="font-medium text-slate-700 text-xs">{track.name}</span>
                  </div>
                </td>
                {levels.map((level) => {
                  const count = track.accessibility_breakdown[level];
                  return (
                    <td key={level} className="text-center p-3">
                      {count > 0 ? (
                        <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold ${ACCESS_CONFIG[level].bg} ${ACCESS_CONFIG[level].color} border ${ACCESS_CONFIG[level].border}`}>
                          {count}
                        </span>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                  );
                })}
                <td className="text-center p-3">
                  <span className="text-xs font-mono text-slate-500">{track.total_roles}</span>
                </td>
                <td className="text-center p-3 bg-emerald-50/30">
                  <div className="flex items-center justify-center gap-1.5">
                    <div className="w-16 h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all duration-700"
                        style={{ width: `${accessiblePct}%`, opacity: 0.7 }}
                      />
                    </div>
                    <span className="text-xs font-mono font-semibold text-emerald-700">{accessiblePct}%</span>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-slate-300 bg-slate-50">
            <td className="p-3 font-semibold text-xs text-slate-700">All Tracks</td>
            {levels.map((level) => {
              const total = tracks.reduce((sum, t) => sum + t.accessibility_breakdown[level], 0);
              return (
                <td key={level} className="text-center p-3">
                  <span className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold ${ACCESS_CONFIG[level].bg} ${ACCESS_CONFIG[level].color} border ${ACCESS_CONFIG[level].border}`}>
                    {total}
                  </span>
                </td>
              );
            })}
            <td className="text-center p-3">
              <span className="text-xs font-mono font-bold text-slate-700">
                {tracks.reduce((s, t) => s + t.total_roles, 0)}
              </span>
            </td>
            <td className="text-center p-3 bg-emerald-50/30">
              <span className="text-xs font-mono font-bold text-emerald-700">41%</span>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

/* ─── Main Component ─── */
export default function ICTSkillsFramework() {
  const [data, setData] = useState<FrameworkData | null>(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>("tracks");

  useEffect(() => {
    fetch("/ict_skills_framework.json")
      .then((r) => r.json())
      .then((d: FrameworkData) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section id="ict-framework" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
        <div className="flex items-center justify-center py-12">
          <div className="w-8 h-8 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
        </div>
      </section>
    );
  }

  if (!data) return null;

  const { summary, tracks, transition_stories } = data;

  return (
    <section id="ict-framework" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      {/* ─── Section Header ─── */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-amber-400" />
          <span className="text-xs font-mono text-amber-500 uppercase tracking-[0.2em]">Tool 1 of 4</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          How AI Rewrites the ICT Career Map
        </h2>
        <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-3xl">
          The IMDA Skills Framework for ICT defines {summary.total_roles} roles across {summary.total_tracks} tracks
          and {summary.total_sub_tracks} sub-tracks. With AI augmentation, <span className="text-emerald-700 font-semibold">{summary.pct_significantly_accessible}%
          of these roles become significantly more accessible</span> to professionals without traditional ICT training —
          reshaping who can participate in Singapore's digital economy.
        </p>
        <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-400">
          <span>Explore the framework below, then</span>
          <button onClick={() => document.getElementById('find-your-path')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="text-amber-600 font-semibold underline underline-offset-2 hover:text-amber-700">find your career path →</button>
        </div>
      </div>

      {/* ─── Key Insight Callout ─── */}
      <div className="mb-10 p-5 rounded-xl border border-blue-200 bg-blue-50">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-blue-500 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-semibold text-blue-800 mb-2">The Central Insight</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              {summary.key_insight}
            </p>
          </div>
        </div>
      </div>

      {/* ─── Summary KPIs ─── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
        {[
          { value: summary.total_roles, label: "ICT Roles Mapped", icon: BookOpen, color: "text-slate-600" },
          { value: `${summary.very_high_access + summary.high_access}`, label: "Highly Accessible with AI", icon: TrendingUp, color: "text-emerald-600" },
          { value: `${summary.pct_significantly_accessible}%`, label: "Roles Barrier-Lowered", icon: Sparkles, color: "text-blue-600" },
          { value: summary.total_tracks, label: "ICT Career Tracks", icon: Target, color: "text-violet-600" },
        ].map((kpi, i) => (
          <div key={i} className="p-4 rounded-xl border border-slate-200 bg-white text-center">
            <kpi.icon className={`w-4 h-4 mx-auto mb-2 ${kpi.color}`} />
            <div className={`text-2xl font-bold font-mono ${kpi.color} mb-1`}>{kpi.value}</div>
            <div className="text-[10px] text-slate-400 leading-tight">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* ─── View Mode Tabs ─── */}
      <div className="flex items-center gap-1 mb-8 p-1 rounded-lg bg-slate-100 w-fit">
        {([
          { id: "tracks" as const, label: "Track Explorer", icon: BookOpen },
          { id: "matrix" as const, label: "Accessibility Matrix", icon: Target },
          { id: "transitions" as const, label: "Career Transitions", icon: Users },
        ]).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setViewMode(tab.id)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-medium transition-all duration-200 ${
              viewMode === tab.id
                ? "bg-white text-slate-800 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <tab.icon className="w-3.5 h-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* ─── Track Explorer View ─── */}
      {viewMode === "tracks" && (
        <div className="space-y-4">
          {/* Legend */}
          <div className="flex flex-wrap items-center gap-4 mb-4 p-3 rounded-lg bg-slate-50 border border-slate-200">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Accessibility Legend:</span>
            {(["very_high", "high", "medium", "low"] as const).map((level) => (
              <div key={level} className="flex items-center gap-1.5">
                <div className={`w-2.5 h-2.5 rounded-full ${ACCESS_CONFIG[level].dot}`} />
                <span className="text-[10px] text-slate-500">
                  {ACCESS_CONFIG[level].label}
                </span>
              </div>
            ))}
          </div>

          {tracks.map((track) => (
            <TrackPanel key={track.id} track={track} />
          ))}
        </div>
      )}

      {/* ─── Accessibility Matrix View ─── */}
      {viewMode === "matrix" && (
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <h3 className="text-sm font-semibold text-slate-700">Role Accessibility by Track</h3>
            <p className="text-[10px] text-slate-400 mt-1">
              Number of roles at each accessibility level across all 8 IMDA ICT tracks. "% Accessible" counts roles rated Very High or High.
            </p>
          </div>
          <AccessibilityMatrix tracks={tracks} />
        </div>
      )}

      {/* ─── Career Transitions View ─── */}
      {viewMode === "transitions" && (
        <div>
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-slate-700 mb-1">AI-Enabled Career Transitions</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Real-world pathways showing how non-ICT professionals can transition into ICT roles using AI tools.
              Each transition includes the AI enablers, estimated timeline, and remaining skill gaps.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {transition_stories.map((story, i) => (
              <TransitionCard key={i} story={story} />
            ))}
          </div>
        </div>
      )}

      {/* ─── Before/After Comparison ─── */}
      <div className="mt-12 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-6 h-px bg-slate-300" />
          <h3 className="text-xs font-mono text-slate-400 uppercase tracking-[0.15em]">The Paradigm Shift</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Before AI */}
          <div className="p-5 rounded-xl border border-slate-200 bg-slate-50">
            <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-3">Before AI</div>
            <div className="space-y-3">
              {[
                { text: "ICT roles require 3–4 year degree in Computer Science or related field", icon: "🎓" },
                { text: "Career entry gatekept by technical certifications (AWS, Cisco, CCNA)", icon: "🔒" },
                { text: "Coding proficiency takes 2+ years of dedicated practice", icon: "⏳" },
                { text: "Non-technical professionals cannot participate in digital creation", icon: "🚫" },
                { text: "3:1 talent gap — demand for ICT workers far outstrips supply", icon: "📉" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-sm shrink-0">{item.icon}</span>
                  <span className="text-xs text-slate-500 leading-relaxed">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* After AI */}
          <div className="p-5 rounded-xl border border-emerald-200 bg-emerald-50">
            <div className="text-[10px] font-mono text-emerald-600 uppercase tracking-wider mb-3 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> With AI Augmentation
            </div>
            <div className="space-y-3">
              {[
                { text: "Domain experts can build functional applications through vibe coding and AI assistants", icon: "✨" },
                { text: "AI handles technical translation — SQL, code, architecture — while humans provide domain logic", icon: "🤖" },
                { text: "41% of ICT roles become accessible to non-technical professionals within 3–9 months", icon: "🚀" },
                { text: "Skills-based hiring replaces degree requirements — portfolio over pedigree", icon: "📋" },
                { text: "Talent gap narrows as domain experts fill hybrid roles — not 3× more CS grads needed", icon: "📈" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-sm shrink-0">{item.icon}</span>
                  <span className="text-xs text-slate-600 leading-relaxed">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── Policy Implication ─── */}
      <div className="p-5 rounded-xl border border-blue-200 bg-blue-50">
        <div className="flex items-start gap-3">
          <TrendingUp className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
          <div>
            <h4 className="text-sm font-semibold text-blue-800 mb-2">Policy Implication for Singapore</h4>
            <p className="text-xs text-slate-600 leading-relaxed mb-2">
              Rather than training 3× more ICT specialists to close the talent gap, Singapore could pursue a
              <span className="font-semibold text-blue-700"> dual-track strategy</span>:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-white border border-blue-100">
                <div className="text-xs font-semibold text-blue-700 mb-1">Track A: Specialist Pipeline</div>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Continue investing in deep ICT education for roles that remain expertise-intensive
                  (AI research, security architecture, embedded systems) — approximately 59% of roles.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-white border border-emerald-100">
                <div className="text-xs font-semibold text-emerald-700 mb-1">Track B: AI-Augmented Crossover</div>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Create structured pathways for domain experts to enter ICT through AI-augmented roles —
                  targeting the 41% of roles where AI collapses traditional skill barriers.
                  SkillsFuture, polytechnic COIs, and industry partnerships are natural vehicles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── Source attribution ─── */}
      <div className="mt-6 text-[10px] text-slate-400 italic">
        Source: {summary.source}. AI augmentation analysis based on current AI tool capabilities (2024–2026).
        Accessibility ratings are indicative and will evolve as AI tools mature.
      </div>
    </section>
  );
}
