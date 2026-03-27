/**
 * HeroStats — Overview section with animated key statistics
 * Dark Intelligence Dashboard
 */

import { useEffect, useRef, useState } from "react";
import type { SummaryStats } from "@/hooks/useData";
import { scoreToColor, formatNumber } from "@/lib/scoreColor";

interface HeroStatsProps {
  stats: SummaryStats;
}

function AnimatedNumber({
  target,
  duration = 1500,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  duration?: number;
  decimals?: number;
  suffix?: string;
}) {
  const [current, setCurrent] = useState(0);
  const startRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    startRef.current = null;
    const animate = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const progress = Math.min((ts - startRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(eased * target);
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return (
    <span>
      {current.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function HeroStats({ stats }: HeroStatsProps) {
  const avgColor = scoreToColor(stats.weighted_avg_score);

  const cards = [
    {
      label: "Employment-Weighted AI Exposure",
      value: stats.weighted_avg_score,
      display: (
        <span style={{ color: avgColor }} className="font-mono font-bold text-5xl">
          <AnimatedNumber target={stats.weighted_avg_score} decimals={2} duration={2000} />
          <span className="text-2xl text-muted-foreground">/10</span>
        </span>
      ),
      sub: "Across all employed residents",
      accent: avgColor,
      wide: true,
    },
    {
      label: "SSOC Occupations Scored",
      value: stats.total_occupations,
      display: (
        <span className="font-mono font-bold text-4xl text-foreground">
          <AnimatedNumber target={stats.total_occupations} duration={1500} />
        </span>
      ),
      sub: "5-digit SSOC 2024 codes",
      accent: "#14B8A6",
    },
    {
      label: "Total Employed Residents",
      value: stats.total_employed,
      display: (
        <span className="font-mono font-bold text-4xl text-foreground">
          <AnimatedNumber target={stats.total_employed / 1000} decimals={0} duration={1500} />
          <span className="text-2xl text-muted-foreground">K</span>
        </span>
      ),
      sub: "Singapore residents, 2024",
      accent: "#14B8A6",
    },
    {
      label: "In High-Exposure Occupations",
      value: stats.high_exposure_pct,
      display: (
        <span className="font-mono font-bold text-4xl" style={{ color: scoreToColor(7) }}>
          <AnimatedNumber target={stats.high_exposure_pct} decimals={1} duration={1800} />
          <span className="text-2xl text-muted-foreground">%</span>
        </span>
      ),
      sub: `${formatNumber(stats.high_exposure_employment)} workers in AI-exposed roles`,
      accent: scoreToColor(7),
    },
  ];

  return (
    <section id="overview" className="py-12">
      <div className="container">
        {/* Section header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px flex-1 bg-white/8" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest px-2">
              Research Overview
            </span>
            <div className="h-px flex-1 bg-white/8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
            AI Impact on Singapore's Workforce
          </h1>
          <p className="mt-3 text-muted-foreground max-w-3xl text-sm leading-relaxed">
            A comprehensive analysis of AI exposure across all{" "}
            <span className="text-foreground font-medium">1,001 SSOC 2024 occupations</span>, scored
            against the{" "}
            <a
              href="https://www.anthropic.com/research/labor-market-impacts"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Anthropic Labor Market Impacts Framework
            </a>
            . Rectangle size is proportional to total employment; colour reflects AI exposure — green
            for minimal, red for very high.
          </p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((card, i) => (
            <div
              key={i}
              className="stat-card"
              style={{ borderLeftColor: card.accent }}
            >
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide mb-2">
                {card.label}
              </div>
              <div className="mb-1">{card.display}</div>
              <div className="text-xs text-muted-foreground">{card.sub}</div>
            </div>
          ))}
        </div>

        {/* Score distribution bar */}
        <div className="mt-6 p-4 rounded-lg bg-card border border-white/8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Score Distribution — {stats.total_occupations} Occupations
            </span>
            <span className="text-xs font-mono text-muted-foreground">0 → 10</span>
          </div>
          <div className="flex h-8 rounded overflow-hidden gap-px">
            {Object.entries(stats.score_distribution).map(([key, count], i) => {
              const midScores = [1.5, 4, 6, 8, 9.5];
              const labels = ["0–3\nMinimal", "3–5\nLow", "5–7\nModerate", "7–9\nHigh", "9–10\nVery High"];
              const pct = (count / stats.total_occupations) * 100;
              return (
                <div
                  key={key}
                  className="flex items-center justify-center text-xs font-mono font-bold transition-all hover:opacity-80 relative group"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: scoreToColor(midScores[i]),
                    color: i < 2 ? "#111827" : "#fff",
                    minWidth: pct > 3 ? undefined : "0",
                  }}
                  title={`${labels[i].replace("\n", " ")}: ${count} occupations (${pct.toFixed(1)}%)`}
                >
                  {pct > 8 && (
                    <span className="text-center leading-tight hidden sm:block">
                      {count}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground font-mono">
            <span>Minimal (0–3): {stats.score_distribution.minimal_0_3}</span>
            <span>Low (3–5): {stats.score_distribution.low_3_5}</span>
            <span>Moderate (5–7): {stats.score_distribution.moderate_5_7}</span>
            <span>High (7–9): {stats.score_distribution.high_7_9}</span>
            <span>Very High (9–10): {stats.score_distribution.very_high_9_10}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
