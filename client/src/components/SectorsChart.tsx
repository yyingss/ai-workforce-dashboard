/**
 * SectorsChart — Employment in AI-Exposed Sectors
 * Design: Dark Intelligence Dashboard
 *
 * Upgraded to a dual-axis matrix: AI exposure score (x) vs employment share (y),
 * with a horizontal bar chart for the ranked breakdown.
 */

import { useState } from "react";
import type { GroupExposure } from "@/hooks/useData";
import { scoreToColor, formatNumber } from "@/lib/scoreColor";

interface SectorsChartProps {
  groupExposure: GroupExposure[];
}

const RISK_LABELS: Record<string, string> = {
  "Managers": "Decision-making & strategy roles increasingly augmented by AI analytics",
  "Professionals": "Knowledge work, research, and analysis highly exposed to LLM capabilities",
  "Technicians & Associate Professionals": "Technical support and semi-professional tasks partially automatable",
  "Clerical Support Workers": "Routine data entry, scheduling, and administrative tasks at high risk",
  "Service & Sales Workers": "Customer-facing roles partially protected by human interaction requirement",
  "Craftsmen & Related Trades Workers": "Manual dexterity and on-site work provide strong AI resistance",
  "Plant & Machine Operators & Assemblers": "Physical operation and safety-critical tasks limit AI substitution",
  "Agricultural & Related Workers": "Outdoor, sensory, and biological tasks remain largely beyond AI frontier",
  "Cleaners, Labourers & Related Workers": "Physical, unstructured environments provide strong AI resistance",
};

