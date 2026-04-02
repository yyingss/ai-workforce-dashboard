/**
 * PolicyGap — SkillsFuture coverage gaps for high-risk occupation groups
 *
 * Design: Dark Intelligence Dashboard — charcoal bg, teal/amber/crimson spectrum
 * Font: "Aptos", "Plus Jakarta Sans", sans-serif
 */

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle, XCircle, Info, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Programme {
  name: string;
  provider: string;
  type: string;
  coverage: "Strong" | "Broad" | "Partial" | "Weak" | "Adequate" | "Full";
  ai_focus: boolean;
  url: string;
  notes: string;
  quantum?: string;
  target?: string;
}

interface Gap {
  gap: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  workers_affected: number;
  description: string;
}

interface GroupData {
  automation_pct_2045: number;
  peak_year: number;
  wave: string;
  wave_color: string;
  displacement_risk: number;
  productivity_uplift: number;
  programmes: Programme[];
  gaps: Gap[];
  coverage_score: number;
  urgency: "Critical" | "High" | "Medium" | "Low";
}

interface PolicyData {
  metadata: {
    sources: string[];
    note: string;
    total_critical_gap_workers: number;
    total_high_gap_workers: number;
  };
  groups: Record<string, GroupData>;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const URGENCY_CONFIG = {
  Critical: { color: "#ef4444", bg: "bg-red-950/40", border: "border-red-500/30", badge: "bg-red-500/20 text-red-300" },
  High:     { color: "#f97316", bg: "bg-orange-950/40", border: "border-orange-500/30", badge: "bg-orange-500/20 text-orange-300" },
  Medium:   { color: "#f59e0b", bg: "bg-amber-950/30", border: "border-amber-500/20", badge: "bg-amber-500/20 text-amber-300" },
  Low:      { color: "#22c55e", bg: "bg-green-950/20", border: "border-green-500/20", badge: "bg-green-500/20 text-green-300" },
};

const COVERAGE_CONFIG: Record<string, { color: string; label: string }> = {
  Strong:   { color: "#10b981", label: "Strong" },
  Broad:    { color: "#34d399", label: "Broad" },
  Full:     { color: "#10b981", label: "Full" },
  Adequate: { color: "#6ee7b7", label: "Adequate" },
  Partial:  { color: "#f59e0b", label: "Partial" },
  Weak:     { color: "#ef4444", label: "Weak" },
};

const WAVE_COLOR: Record<string, string> = {
  red: "#ef4444", orange: "#f97316", amber: "#f59e0b",
  yellow: "#eab308", green: "#22c55e",
};

function fmt(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
}

// ─── Coverage bar ─────────────────────────────────────────────────────────────

function CoverageBar({ score, urgency }: { score: number; urgency: string }) {
  const cfg = URGENCY_CONFIG[urgency as keyof typeof URGENCY_CONFIG];
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${score}%`, backgroundColor: cfg.color }}
        />
      </div>
      <span className="text-xs font-mono w-8 text-right" style={{ color: cfg.color }}>
        {score}%
      </span>
    </div>
  );
}

// ─── Group card ───────────────────────────────────────────────────────────────

function GroupCard({
  group,
  data,
  selected,
  onSelect,
}: {
  group: string;
  data: GroupData;
  selected: boolean;
  onSelect: () => void;
}) {
  const cfg = URGENCY_CONFIG[data.urgency];
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left p-3 rounded-xl border transition-all ${
        selected ? `${cfg.bg} ${cfg.border} ring-1 ring-white/10` : "border-white/5 bg-slate-900/40 hover:border-white/15"
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="text-xs font-medium text-slate-200 leading-tight">{group}</span>
        <span className={`text-xs px-1.5 py-0.5 rounded flex-shrink-0 font-semibold ${cfg.badge}`}>
          {data.urgency}
        </span>
      </div>
      <CoverageBar score={data.coverage_score} urgency={data.urgency} />
      <div className="flex items-center justify-between mt-1.5 text-xs text-slate-500">
        <span>{data.automation_pct_2045}% auto by 2045</span>
        <span className="font-mono" style={{ color: WAVE_COLOR[data.wave_color] }}>
          Peak {data.peak_year}
        </span>
      </div>
    </button>
  );
}

// ─── Gap item ─────────────────────────────────────────────────────────────────

function GapItem({ gap }: { gap: Gap }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = URGENCY_CONFIG[gap.severity];
  return (
    <div className={`rounded-xl border p-4 ${cfg.bg} ${cfg.border}`}>
      <button
        className="w-full text-left"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: cfg.color }} />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold text-slate-100 leading-snug">{gap.gap}</p>
              {expanded ? (
                <ChevronUp className="w-4 h-4 flex-shrink-0 text-slate-500 mt-0.5" />
              ) : (
                <ChevronDown className="w-4 h-4 flex-shrink-0 text-slate-500 mt-0.5" />
              )}
            </div>
            <div className="flex items-center gap-3 mt-1">
              <span className={`text-xs px-1.5 py-0.5 rounded font-semibold ${cfg.badge}`}>
                {gap.severity}
              </span>
              <span className="text-xs text-slate-400 font-mono">{fmt(gap.workers_affected)} workers affected</span>
            </div>
          </div>
        </div>
      </button>
      {expanded && (
        <p className="text-xs text-slate-300 mt-3 ml-7 leading-relaxed border-t border-white/5 pt-3">
          {gap.description}
        </p>
      )}
    </div>
  );
}

// ─── Programme item ───────────────────────────────────────────────────────────

function ProgrammeItem({ prog }: { prog: Programme }) {
  const cov = COVERAGE_CONFIG[prog.coverage] ?? COVERAGE_CONFIG["Partial"];
  const isPositive = ["Strong", "Broad", "Adequate", "Full"].includes(prog.coverage);
  return (
    <div className="flex items-start gap-3 py-3 border-b border-white/5 last:border-0">
      <div className="flex-shrink-0 mt-0.5">
        {isPositive ? (
          <CheckCircle className="w-4 h-4" style={{ color: cov.color }} />
        ) : (
          <XCircle className="w-4 h-4" style={{ color: cov.color }} />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-xs font-semibold text-slate-200">{prog.name}</p>
              {prog.url && prog.url !== "https://www.skillsfuture.gov.sg" && prog.url !== "https://www.mom.gov.sg" && (
                <a href={prog.url} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-teal-400 transition-colors">
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">{prog.provider} · {prog.type}</p>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {prog.ai_focus && (
              <span className="text-xs px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300">AI</span>
            )}
            <span className="text-xs px-1.5 py-0.5 rounded" style={{ color: cov.color, backgroundColor: cov.color + "22" }}>
              {cov.label}
            </span>
          </div>
        </div>
        {prog.quantum && (
          <div className="flex items-center gap-1.5 mt-1.5">
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              {prog.quantum}
            </span>
          </div>
        )}
        {prog.target && (
          <p className="text-xs text-slate-500 mt-1">For: {prog.target}</p>
        )}
        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{prog.notes}</p>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function PolicyGap() {
  const [data, setData] = useState<PolicyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string>("Clerical Support Workers");
  const [activeTab, setActiveTab] = useState<"gaps" | "programmes">("gaps");

  useEffect(() => {
    fetch("/policy_gap_data.json")
      .then((r) => r.json())
      .then((d) => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (!data) return null;

  const sortedGroups = Object.entries(data.groups).sort((a, b) => a[1].coverage_score - b[1].coverage_score);
  const entry = data.groups[selected];
  const criticalGroups = sortedGroups.filter(([, d]) => d.urgency === "Critical").length;

  return (
    <section id="policy-gap" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
          <span className="text-xs font-mono text-red-400 tracking-widest uppercase">Policy Gap Analysis</span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center">
          SkillsFuture Coverage Gaps
        </h2>
        <p className="text-slate-400 text-center mt-2 max-w-2xl mx-auto text-sm">
          Mapping active Singapore government programmes against each occupation group's AI automation risk. Gaps represent workers facing
          significant AI disruption without adequate structured upskilling support.
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <div className="bg-red-950/30 border border-red-500/20 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold font-mono text-red-400">{fmt(data.metadata.total_critical_gap_workers)}</div>
          <div className="text-xs text-slate-400 mt-1">Workers in Critical Gaps</div>
        </div>
        <div className="bg-orange-950/30 border border-orange-500/20 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold font-mono text-orange-400">{fmt(data.metadata.total_high_gap_workers)}</div>
          <div className="text-xs text-slate-400 mt-1">Workers in High Gaps</div>
        </div>
        <div className="bg-slate-900/60 border border-white/5 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold font-mono text-red-400">{criticalGroups}</div>
          <div className="text-xs text-slate-400 mt-1">Critical-Urgency Groups</div>
        </div>
        <div className="bg-slate-900/60 border border-white/5 rounded-xl p-4 text-center">
          <div className="text-2xl font-bold font-mono text-amber-400">12%</div>
          <div className="text-xs text-slate-400 mt-1">Lowest Coverage Score</div>
          <div className="text-xs text-slate-500 mt-0.5">Clerical Support</div>
        </div>
      </div>

      {/* Note */}
      <div className="flex items-start gap-2 bg-slate-900/40 border border-white/5 rounded-xl p-3 mb-6">
        <Info className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-slate-400 leading-relaxed">{data.metadata.note}</p>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: group list */}
        <div className="space-y-2">
          <p className="text-xs text-slate-500 mb-3 font-mono uppercase tracking-wider">Sorted by AI coverage score ↑</p>
          {sortedGroups.map(([group, d]) => (
            <GroupCard
              key={group}
              group={group}
              data={d}
              selected={selected === group}
              onSelect={() => setSelected(group)}
            />
          ))}
        </div>

        {/* Right: detail panel */}
        {entry && (
          <div className="lg:col-span-2 space-y-4">
            {/* Group header */}
            <div className={`rounded-xl border p-5 ${URGENCY_CONFIG[entry.urgency].bg} ${URGENCY_CONFIG[entry.urgency].border}`}>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">{selected}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded font-semibold ${URGENCY_CONFIG[entry.urgency].badge}`}>
                      {entry.urgency} Urgency
                    </span>
                    <span className="text-xs text-slate-400 font-mono" style={{ color: WAVE_COLOR[entry.wave_color] }}>
                      {entry.wave}
                    </span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div
                    className="text-3xl font-bold font-mono"
                    style={{ color: URGENCY_CONFIG[entry.urgency].color }}
                  >
                    {entry.coverage_score}%
                  </div>
                  <div className="text-xs text-slate-500">AI coverage</div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-black/20 rounded-lg p-3 text-center">
                  <div className="text-xl font-bold font-mono text-red-400">{entry.automation_pct_2045}%</div>
                  <div className="text-xs text-slate-400 mt-0.5">Automated by 2045</div>
                </div>
                <div className="bg-black/20 rounded-lg p-3 text-center">
                  <div className="text-xl font-bold font-mono" style={{ color: WAVE_COLOR[entry.wave_color] }}>
                    {entry.peak_year}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">Peak Disruption</div>
                </div>
                <div className="bg-black/20 rounded-lg p-3 text-center">
                  <div className="text-xl font-bold font-mono text-orange-400">{entry.displacement_risk.toFixed(1)}</div>
                  <div className="text-xs text-slate-400 mt-0.5">Displacement Risk</div>
                </div>
              </div>
            </div>

            {/* Tab switcher */}
            <div className="flex gap-1 bg-slate-900/60 rounded-xl p-1 border border-white/5">
              <button
                onClick={() => setActiveTab("gaps")}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === "gaps"
                    ? "bg-red-500/15 text-red-300 border border-red-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Policy Gaps ({entry.gaps.length})
              </button>
              <button
                onClick={() => setActiveTab("programmes")}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === "programmes"
                    ? "bg-teal-500/15 text-teal-300 border border-teal-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Active Programmes ({entry.programmes.length})
              </button>
            </div>

            {/* Tab content */}
            {activeTab === "gaps" && (
              <div className="space-y-3">
                {entry.gaps.map((gap, i) => (
                  <GapItem key={i} gap={gap} />
                ))}
              </div>
            )}

            {activeTab === "programmes" && (
              <div className="bg-slate-900/60 rounded-xl border border-white/5 p-4">
                {entry.programmes.map((prog, i) => (
                  <ProgrammeItem key={i} prog={prog} />
                ))}
                <div className="mt-4 pt-3 border-t border-white/5">
                  <p className="text-xs text-slate-500">Sources: {data.metadata.sources.slice(0, 3).join(" · ")}</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
