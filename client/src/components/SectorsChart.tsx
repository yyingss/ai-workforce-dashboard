/**
 * SectorsChart — Employment in AI-Exposed Sectors
 * Horizontal bar chart showing employment by occupation group with AI exposure score
 */

import type { GroupExposure } from "@/hooks/useData";
import { scoreToColor, formatNumber } from "@/lib/scoreColor";

interface SectorsChartProps {
  groupExposure: GroupExposure[];
}

export default function SectorsChart({ groupExposure }: SectorsChartProps) {
  // Deduplicate groups (agricultural and craftsmen share same mom_key)
  const seen = new Set<string>();
  const unique = groupExposure.filter((g) => {
    if (seen.has(g.group)) return false;
    seen.add(g.group);
    return true;
  });

  const sorted = [...unique].sort((a, b) => b.avg_score - a.avg_score);
  const maxEmp = Math.max(...sorted.map((g) => g.employment));
  const totalEmp = sorted.reduce((s, g) => s + g.employment, 0);

  return (
    <section id="sectors" className="py-12 bg-card/30">
      <div className="container">
        {/* Section header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px flex-1 bg-white/8" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest px-2">
              AI-Exposed Sectors
            </span>
            <div className="h-px flex-1 bg-white/8" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Employment in AI-Exposed Sectors
          </h2>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Occupation groups ranked by average AI exposure score. Bar width represents total
            employment; score badge shows average exposure across all occupations in that group.
          </p>
        </div>

        {/* Horizontal bar chart */}
        <div className="space-y-3">
          {sorted.map((group, i) => {
            const barWidth = (group.employment / maxEmp) * 100;
            const empShare = (group.employment / totalEmp) * 100;
            const color = scoreToColor(group.avg_score);

            return (
              <div key={group.group} className="group">
                <div className="flex items-center gap-3 mb-1.5">
                  <div className="w-6 h-6 rounded flex items-center justify-center text-xs font-mono font-bold bg-white/5 text-muted-foreground shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-foreground truncate">
                        {group.group}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs text-muted-foreground font-mono">
                          {formatNumber(group.employment)} ({empShare.toFixed(1)}%)
                        </span>
                        <span
                          className="score-badge text-xs"
                          style={{
                            backgroundColor: `${color}20`,
                            color: color,
                            border: `1px solid ${color}40`,
                          }}
                        >
                          {group.avg_score.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bar */}
                <div className="flex items-center gap-3">
                  <div className="w-6 shrink-0" />
                  <div className="flex-1 h-8 bg-white/5 rounded overflow-hidden relative">
                    <div
                      className="h-full rounded transition-all duration-700"
                      style={{
                        width: `${barWidth}%`,
                        background: `linear-gradient(to right, ${color}80, ${color})`,
                      }}
                    />
                    {/* High exposure % overlay */}
                    {group.high_exposure_pct > 0 && (
                      <div
                        className="absolute inset-y-0 left-0 flex items-center px-2"
                        style={{ width: `${barWidth}%` }}
                      >
                        <span className="text-xs font-mono text-white/80 ml-auto pr-2">
                          {group.high_exposure_pct.toFixed(0)}% high-exp
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Sub-info */}
                <div className="flex items-center gap-3 mt-1">
                  <div className="w-6 shrink-0" />
                  <div className="text-xs text-muted-foreground">
                    {group.occ_count} occupations ·{" "}
                    {group.high_exposure_pct.toFixed(1)}% have score ≥ 6
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary callout */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              label: "Highest Exposed Group",
              value: sorted[0]?.group.split(" ").slice(0, 2).join(" "),
              sub: `Avg score: ${sorted[0]?.avg_score.toFixed(1)}/10`,
              score: sorted[0]?.avg_score,
            },
            {
              label: "Largest Employed Group",
              value: [...sorted].sort((a, b) => b.employment - a.employment)[0]?.group
                .split(" ")
                .slice(0, 2)
                .join(" "),
              sub: `${formatNumber([...sorted].sort((a, b) => b.employment - a.employment)[0]?.employment)} workers`,
              score: [...sorted].sort((a, b) => b.employment - a.employment)[0]?.avg_score,
            },
            {
              label: "Least Exposed Group",
              value: sorted[sorted.length - 1]?.group.split(" ").slice(0, 2).join(" "),
              sub: `Avg score: ${sorted[sorted.length - 1]?.avg_score.toFixed(1)}/10`,
              score: sorted[sorted.length - 1]?.avg_score,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="stat-card"
              style={{ borderLeftColor: scoreToColor(item.score || 5) }}
            >
              <div className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
                {item.label}
              </div>
              <div className="text-lg font-bold text-foreground">{item.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
