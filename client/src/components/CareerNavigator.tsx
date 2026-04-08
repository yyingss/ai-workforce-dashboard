/**
 * Career Transition Navigator
 * Design: Dark Intelligence Dashboard — Aptos / Plus Jakarta Sans + JetBrains Mono
 * Charcoal background, teal→amber→crimson AI exposure spectrum
 *
 * Allows users to search any SSOC occupation and see:
 * - AI disruption risk
 * - 3 adjacent target roles with better outcomes
 * - Skill gaps to bridge
 * - Singapore-specific training pathways
 */

import { useState, useEffect, useRef, useMemo } from "react";
import {
  Search,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Clock,
  ChevronDown,
  ChevronUp,
  Zap,
  Award,
  Target,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { scoreToColor, scoreToLabel } from "@/lib/scoreColor";

interface TrainingCourse {
  course_name: string;
  provider: string;
  duration: string;
  cost_sgd: string;
  sfc_eligible: boolean;
}

interface Transition {
  target_title: string;
  target_ai_score: number;
  rationale: string;
  salary_change: string;
  skill_gaps: string[];
  training_pathway: TrainingCourse[];
  difficulty: "Easy" | "Moderate" | "Challenging";
  timeline: string;
  sg_opportunities: string;
}

interface TransitionData {
  current_code: string;
  current_title: string;
  current_score: number;
  transitions: Transition[];
}

interface OccupationOption {
  code: string;
  title: string;
  score: number;
}

const difficultyConfig = {
  Easy: { color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/30", icon: CheckCircle2 },
  Moderate: { color: "text-amber-400", bg: "bg-amber-400/10 border-amber-400/30", icon: Clock },
  Challenging: { color: "text-orange-400", bg: "bg-orange-400/10 border-orange-400/30", icon: AlertTriangle },
};

function ScoreBadge({ score, size = "sm" }: { score: number; size?: "sm" | "md" | "lg" }) {
  const color = scoreToColor(score);
  const label = scoreToLabel(score);
  const sizes = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-2.5 py-1",
    lg: "text-base px-3 py-1.5 font-bold",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded font-mono font-semibold border ${sizes[size]}`}
      style={{ color, borderColor: `${color}50`, backgroundColor: `${color}18` }}
    >
      {score.toFixed(1)}
      <span className="font-sans font-normal opacity-70 text-xs">{label}</span>
    </span>
  );
}

function TransitionCard({ transition, index }: { transition: Transition; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);
  const diff = difficultyConfig[transition.difficulty] || difficultyConfig.Moderate;
  const DiffIcon = diff.icon;
  const targetColor = scoreToColor(transition.target_ai_score);
  const salaryPositive = transition.salary_change.startsWith("+");

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 overflow-hidden transition-all hover:border-slate-300">
      {/* Card Header */}
      <button
        className="w-full text-left p-5 flex items-start gap-4"
        onClick={() => setExpanded(!expanded)}
      >
        {/* Index */}
        <div className="shrink-0 w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-mono text-sm text-slate-500">
          {index + 1}
        </div>

        {/* Main info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <h4 className="text-slate-900 font-semibold text-base leading-snug">{transition.target_title}</h4>
            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded ${salaryPositive ? "text-emerald-400 bg-emerald-400/10" : "text-red-400 bg-red-400/10"}`}
              >
                {transition.salary_change}
              </span>
              <ScoreBadge score={transition.target_ai_score} size="sm" />
            </div>
          </div>
          <p className="text-slate-500 text-sm mt-1 leading-relaxed line-clamp-2">{transition.rationale}</p>

          {/* Quick stats row */}
          <div className="flex items-center gap-4 mt-3 flex-wrap">
            <span className={`inline-flex items-center gap-1.5 text-xs px-2 py-0.5 rounded border ${diff.bg} ${diff.color}`}>
              <DiffIcon className="w-3 h-3" />
              {transition.difficulty}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Clock className="w-3 h-3" />
              {transition.timeline}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <BookOpen className="w-3 h-3" />
              {transition.training_pathway.length} courses
            </span>
          </div>
        </div>

        {/* Expand toggle */}
        <div className="shrink-0 text-slate-400 mt-1">
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Expanded content */}
      {expanded && (
        <div className="px-5 pb-5 space-y-5 border-t border-slate-100">
          {/* Skill Gaps */}
          <div className="pt-4">
            <h5 className="text-slate-500 text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
              <Target className="w-3.5 h-3.5" />
              Skills to Develop
            </h5>
            <div className="flex flex-wrap gap-2">
              {transition.skill_gaps.map((skill, i) => (
                <span
                  key={i}
                  className="text-xs px-3 py-1 rounded-full border border-sky-400/25 bg-sky-400/8 text-sky-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Training Pathway */}
          <div>
            <h5 className="text-slate-500 text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
              <Award className="w-3.5 h-3.5" />
              Training Pathway
            </h5>
            <div className="space-y-2">
              {transition.training_pathway.map((course, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200"
                >
                  <div className="shrink-0 w-6 h-6 rounded bg-slate-100 flex items-center justify-center text-slate-400 font-mono text-xs mt-0.5">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <span className="text-slate-800 text-sm font-medium leading-snug">{course.course_name}</span>
                      {course.sfc_eligible && (
                        <span className="shrink-0 text-xs px-1.5 py-0.5 rounded bg-teal-400/15 text-teal-400 border border-teal-400/25 font-medium">
                          SFC
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      <span className="text-slate-400 text-xs">{course.provider}</span>
                      <span className="text-slate-400 text-xs">·</span>
                      <span className="text-slate-400 text-xs">{course.duration}</span>
                      <span className="text-slate-400 text-xs">·</span>
                      <span className="text-amber-400/80 text-xs font-mono">{course.cost_sgd}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Singapore Opportunities */}
          <div className="p-3 rounded-lg bg-white border border-slate-200">
            <h5 className="text-slate-500 text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
              <TrendingUp className="w-3.5 h-3.5" />
              Singapore Job Market
            </h5>
            <p className="text-slate-500 text-sm leading-relaxed">{transition.sg_opportunities}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CareerNavigator() {
  const [occupations, setOccupations] = useState<OccupationOption[]>([]);
  const [transitionsDb, setTransitionsDb] = useState<Record<string, TransitionData>>({});
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<OccupationOption | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    Promise.all([
      fetch("/treemap_data.json").then((r) => r.json()),
      fetch("/career_transitions.json").then((r) => r.json()).catch(() => ({})),
    ]).then(([treemap, transitions]) => {
      // Extract all occupations from treemap data
      const occs: OccupationOption[] = [];
      if (treemap.children) {
        treemap.children.forEach((group: any) => {
          if (group.children) {
            group.children.forEach((occ: any) => {
              occs.push({ code: String(occ.id), title: occ.name, score: occ.score });
            });
          }
        });
      }
      occs.sort((a, b) => b.score - a.score);
      setOccupations(occs);
      setTransitionsDb(transitions);
      setLoading(false);

      // Default: show a high-exposure occupation
      const defaultOcc = occs.find((o) => o.code === "25121") || occs[0];
      if (defaultOcc) setSelected(defaultOcc);
    });
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) return occupations.filter((o) => o.score >= 5.5).slice(0, 12);
    const q = query.toLowerCase();
    return occupations
      .filter((o) => o.title.toLowerCase().includes(q) || o.code.includes(q))
      .slice(0, 15);
  }, [query, occupations]);

  const currentData = selected ? transitionsDb[selected.code] : null;
  const hasTransitions = currentData && currentData.transitions && currentData.transitions.length > 0;

  return (
    <section id="career-navigator" className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-3 font-mono">CAREER TRANSITION NAVIGATOR</p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}>
          AI-Powered Reskilling Pathways
        </h2>
        <p className="text-slate-500 max-w-2xl mx-auto text-base leading-relaxed">
          For any occupation at risk of AI disruption, discover adjacent roles with better long-term prospects
          and the specific training needed to get there — mapped to Singapore's SkillsFuture ecosystem.
        </p>
      </div>

      {/* Search bar */}
      <div className="max-w-2xl mx-auto mb-10" ref={dropdownRef}>
        <div className="relative">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setShowDropdown(true); }}
              onFocus={() => setShowDropdown(true)}
              placeholder="Search any occupation — e.g. 'accountant', 'data analyst', 'clerk'…"
              className="w-full pl-11 pr-4 py-3.5 bg-slate-100 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-blue-300 focus:bg-slate-200 transition-all"
              style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}
            />
            {selected && (
              <div className="absolute right-3 flex items-center gap-2">
                <ScoreBadge score={selected.score} size="sm" />
              </div>
            )}
          </div>

          {/* Dropdown */}
          {showDropdown && filtered.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 overflow-hidden max-h-72 overflow-y-auto">
              {!query && (
                <div className="px-4 py-2 border-b border-slate-200">
                  <span className="text-xs text-slate-400 font-mono uppercase tracking-wider">High-risk occupations (score ≥ 5.5)</span>
                </div>
              )}
              {filtered.map((occ) => (
                <button
                  key={occ.code}
                  className="w-full text-left px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-100 transition-colors border-b border-slate-100 last:border-0"
                  onClick={() => {
                    setSelected(occ);
                    setQuery(occ.title);
                    setShowDropdown(false);
                  }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-slate-400 font-mono text-xs shrink-0">{occ.code}</span>
                    <span className="text-slate-700 text-sm truncate">{occ.title}</span>
                  </div>
                  <ScoreBadge score={occ.score} size="sm" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Hint */}
        <p className="text-center text-slate-400 text-xs mt-3">
          Showing transition pathways for occupations with AI exposure score ≥ 5.5 · {Object.keys(transitionsDb).length} occupations mapped
        </p>
      </div>

      {/* Results */}
      {loading ? (
        <div className="text-center py-20 text-slate-400">
          <div className="w-8 h-8 border-2 border-slate-300 border-t-white/60 rounded-full animate-spin mx-auto mb-4" />
          Loading transition data…
        </div>
      ) : selected ? (
        <div>
          {/* Current occupation banner */}
          <div className="mb-8 p-5 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-5 flex-wrap">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                <span className="text-slate-400 font-mono text-xs">{selected.code}</span>
                <ArrowRight className="w-3 h-3 text-slate-300" />
                <span className="text-slate-400 text-xs">Current Role</span>
              </div>
              <h3 className="text-slate-900 text-xl font-bold" style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}>
                {selected.title}
              </h3>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-center">
                <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">AI Exposure</div>
                <ScoreBadge score={selected.score} size="lg" />
              </div>
              <div className="text-center">
                <div className="text-xs text-slate-400 mb-1 uppercase tracking-wider">Risk Level</div>
                <span className="text-sm font-semibold" style={{ color: scoreToColor(selected.score) }}>
                  {selected.score >= 8 ? "Very High" : selected.score >= 6 ? "High" : "Moderate"}
                </span>
              </div>
            </div>
          </div>

          {hasTransitions ? (
            <div>
              <div className="flex items-center gap-3 mb-5">
                <Zap className="w-4 h-4 text-amber-400" />
                <h3 className="text-slate-600 text-sm font-medium">
                  {currentData!.transitions.length} Recommended Transition Pathways
                </h3>
                <div className="flex-1 h-px bg-slate-200" />
              </div>
              <div className="space-y-3">
                {currentData!.transitions.map((t, i) => (
                  <TransitionCard key={i} transition={t} index={i} />
                ))}
              </div>

              {/* Legend */}
              <div className="mt-6 p-4 rounded-lg bg-white border border-slate-200 flex flex-wrap gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-teal-400" />
                  SFC = SkillsFuture Credit eligible
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-sky-400" />
                  Skills to develop shown as tags
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Costs shown before government subsidies
                </span>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400">
              <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-30" />
              <p className="text-sm">
                {selected.score < 5.5
                  ? "This occupation has low AI disruption risk — transition pathways are available for occupations with score ≥ 5.5."
                  : "Transition data for this occupation is still being generated. Please try again shortly."}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-16 text-slate-400">
          <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">Search for an occupation above to see its transition pathways.</p>
        </div>
      )}
    </section>
  );
}
