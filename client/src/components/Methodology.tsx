/*
 * Methodology.tsx
 * Design: Dark Intelligence Dashboard — Aptos headers, JetBrains Mono data
 * Defines the AI exposure scoring framework used across all 1,001 SSOC occupations.
 * Covers: rubric dimensions, scoring process, anchor examples, limitations.
 */

import { useState } from "react";
import {
  BookOpen, ChevronDown, ChevronUp, AlertTriangle, CheckCircle2,
  Cpu, FileText, Users, Zap, Scale, BarChart3, Info
} from "lucide-react";

// ─── Scoring Dimensions ───────────────────────────────────────────────────────

const DIMENSIONS = [
  {
    id: "work_product",
    label: "Work Product Digitality",
    weight: 25,
    icon: FileText,
    color: "text-violet-400",
    bg: "bg-violet-100 border-violet-200",
    description:
      "Is the primary output of the role fundamentally digital — text, code, data, images, audio — or is it physical? Roles whose entire work product exists as digital information score highest.",
    low: "Physical output: bricklaying, surgery, food preparation, physical security patrol",
    high: "Entirely digital output: software code, financial reports, legal briefs, transcription, data analysis",
  },
  {
    id: "task_structure",
    label: "Task Codifiability & Structure",
    weight: 20,
    icon: Cpu,
    color: "text-sky-400",
    bg: "bg-sky-100 border-sky-200",
    description:
      "Can the tasks within the role be expressed as clear rules, patterns, or instructions that an LLM can follow? Highly structured, rule-based cognitive tasks score higher than tasks requiring tacit, embodied, or contextual judgment.",
    low: "Tacit judgment: emergency triage, skilled trades diagnosis, social work case assessment",
    high: "Codifiable rules: data entry, document drafting, code review, financial modelling, scheduling",
  },
  {
    id: "information_processing",
    label: "Information Processing Intensity",
    weight: 20,
    icon: BarChart3,
    color: "text-amber-400",
    bg: "bg-amber-100 border-amber-200",
    description:
      "What proportion of working time involves reading, writing, analysing, or synthesising information? Roles that are primarily information-processing — rather than physical manipulation or interpersonal service — are more exposed.",
    low: "Primarily physical: machine operation, construction, food service, cleaning",
    high: "Primarily information: research, legal analysis, financial advisory, software development",
  },
  {
    id: "human_interaction",
    label: "Human Interaction Requirement",
    weight: 15,
    icon: Users,
    color: "text-emerald-400",
    bg: "bg-emerald-100 border-emerald-200",
    description:
      "Does the role require high-trust, emotionally complex, or legally accountable human-to-human interaction that cannot be delegated to AI? Roles requiring physical presence, empathy, or fiduciary accountability score lower.",
    low: "High human dependency: counsellor, nurse, judge, teacher (classroom), social worker",
    high: "Low human dependency: data entry clerk, transcriptionist, back-office analyst, coder",
  },
  {
    id: "creative_judgment",
    label: "Creative & Strategic Judgment",
    weight: 10,
    icon: Zap,
    color: "text-rose-400",
    bg: "bg-rose-500/10 border-rose-200",
    description:
      "Does the role require novel problem-solving, strategic decision-making under uncertainty, or creative originality that goes beyond pattern-matching? Roles requiring genuine novelty and accountability score lower.",
    low: "High originality required: CEO strategy, R&D scientist, architect, artist, policy maker",
    high: "Routine cognitive: data entry, report formatting, standard legal drafting, scheduling",
  },
  {
    id: "tool_access",
    label: "AI Tool Accessibility",
    weight: 10,
    icon: Scale,
    color: "text-teal-400",
    bg: "bg-teal-100 border-teal-200",
    description:
      "Are mature AI tools already available — or rapidly emerging — that directly address the core tasks of this role? Roles with active, production-ready AI tooling score higher than those where AI is still experimental.",
    low: "No mature AI tools: plumber, electrician, chef, physiotherapist",
    high: "Mature AI tools available: software developer (Copilot), paralegal (Harvey), analyst (GPT-4), transcriptionist (Whisper)",
  },
];

