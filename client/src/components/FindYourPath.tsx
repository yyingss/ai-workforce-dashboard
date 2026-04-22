/**
 * FindYourPath — Interactive ICT Career Matching Tool
 * Matches a user's current non-ICT profession to the most suitable ICT roles
 * based on transferable skills and AI augmentation potential.
 *
 * Design: Professional light theme, Aptos font, consistent with ICTSkillsFramework section.
 */

import { useEffect, useState, useMemo, useRef } from "react";
import {
  Search,
  Sparkles,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Clock,
  BookOpen,
  Target,
  Zap,
  GraduationCap,
  TrendingUp,
  Users,
  Compass,
  CheckCircle2,
  Landmark,
  Building2,
  Megaphone,
  Settings,
  Scale,
  HeartPulse,
  BarChart3,
  Palette,
  Handshake,
  PenTool,
  HeartHandshake,
  ClipboardList,
  FileCheck,
  Calculator,
  GanttChart,
  CalendarDays,
  LineChart,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/* ─── Types ─── */
interface TrainingCourse {
  course: string;
  provider: string;
  duration: string;
  sfc: boolean;
}

interface RoleMatch {
  role: string;
  track: string;
  track_color: string;
  accessibility: "very_high" | "high" | "medium" | "low";
  match_score: number;
  why_match: string;
  ai_bridge: string[];
  timeline: string;
  remaining_gap: string;
  training: TrainingCourse[];
}

interface Profession {
  id: string;
  title: string;
  domain: string;
  icon: string;
  transferable_skills: string[];
  matches: RoleMatch[];
}

interface PathData {
  professions: Profession[];
  domains: { id: string; label: string; icon: string }[];
}

/* ─── Icon Map ─── */
const ICON_MAP: Record<string, LucideIcon> = {
  landmark: Landmark,
  "file-check": FileCheck,
  megaphone: Megaphone,
  settings: Settings,
  scale: Scale,
  users: Users,
  "graduation-cap": GraduationCap,
  "heart-pulse": HeartPulse,
  calculator: Calculator,
  "pen-tool": PenTool,
  "gantt-chart": GanttChart,
  handshake: Handshake,
  "bar-chart-3": BarChart3,
  palette: Palette,
  "building-2": Building2,
  "heart-handshake": HeartHandshake,
  "calendar-days": CalendarDays,
  "line-chart": LineChart,
  "clipboard-list": ClipboardList,
  "shield-check": ShieldCheck,
};

const ACCESS_CONFIG = {
  very_high: { label: "Very High", color: "text-emerald-700", bg: "bg-emerald-50", border: "border-emerald-200", dot: "bg-emerald-500" },
  high: { label: "High", color: "text-teal-700", bg: "bg-teal-50", border: "border-teal-200", dot: "bg-teal-500" },
  medium: { label: "Medium", color: "text-amber-700", bg: "bg-amber-50", border: "border-amber-200", dot: "bg-amber-500" },
  low: { label: "Low", color: "text-slate-600", bg: "bg-slate-50", border: "border-slate-200", dot: "bg-slate-400" },
};

const TRACK_COLORS: Record<string, { bg: string; border: string; text: string; light: string }> = {
  violet: { bg: "bg-violet-100", border: "border-violet-300", text: "text-violet-700", light: "bg-violet-50" },
  blue: { bg: "bg-blue-100", border: "border-blue-300", text: "text-blue-700", light: "bg-blue-50" },
  emerald: { bg: "bg-emerald-100", border: "border-emerald-300", text: "text-emerald-700", light: "bg-emerald-50" },
  amber: { bg: "bg-amber-100", border: "border-amber-300", text: "text-amber-700", light: "bg-amber-50" },
  red: { bg: "bg-red-100", border: "border-red-300", text: "text-red-700", light: "bg-red-50" },
  slate: { bg: "bg-slate-100", border: "border-slate-300", text: "text-slate-700", light: "bg-slate-50" },
  teal: { bg: "bg-teal-100", border: "border-teal-300", text: "text-teal-700", light: "bg-teal-50" },
  pink: { bg: "bg-pink-100", border: "border-pink-300", text: "text-pink-700", light: "bg-pink-50" },
};

/* ─── Match Score Ring ─── */
function ScoreRing({ score, size = 64 }: { score: number; size?: number }) {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 90 ? "#059669" : score >= 80 ? "#0d9488" : score >= 70 ? "#d97706" : "#94a3b8";

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#e2e8f0" strokeWidth={4} />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none"
          stroke={color} strokeWidth={4} strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <span className="absolute text-sm font-bold font-mono" style={{ color }}>{score}%</span>
    </div>
  );
}