export default function SectorsChart({ groupExposure }: SectorsChartProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  const seen = new Set<string>();
  const unique = groupExposure.filter((g) => {
    if (seen.has(g.group)) return false;
    seen.add(g.group);
    return true;
  });

  const sorted = [...unique].sort((a, b) => b.avg_score - a.avg_score);
  const maxEmp = Math.max(...sorted.map((g) => g.employment));
  const totalEmp = sorted.reduce((s, g) => s + g.employment, 0);

  // Quadrant classification
  const avgScore = sorted.reduce((s, g) => s + g.avg_score, 0) / sorted.length;
  const avgEmp = totalEmp / sorted.length;

  const getQuadrant = (g: GroupExposure) => {
    const highScore = g.avg_score >= avgScore;
    const highEmp = g.employment >= avgEmp;
    if (highScore && highEmp) return { label: "Priority Focus", color: "text-red-400", bg: "bg-red-500/10 border-red-500/30" };
    if (highScore && !highEmp) return { label: "Monitor", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/30" };
    if (!highScore && highEmp) return { label: "Moderate Risk", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/30" };
    return { label: "Low Risk", color: "text-teal-400", bg: "bg-teal-500/10 border-teal-500/30" };
  };

  return (
    <section id="sectors" className="py-14 bg-card/20">
      <div className="container">
        {/* Section header */}
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-white/30 mb-2 font-mono">AI-Exposed Sectors</p>
          <h2
            className="text-2xl md:text-3xl font-bold text-white mb-3"
            style={{ fontFamily: "Aptos, 'Plus Jakarta Sans', sans-serif" }}
          >
            Employment in AI-Exposed Sectors
          </h2>
          <p className="text-white/50 max-w-2xl text-sm leading-relaxed">
            Nine major occupation groups ranked by AI exposure score. Bar width reflects total employment;
            the risk quadrant classifies each group by both exposure level and workforce scale.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Left: ranked bar chart */}
          <div className="xl:col-span-2 space-y-2">
            {sorted.map((group, i) => {
              const barWidth = (group.employment / maxEmp) * 100;
              const empShare = (group.employment / totalEmp) * 100;
              const color = scoreToColor(group.avg_score);
              const quad = getQuadrant(group);
              const isHovered = hovered === group.group;

              return (
                <div
                  key={group.group}
                  className={`rounded-xl border p-3 transition-all cursor-pointer ${
                    isHovered ? "border-white/20 bg-white/5" : "border-white/5 bg-white/[0.02] hover:border-white/10"
                  }`}
                  onMouseEnter={() => setHovered(group.group)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-white/25 w-4 shrink-0">{i + 1}</span>
                    <span className="text-sm font-medium text-white/90 flex-1 truncate">{group.group}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${quad.bg} ${quad.color} font-medium shrink-0`}>
                      {quad.label}
                    </span>
                    <span
                      className="text-sm font-bold font-mono shrink-0"
                      style={{ color }}
                    >
                      {group.avg_score.toFixed(1)}
                    </span>
                  </div>

                  {/* Bar */}
                  <div className="flex items-center gap-3">
                    <div className="w-4 shrink-0" />
                    <div className="flex-1 h-5 bg-white/5 rounded overflow-hidden relative">
                      <div
                        className="h-full rounded transition-all duration-700"
                        style={{
                          width: `${barWidth}%`,
                          background: `linear-gradient(to right, ${color.replace('rgb(', 'rgba(').replace(')', ', 0.3)')}, ${color.replace('rgb(', 'rgba(').replace(')', ', 0.6)')})`,
                        }}
                      />
                      <div className="absolute inset-0 flex items-center px-2">
                        <span className="text-xs font-mono text-white/60 ml-auto">
                          {formatNumber(group.employment)} · {empShare.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Hover detail */}
                  {isHovered && (
                    <div className="mt-2 ml-7 text-xs text-white/40 leading-relaxed">
                      {RISK_LABELS[group.group] || `${group.occ_count} occupations · ${group.high_exposure_pct.toFixed(0)}% score ≥ 6`}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: summary cards */}
          <div className="flex flex-col gap-4">
            {/* Quadrant legend */}
            <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
              <p className="text-xs font-mono uppercase tracking-widest text-white/30 mb-3">Risk Quadrants</p>
              <div className="space-y-2">
                {[
                  { label: "Priority Focus", color: "text-red-400", bg: "bg-red-500/10 border-red-500/30", desc: "High exposure + large workforce" },
                  { label: "Monitor", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/30", desc: "High exposure + smaller workforce" },
                  { label: "Moderate Risk", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/30", desc: "Lower exposure + large workforce" },
                  { label: "Low Risk", color: "text-teal-400", bg: "bg-teal-500/10 border-teal-500/30", desc: "Lower exposure + smaller workforce" },
                ].map((q) => (
                  <div key={q.label} className="flex items-start gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${q.bg} ${q.color} shrink-0 mt-0.5`}>{q.label}</span>
                    <span className="text-xs text-white/35">{q.desc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top 3 callouts */}
            {[
              {
                label: "Highest Exposure",
                group: sorted[0],
                note: "Avg score",
                val: `${sorted[0]?.avg_score.toFixed(1)}/10`,
              },
              {
                label: "Largest Workforce",
                group: [...sorted].sort((a, b) => b.employment - a.employment)[0],
                note: "Workers",
                val: formatNumber([...sorted].sort((a, b) => b.employment - a.employment)[0]?.employment),
              },
              {
                label: "Most Protected",
                group: sorted[sorted.length - 1],
                note: "Avg score",
                val: `${sorted[sorted.length - 1]?.avg_score.toFixed(1)}/10`,
              },
            ].map((item) => {
              const color = scoreToColor(item.group?.avg_score || 5);
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/8 bg-white/[0.02] p-4"
                  style={{ borderLeftColor: color, borderLeftWidth: 3 }}
                >
                  <p className="text-xs text-white/35 uppercase tracking-wide mb-1">{item.label}</p>
                  <p className="text-sm font-semibold text-white/90 leading-tight mb-1">
                    {item.group?.group.split(" ").slice(0, 3).join(" ")}
                  </p>
                  <p className="text-xs font-mono" style={{ color }}>
                    {item.note}: {item.val}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