// ─── Score Anchors ────────────────────────────────────────────────────────────

const ANCHORS = [
  {
    range: "0–1",
    label: "Minimal",
    color: "bg-teal-500",
    text: "text-teal-400",
    border: "border-teal-500/30",
    bg: "bg-teal-500/8",
    examples: ["Roofer (9111)", "Refuse collector (9121)", "Janitor (9112)", "Agricultural labourer (6210)"],
    rationale:
      "Work is entirely physical, performed outdoors or in unstructured environments. No digital work product. AI cannot replicate dexterity, physical presence, or real-world manipulation at this level.",
  },
  {
    range: "2–3",
    label: "Low",
    color: "bg-green-500",
    text: "text-green-400",
    border: "border-green-500/30",
    bg: "bg-green-500/8",
    examples: ["Bus driver (8331)", "Security guard (5414)", "Cook (5120)", "Electrician (7411)"],
    rationale:
      "Primarily physical or interpersonal work with some digital components (scheduling, logging). AI can assist with planning and documentation but cannot replace the core physical or safety-critical function.",
  },
  {
    range: "3–5",
    label: "Moderate-Low",
    color: "bg-lime-500",
    text: "text-lime-400",
    border: "border-lime-500/30",
    bg: "bg-lime-500/8",
    examples: ["Registered nurse (2221)", "Retail salesperson (5223)", "Primary school teacher (2331)", "Police officer (5411)"],
    rationale:
      "Mixed roles with significant physical presence, interpersonal trust, or legal accountability alongside information processing. AI augments documentation, scheduling, and research but cannot replace the human-facing core.",
  },
  {
    range: "5–7",
    label: "Moderate-High",
    color: "bg-amber-500",
    text: "text-amber-400",
    border: "border-amber-200",
    bg: "bg-amber-500/8",
    examples: ["Accountant (2411)", "HR manager (1212)", "Marketing manager (1221)", "Civil engineer (2142)"],
    rationale:
      "Primarily information-based roles with significant structured cognitive work. AI can automate a large share of tasks — drafting, analysis, modelling — but judgment, client relationships, and accountability remain human.",
  },
  {
    range: "7–9",
    label: "High",
    color: "bg-orange-500",
    text: "text-orange-400",
    border: "border-orange-200",
    bg: "bg-orange-500/8",
    examples: ["Software developer (2512)", "Financial analyst (2413)", "Paralegal (3411)", "Data analyst (2123)", "Digital marketer (2431)"],
    rationale:
      "Roles where the majority of work is digital, structured, and information-intensive. AI tools are already reshaping task composition. Workers who adopt AI can dramatically expand their scope; those who do not face displacement risk.",
  },
  {
    range: "9–10",
    label: "Very High",
    color: "bg-red-500",
    text: "text-red-400",
    border: "border-red-200",
    bg: "bg-red-500/8",
    examples: ["Medical transcriptionist (4121)", "Data entry clerk (4132)", "AI/ML engineer (2514)", "Applications programmer (2514)"],
    rationale:
      "Work product is entirely digital, tasks are highly codifiable, and mature AI tools already perform the core function at or above human level. Roles face significant restructuring or consolidation. Upskilling is urgent.",
  },
];

// ─── Scoring Process ──────────────────────────────────────────────────────────