/* ─── Role Match Card ─── */
function MatchCard({ match, rank }: { match: RoleMatch; rank: number }) {
  const [expanded, setExpanded] = useState(false);
  const ac = ACCESS_CONFIG[match.accessibility];
  const tc = TRACK_COLORS[match.track_color] || TRACK_COLORS.slate;

  return (
    <div className={`rounded-xl border transition-all duration-300 ${expanded ? "border-blue-200 shadow-md" : "border-slate-200 hover:border-slate-300 hover:shadow-sm"} bg-white`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-5 text-left"
      >
        <div className="flex items-start gap-4">
          {/* Score Ring */}
          <div className="shrink-0">
            <ScoreRing score={match.match_score} />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1.5">
              <span className="text-xs font-mono text-slate-400">#{rank}</span>
              <span className="text-base font-semibold text-slate-800">{match.role}</span>
            </div>

            <div className="flex items-center gap-2 flex-wrap mb-2">
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${tc.bg} ${tc.text} ${tc.border} border`}>
                {match.track}
              </span>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${ac.bg} ${ac.color} ${ac.border} border`}>
                {ac.label} Accessibility
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{match.why_match}</p>

            <div className="flex items-center gap-4 mt-2.5">
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <Clock className="w-3 h-3" />
                <span>{match.timeline}</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-slate-400">
                <Zap className="w-3 h-3" />
                <span>{match.ai_bridge.length} AI tools</span>
              </div>
            </div>
          </div>

          {/* Expand Toggle */}
          <div className="shrink-0 mt-1">
            {expanded ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </div>
        </div>
      </button>

      {/* Expanded Detail */}
      {expanded && (
        <div className="px-5 pb-5 space-y-4 border-t border-slate-100 pt-4">
          {/* AI Bridge */}
          <div className={`p-4 rounded-lg ${tc.light} border ${tc.border}`}>
            <div className="flex items-center gap-1.5 mb-2.5">
              <Sparkles className={`w-3.5 h-3.5 ${tc.text}`} />
              <span className={`text-[11px] font-semibold ${tc.text} uppercase tracking-wider`}>AI Tools That Bridge the Gap</span>
            </div>
            <div className="space-y-1.5">
              {match.ai_bridge.map((tool, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Zap className="w-3 h-3 text-amber-500 mt-0.5 shrink-0" />
                  <span className="text-xs text-slate-600">{tool}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Remaining Gap */}
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-1.5 mb-2">
              <Target className="w-3.5 h-3.5 text-slate-500" />
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Remaining Skill Gap</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{match.remaining_gap}</p>
          </div>

          {/* Training */}
          {match.training.length > 0 && (
            <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
              <div className="flex items-center gap-1.5 mb-2.5">
                <GraduationCap className="w-3.5 h-3.5 text-blue-600" />
                <span className="text-[11px] font-semibold text-blue-600 uppercase tracking-wider">Suggested Training</span>
              </div>
              <div className="space-y-2">
                {match.training.map((t, i) => (
                  <div key={i} className="flex items-start justify-between gap-3 p-2.5 rounded-lg bg-white border border-blue-100">
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-700">{t.course}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{t.provider} · {t.duration}</div>
                    </div>
                    {t.sfc && (
                      <span className="shrink-0 text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 border border-emerald-200">
                        SFC
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Timeline */}
          <div className="flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-100">
            <Clock className="w-4 h-4 text-blue-500 shrink-0" />
            <div>
              <span className="text-[11px] font-semibold text-slate-700">Estimated Transition Timeline: </span>
              <span className="text-[11px] font-bold text-blue-700">{match.timeline}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Profession Selector Card ─── */
function ProfessionCard({
  profession,
  isSelected,
  onClick,
}: {
  profession: Profession;
  isSelected: boolean;
  onClick: () => void;
}) {
  const Icon = ICON_MAP[profession.icon] || Compass;
  const bestScore = Math.max(...profession.matches.map((m) => m.match_score));

  return (
    <button
      onClick={onClick}
      className={`w-full p-3.5 rounded-xl border text-left transition-all duration-200 ${
        isSelected
          ? "border-blue-400 bg-blue-50 shadow-md ring-2 ring-blue-200"
          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
          isSelected ? "bg-blue-100" : "bg-slate-100"
        }`}>
          <Icon className={`w-4 h-4 ${isSelected ? "text-blue-600" : "text-slate-500"}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className={`text-sm font-semibold truncate ${isSelected ? "text-blue-800" : "text-slate-700"}`}>
            {profession.title}
          </div>
          <div className="text-[10px] text-slate-400 truncate">{profession.domain}</div>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-[10px] text-slate-400">Best match</div>
          <div className={`text-sm font-bold font-mono ${bestScore >= 90 ? "text-emerald-600" : bestScore >= 80 ? "text-teal-600" : "text-amber-600"}`}>
            {bestScore}%
          </div>
        </div>
      </div>
    </button>
  );
}

/* ─── Main Component ─── */
export default function FindYourPath() {
  const [data, setData] = useState<PathData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [domainFilter, setDomainFilter] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/find_your_path.json")
      .then((r) => r.json())
      .then((d: PathData) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredProfessions = useMemo(() => {
    if (!data) return [];
    let list = data.professions;
    if (domainFilter) {
      list = list.filter((p) => p.domain === domainFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.domain.toLowerCase().includes(q) ||
          p.transferable_skills.some((s) => s.toLowerCase().includes(q))
      );
    }
    return list;
  }, [data, searchQuery, domainFilter]);

  const selectedProfession = useMemo(() => {
    if (!data || !selectedId) return null;
    return data.professions.find((p) => p.id === selectedId) || null;
  }, [data, selectedId]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    // Scroll to results after a brief delay
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  };

  const uniqueDomains = useMemo(() => {
    if (!data) return [];
    const domains = Array.from(new Set(data.professions.map((p) => p.domain)));
    return domains.sort();
  }, [data]);

  if (loading) {
    return (
      <section id="find-your-path" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
        <div className="flex items-center justify-center py-12">
          <div className="w-8 h-8 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
        </div>
      </section>
    );
  }

  if (!data) return null;

  return (
    <section id="find-your-path" className="px-4 md:px-8 py-20 max-w-7xl mx-auto">
      {/* ─── Section Header ─── */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-px bg-amber-400" />
          <span className="text-xs font-mono text-amber-500 uppercase tracking-[0.2em]">Tool 2 of 4</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Find Your Path into ICT
        </h2>
        <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-3xl">
          Select your current profession to discover which ICT roles are most accessible to you with AI augmentation.
          Each match includes a compatibility score, the AI tools that bridge the gap, estimated transition timeline,
          and SkillsFuture-eligible training courses.
        </p>
        <div className="mt-4 flex items-center gap-3 text-[11px] text-slate-400">
          <button onClick={() => document.getElementById('ict-framework')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="text-amber-600 font-medium underline underline-offset-2 hover:text-amber-700">← ICT Framework</button>
          <span>·</span>
          <button onClick={() => document.getElementById('policy-scenarios')?.scrollIntoView({ behavior: 'smooth', block: 'start' })} className="text-amber-600 font-medium underline underline-offset-2 hover:text-amber-700">Policy Scenarios →</button>
        </div>
      </div>

      {/* ─── How It Works ─── */}
      <div className="mb-10 grid grid-cols-1 md:grid-cols-3 gap-3">
        {[
          { step: "1", title: "Select Your Profession", desc: "Choose your current role from 20 non-ICT professions across 14 domains", icon: Search },
          { step: "2", title: "Review Your Matches", desc: "See your top 3 ICT role matches ranked by compatibility score", icon: Target },
          { step: "3", title: "Plan Your Transition", desc: "Explore AI tools, training courses, and timelines for each path", icon: TrendingUp },
        ].map((item) => (
          <div key={item.step} className="p-4 rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center">
                <span className="text-xs font-bold font-mono text-blue-600">{item.step}</span>
              </div>
              <item.icon className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-sm font-semibold text-slate-700 mb-1">{item.title}</div>
            <div className="text-[11px] text-slate-400 leading-relaxed">{item.desc}</div>
          </div>
        ))}
      </div>

      {/* ─── Search & Filter ─── */}
      <div className="mb-6 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by profession, domain, or skill..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 transition-all"
          />
        </div>

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setDomainFilter(null)}
            className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${
              !domainFilter
                ? "bg-slate-800 text-white"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200"
            }`}
          >
            All Domains
          </button>
          {uniqueDomains.map((domain) => (
            <button
              key={domain}
              onClick={() => setDomainFilter(domainFilter === domain ? null : domain)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all ${
                domainFilter === domain
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200"
              }`}
            >
              {domain}
            </button>
          ))}
        </div>
      </div>

      {/* ─── Profession Grid ─── */}
      <div className="mb-8">
        <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-3">
          {filteredProfessions.length} profession{filteredProfessions.length !== 1 ? "s" : ""} available — select one to see your ICT matches
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {filteredProfessions.map((prof) => (
            <ProfessionCard
              key={prof.id}
              profession={prof}
              isSelected={selectedId === prof.id}
              onClick={() => handleSelect(prof.id)}
            />
          ))}
        </div>
        {filteredProfessions.length === 0 && (
          <div className="text-center py-8 text-sm text-slate-400">
            No professions match your search. Try a different keyword or clear the filter.
          </div>
        )}
      </div>

      {/* ─── Results ─── */}
      {selectedProfession && (
        <div ref={resultsRef} className="scroll-mt-24">
          {/* Selected Profession Banner */}
          <div className="mb-6 p-5 rounded-xl border border-blue-200 bg-gradient-to-r from-blue-50 to-slate-50">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                {(() => {
                  const Icon = ICON_MAP[selectedProfession.icon] || Compass;
                  return <Icon className="w-6 h-6 text-blue-600" />;
                })()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-lg font-bold text-slate-800 mb-1">{selectedProfession.title}</div>
                <div className="text-xs text-slate-400 mb-3">{selectedProfession.domain}</div>

                {/* Transferable Skills */}
                <div className="mb-1">
                  <span className="text-[10px] font-mono text-blue-500 uppercase tracking-wider">Your Transferable Skills</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProfession.transferable_skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 border border-blue-200 flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-2.5 h-2.5" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Match Cards */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 text-blue-500" />
              <h3 className="text-sm font-semibold text-slate-700">Your Top ICT Role Matches</h3>
              <span className="text-[10px] text-slate-400 font-mono">— ranked by compatibility</span>
            </div>
            <div className="space-y-3">
              {selectedProfession.matches.map((match, i) => (
                <MatchCard key={i} match={match} rank={i + 1} />
              ))}
            </div>
          </div>

          {/* Summary Insight */}
          <div className="mt-6 p-5 rounded-xl border border-emerald-200 bg-emerald-50">
            <div className="flex items-start gap-3">
              <Compass className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
              <div>
                <h4 className="text-sm font-semibold text-emerald-800 mb-2">Your Transition Summary</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  As a <span className="font-semibold text-slate-700">{selectedProfession.title}</span>, you have{" "}
                  <span className="font-semibold text-emerald-700">{selectedProfession.matches.length} viable ICT career paths</span> enabled by AI augmentation.
                  Your strongest match is <span className="font-semibold text-slate-700">{selectedProfession.matches[0].role}</span> with
                  a <span className="font-semibold text-emerald-700">{selectedProfession.matches[0].match_score}% compatibility score</span> and
                  an estimated transition timeline of <span className="font-semibold text-blue-700">{selectedProfession.matches[0].timeline}</span>.
                  {" "}All suggested training courses are SkillsFuture Credit eligible.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ─── Empty State ─── */}
      {!selectedProfession && (
        <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
          <Compass className="w-8 h-8 text-slate-300 mx-auto mb-3" />
          <div className="text-sm text-slate-400 mb-1">Select a profession above to discover your ICT career matches</div>
          <div className="text-[10px] text-slate-300">20 professions · 60 ICT role matches · AI-augmented pathways</div>
        </div>
      )}

      {/* ─── Source ─── */}
      <div className="mt-8 text-[10px] text-slate-400 italic">
        Matching based on IMDA Skills Framework for ICT (2024) and AI augmentation analysis (2024–2026).
        Compatibility scores are indicative, combining transferable skill overlap, AI tool availability, and role accessibility.
        Training courses are representative — visit <a href="https://www.myskillsfuture.gov.sg" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-500">MySkillsFuture.gov.sg</a> for the latest listings.
      </div>
    </section>
  );
}
