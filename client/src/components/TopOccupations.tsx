/**
 * TopOccupations — Top and bottom AI exposure occupations table
 * Dark Intelligence Dashboard
 */

import { useState } from "react";
import type { ExposedOccupation } from "@/hooks/useData";
import { scoreToColor, scoreToLabel } from "@/lib/scoreColor";

interface TopOccupationsProps {
  top: ExposedOccupation[];
  least: ExposedOccupation[];
}

export default function TopOccupations({ top, least }: TopOccupationsProps) {
  const [activeTab, setActiveTab] = useState<"high" | "low">("high");
  const [expanded, setExpanded] = useState<string | null>(null);

  const occupations = activeTab === "high" ? top : least;

  return (
    <section id="occupations" className="py-12 bg-card/30">
      <div className="container">
        {/* Section header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest px-2">
              Occupation Rankings
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Most & Least AI-Exposed Occupations
              </h2>
              <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
                Individual SSOC 2024 occupations ranked by AI exposure score. Click any row to
                see the scoring rationale.
              </p>
            </div>
            {/* Tab toggle */}
            <div className="flex rounded-lg overflow-hidden border border-slate-200 shrink-0">
              <button
                onClick={() => setActiveTab("high")}
                className={`px-4 py-2 text-xs font-medium transition-colors ${
                  activeTab === "high"
                    ? "text-slate-900"
                    : "text-muted-foreground hover:text-foreground bg-transparent"
                }`}
                style={
                  activeTab === "high"
                    ? { backgroundColor: `${scoreToColor(9)}30`, color: scoreToColor(9) }
                    : {}
                }
              >
                Highest Exposure
              </button>
              <button
                onClick={() => setActiveTab("low")}
                className={`px-4 py-2 text-xs font-medium transition-colors border-l border-slate-200 ${
                  activeTab === "low"
                    ? "text-slate-900"
                    : "text-muted-foreground hover:text-foreground bg-transparent"
                }`}
                style={
                  activeTab === "low"
                    ? { backgroundColor: `${scoreToColor(1)}30`, color: scoreToColor(1) }
                    : {}
                }
              >
                Lowest Exposure
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-lg border border-slate-200 overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-12 gap-3 px-4 py-3 bg-slate-100 border-b border-slate-200 text-xs font-medium text-muted-foreground uppercase tracking-wide">
            <div className="col-span-1">#</div>
            <div className="col-span-1">Code</div>
            <div className="col-span-5">Occupation</div>
            <div className="col-span-2 text-center">Score</div>
            <div className="col-span-3">Tier</div>
          </div>

          {/* Table rows */}
          {occupations.map((occ, i) => {
            const color = scoreToColor(occ.score);
            const isExpanded = expanded === occ.code;

            return (
              <div key={occ.code}>
                <div
                  className="grid grid-cols-12 gap-3 px-4 py-3 border-b border-slate-100 hover:bg-slate-50 cursor-pointer transition-colors"
                  onClick={() => setExpanded(isExpanded ? null : occ.code)}
                >
                  <div className="col-span-1 text-xs font-mono text-muted-foreground self-center">
                    {i + 1}
                  </div>
                  <div className="col-span-1 text-xs font-mono text-muted-foreground self-center">
                    {occ.code}
                  </div>
                  <div className="col-span-5 text-sm text-foreground self-center font-medium">
                    {occ.title}
                  </div>
                  <div className="col-span-2 flex justify-center self-center">
                    <span
                      className="score-badge"
                      style={{
                        backgroundColor: `${color}20`,
                        color: color,
                        border: `1px solid ${color}40`,
                        boxShadow: `0 0 8px ${color}20`,
                      }}
                    >
                      {occ.score.toFixed(1)}
                    </span>
                  </div>
                  <div className="col-span-3 self-center">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded overflow-hidden">
                        <div
                          className="h-full rounded"
                          style={{
                            width: `${(occ.score / 10) * 100}%`,
                            backgroundColor: color,
                          }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-14 shrink-0">
                        {scoreToLabel(occ.score)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Expanded rationale */}
                {isExpanded && occ.rationale && (
                  <div
                    className="px-4 py-3 border-b border-slate-100 text-xs text-muted-foreground"
                    style={{ backgroundColor: `${color}08` }}
                  >
                    <span className="font-medium text-foreground">Rationale: </span>
                    {occ.rationale}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Benchmark reference */}
        <div className="mt-6 p-4 rounded-lg border border-slate-200 bg-card">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-3">
            Anthropic Benchmark Reference Points
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { title: "Roofer / Janitor", score: "0–1", desc: "Entirely physical work" },
              { title: "Nurse / Retail Worker", score: "4–5", desc: "Mixed physical & digital" },
              { title: "Software Dev / Paralegal", score: "8–9", desc: "Highly digital knowledge work" },
              { title: "Medical Transcriptionist", score: "10", desc: "Entirely digital output" },
            ].map((ref, i) => (
              <div
                key={i}
                className="p-3 rounded border border-slate-200"
                style={{
                  borderLeftColor: scoreToColor(parseFloat(ref.score.split("–")[0]) || 10),
                  borderLeftWidth: "3px",
                }}
              >
                <div
                  className="text-sm font-mono font-bold mb-1"
                  style={{
                    color: scoreToColor(parseFloat(ref.score.split("–")[0]) || 10),
                  }}
                >
                  {ref.score}
                </div>
                <div className="text-xs font-medium text-foreground">{ref.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{ref.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