const PROCESS_STEPS = [
  {
    step: 1,
    title: "SSOC Description Extraction",
    detail:
      "Each of the 1,001 five-digit SSOC 2024 occupation codes was extracted from the SingStat Detailed Definitions workbook, including the full task list, skill requirements, and example job titles.",
  },
  {
    step: 2,
    title: "Anthropic Framework Alignment",
    detail:
      "The scoring rubric was constructed by operationalising Anthropic's Labor Market Impacts research (2025), which defines AI exposure as the degree to which an occupation's tasks can be performed or substantially assisted by a large language model. The six dimensions above were derived from Anthropic's task-level analysis.",
  },
  {
    step: 3,
    title: "LLM Scoring with GPT-4.1-mini",
    detail:
      "Each occupation's full SSOC description was submitted to GPT-4.1-mini with a structured prompt instructing the model to score the occupation 0–10 on each of the six dimensions, then compute a weighted composite. The model was also required to provide a one-sentence rationale for the composite score.",
  },
  {
    step: 4,
    title: "Anchor Calibration",
    detail:
      "The prompt included explicit anchor examples (roofer = 0.5, nurse = 4.5, software developer = 9.0, medical transcriptionist = 10.0) drawn from Anthropic's published benchmark to ensure consistency across the 1,001 occupations.",
  },
  {
    step: 5,
    title: "Employment Weighting",
    detail:
      "Individual occupation scores were mapped to MOM's 2024 Labour Force Survey employment figures at the major group level (9 SSOC groups). The employment-weighted average of 4.76/10 was computed as a population-weighted mean across all 2,367K employed Singapore residents.",
  },
  {
    step: 6,
    title: "Demographic Cross-Tabulation",
    detail:
      "AI exposure scores were cross-tabulated against MOM's demographic breakdowns (age group, sex, highest qualification) using the major group employment distributions as the linking key, producing exposure estimates by demographic segment.",
  },
];

// ─── Limitations ──────────────────────────────────────────────────────────────

const LIMITATIONS = [
  {
    icon: AlertTriangle,
    color: "text-amber-400",
    title: "Model-Generated Estimates",
    text: "Scores are produced by an LLM evaluating SSOC descriptions — they represent theoretical task-level AI feasibility, not empirically observed displacement rates. They should be treated as directional estimates, not precise measurements.",
  },
  {
    icon: AlertTriangle,
    color: "text-amber-400",
    title: "Major-Group Employment Mapping",
    text: "MOM's published employment data is available at the major group level (9 groups), not at the five-digit SSOC level. Demographic cross-tabulations assume uniform within-group distributions, which introduces approximation error.",
  },
  {
    icon: AlertTriangle,
    color: "text-amber-400",
    title: "Exposure ≠ Displacement",
    text: "A high AI exposure score indicates that AI can perform or substantially assist the tasks in a role — it does not predict job loss. Complementarity effects, wage adjustments, and new task creation may offset or reverse displacement pressures.",
  },
  {
    icon: AlertTriangle,
    color: "text-amber-400",
    title: "Static Snapshot",
    text: "Scores reflect AI capabilities as of early 2025. The frontier is advancing rapidly; roles currently scored as moderate may shift to high exposure as new models and tools emerge. The framework should be re-run annually.",
  },
  {
    icon: CheckCircle2,
    color: "text-emerald-400",
    title: "Consistent Calibration",
    text: "All 1,001 occupations were scored using the same prompt, model, and anchor examples in a single batch run, ensuring internal consistency. The distribution of scores (344 Minimal · 242 Low · 202 Moderate · 203 High · 10 Very High) is broadly consistent with Anthropic's published findings for comparable economies.",
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function Methodology() {
  const [expandedDim, setExpandedDim] = useState<string | null>("work_product");
  const [expandedStep, setExpandedStep] = useState<number | null>(1);

  return (
    <section id="methodology" className="py-20 border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-4">

        {/* Section header */}
        <div className="mb-12">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-[0.2em] mb-3">
            SSOC 2024 · MOM LFS · Anthropic Framework
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-3" style={{ fontFamily: "'Aptos', 'Plus Jakarta Sans', sans-serif" }}>
            Exposure Score Methodology
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed max-w-2xl">
            Each of the 1,001 SSOC 2024 occupations was scored 0–10 on AI exposure using a
            six-dimension rubric operationalised from Anthropic's Labor Market Impacts research (2025).
            Scores reflect the theoretical degree to which an occupation's tasks can be performed or
            substantially assisted by a large language model — not the probability of job loss.
          </p>
        </div>

        {/* Score scale visual */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 mb-10">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-4">Score Scale — 0 to 10</div>
          <div className="flex gap-0.5 h-8 rounded-lg overflow-hidden mb-4">
            {ANCHORS.map((a) => (
              <div key={a.range} className={`${a.color} flex-1 opacity-85`} />
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {ANCHORS.map((a) => (
              <div key={a.range} className={`rounded-xl border ${a.border} ${a.bg} p-3`}>
                <div className={`text-xs font-bold font-mono ${a.text} mb-0.5`}>{a.range}</div>
                <div className="text-[10px] font-semibold text-slate-600 mb-1.5">{a.label}</div>
                <div className="space-y-0.5">
                  {a.examples.slice(0, 2).map((ex, i) => (
                    <div key={i} className="text-[9px] text-slate-400 font-mono leading-tight">{ex}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Two-column layout: dimensions + anchors */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">

          {/* Scoring Dimensions */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Scale className="w-4 h-4 text-violet-400" />
              <h3 className="text-sm font-bold text-slate-900" style={{ fontFamily: "'Aptos', 'Plus Jakarta Sans', sans-serif" }}>
                Six Scoring Dimensions
              </h3>
              <span className="text-[10px] font-mono text-slate-400 ml-auto">Weighted composite 0–10</span>
            </div>
            <div className="space-y-2">
              {DIMENSIONS.map((dim) => {
                const Icon = dim.icon;
                const open = expandedDim === dim.id;
                return (
                  <div key={dim.id} className={`rounded-xl border ${open ? dim.bg : "border-slate-200 bg-white"} overflow-hidden transition-all`}>
                    <button
                      className="w-full flex items-center gap-3 p-3 text-left"
                      onClick={() => setExpandedDim(open ? null : dim.id)}
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${open ? dim.bg : "bg-slate-100"}`}>
                        <Icon className={`w-3.5 h-3.5 ${open ? dim.color : "text-slate-400"}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-xs font-semibold ${open ? "text-slate-900" : "text-slate-500"}`}>{dim.label}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <div className={`text-[10px] font-mono ${open ? dim.color : "text-slate-400"}`}>{dim.weight}%</div>
                        {open
                          ? <ChevronUp className="w-3 h-3 text-slate-400" />
                          : <ChevronDown className="w-3 h-3 text-slate-300" />}
                      </div>
                    </button>
                    {open && (
                      <div className="px-3 pb-3 space-y-2.5">
                        <p className="text-xs text-slate-500 leading-relaxed">{dim.description}</p>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="rounded-lg bg-teal-500/8 border border-teal-200 p-2.5">
                            <div className="text-[9px] font-mono text-teal-400/60 uppercase tracking-wider mb-1">Low Exposure</div>
                            <p className="text-[10px] text-slate-500 leading-relaxed">{dim.low}</p>
                          </div>
                          <div className="rounded-lg bg-red-500/8 border border-red-500/15 p-2.5">
                            <div className="text-[9px] font-mono text-red-400/60 uppercase tracking-wider mb-1">High Exposure</div>
                            <p className="text-[10px] text-slate-500 leading-relaxed">{dim.high}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Anchor Examples Detail */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-bold text-slate-900" style={{ fontFamily: "'Aptos', 'Plus Jakarta Sans', sans-serif" }}>
                Anchor Examples & Rationale
              </h3>
              <span className="text-[10px] font-mono text-slate-400 ml-auto">From Anthropic benchmark</span>
            </div>
            <div className="space-y-2">
              {ANCHORS.map((a) => (
                <div key={a.range} className={`rounded-xl border ${a.border} ${a.bg} p-3`}>
                  <div className="flex items-start gap-3">
                    <div className={`shrink-0 w-12 text-center`}>
                      <div className={`text-sm font-bold font-mono ${a.text}`}>{a.range}</div>
                      <div className={`text-[9px] font-mono ${a.text} opacity-60`}>{a.label}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap gap-1 mb-1.5">
                        {a.examples.map((ex, i) => (
                          <span key={i} className="text-[9px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">{ex}</span>
                        ))}
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed">{a.rationale}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scoring Process */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Cpu className="w-4 h-4 text-sky-400" />
            <h3 className="text-sm font-bold text-slate-900" style={{ fontFamily: "'Aptos', 'Plus Jakarta Sans', sans-serif" }}>
              Scoring Process
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {PROCESS_STEPS.map((s) => {
              const open = expandedStep === s.step;
              return (
                <button
                  key={s.step}
                  onClick={() => setExpandedStep(open ? null : s.step)}
                  className={`text-left rounded-xl border p-4 transition-all ${
                    open
                      ? "border-sky-500/30 bg-sky-500/8"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold font-mono ${open ? "bg-sky-500/30 text-sky-700" : "bg-slate-200 text-slate-400"}`}>
                      {s.step}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className={`text-xs font-semibold mb-1 ${open ? "text-slate-900" : "text-slate-500"}`}>{s.title}</div>
                      {open && <p className="text-[10px] text-slate-500 leading-relaxed">{s.detail}</p>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Limitations & Caveats */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Info className="w-4 h-4 text-slate-400" />
            <h3 className="text-sm font-bold text-slate-900" style={{ fontFamily: "'Aptos', 'Plus Jakarta Sans', sans-serif" }}>
              Limitations & Caveats
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {LIMITATIONS.map((l, i) => {
              const Icon = l.icon;
              return (
                <div key={i} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="flex items-start gap-2.5">
                    <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${l.color}`} />
                    <div>
                      <div className="text-xs font-semibold text-slate-600 mb-1">{l.title}</div>
                      <p className="text-[10px] text-slate-400 leading-relaxed">{l.text}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Formula box */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-3">Composite Score Formula</div>
          <div className="font-mono text-sm text-slate-600 leading-loose">
            <span className="text-violet-700">AI_Exposure</span>
            <span className="text-slate-400"> = </span>
            <span className="text-sky-700">0.25</span>
            <span className="text-slate-400"> × </span>
            <span className="text-slate-500">WorkProductDigitality</span>
            <span className="text-slate-400"> + </span>
            <span className="text-sky-700">0.20</span>
            <span className="text-slate-400"> × </span>
            <span className="text-slate-500">TaskCodifiability</span>
            <span className="text-slate-400"> + </span>
            <span className="text-sky-700">0.20</span>
            <span className="text-slate-400"> × </span>
            <span className="text-slate-500">InfoProcessingIntensity</span>
            <br />
            <span className="text-slate-400 ml-32">+ </span>
            <span className="text-sky-700">0.15</span>
            <span className="text-slate-400"> × </span>
            <span className="text-slate-500">(1 − HumanInteractionReq)</span>
            <span className="text-slate-400"> + </span>
            <span className="text-sky-700">0.10</span>
            <span className="text-slate-400"> × </span>
            <span className="text-slate-500">(1 − CreativeJudgment)</span>
            <span className="text-slate-400"> + </span>
            <span className="text-sky-700">0.10</span>
            <span className="text-slate-400"> × </span>
            <span className="text-slate-500">AIToolAccessibility</span>
          </div>
          <div className="mt-3 text-[10px] text-slate-400 font-mono">
            All sub-dimensions scored 0–10 · Composite rounded to 1 decimal place · Scored by GPT-4.1-mini with Anthropic anchor calibration
          </div>
        </div>

      </div>
    </section>
  );
}
