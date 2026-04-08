/**
 * DemographicsSection — Employment by Age, Gender, Qualification with AI exposure
 * Dark Intelligence Dashboard
 */

import type { DemographicData } from "@/hooks/useData";
import { scoreToColor, formatNumber } from "@/lib/scoreColor";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

interface DemographicsSectionProps {
  data: DemographicData;
}

const CHART_BG = "transparent";
const GRID_COLOR = "rgba(100,116,139,0.15)";
const AXIS_COLOR = "rgba(100,116,139,0.4)";
const TICK_STYLE = {
  fill: "rgba(51,65,85,0.7)",
  fontSize: 11,
};

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
  label?: string;
}

function ScoreTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-slate-300 rounded-lg p-3 shadow-xl text-xs">
      <div className="font-medium text-foreground mb-1">{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-muted-foreground">{p.name}:</span>
          <span className="font-mono font-bold text-foreground">{p.value?.toLocaleString?.() ?? p.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function DemographicsSection({ data }: DemographicsSectionProps) {
  const { by_age, by_gender, by_qualification, group_exposure } = data;

  // Prepare age data
  const ageData = by_age.map((d) => ({
    ...d,
    age_group: d.age_group.replace("70_and_over", "70+"),
    employed_k: Math.round(d.total_employed / 1000),
    color: scoreToColor(d.weighted_ai_score),
  }));

  // Prepare qualification data
  const qualLabels: Record<string, string> = {
    "primary and below": "Primary & Below",
    "lower secondary": "Lower Sec",
    secondary: "Secondary",
    "post-secondary (non-tertiary)": "Post-Sec",
    "diploma and professional qualification": "Diploma",
    degree: "Degree",
  };
  const qualData = by_qualification.map((d) => ({
    ...d,
    short_label: qualLabels[d.qualification] || d.qualification,
    employed_k: Math.round(d.total_employed / 1000),
    color: scoreToColor(d.weighted_ai_score),
  }));

  // Gender data
  const totalGender = by_gender.reduce((s, d) => s + d.employed, 0);
  const maleData = by_gender.find((d) => d.sex === "male");
  const femaleData = by_gender.find((d) => d.sex === "female");

  // Deduplicate group_exposure
  const seen = new Set<string>();
  const uniqueGroups = group_exposure.filter((g) => {
    if (seen.has(g.group)) return false;
    seen.add(g.group);
    return true;
  });

  return (
    <section id="demographics" className="py-12">
      <div className="container">
        {/* Section header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest px-2">
              Demographic Breakdown
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">
            Employment by Demographic
          </h2>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Employment distribution and employment-weighted AI exposure scores across age groups,
            gender, and educational qualifications. Source: MOM Comprehensive Labour Force Survey 2024.
          </p>
        </div>

        {/* Charts grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Age Chart */}
          <div className="bg-card rounded-lg border border-slate-200 p-5">
            <div className="mb-4">
              <h3 className="text-base font-semibold text-foreground">By Age Group</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Employment (bars) and AI exposure score (line) by age
              </p>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={ageData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />
                <XAxis
                  dataKey="age_group"
                  tick={TICK_STYLE}
                  axisLine={{ stroke: GRID_COLOR }}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="emp"
                  tick={TICK_STYLE}
                  axisLine={{ stroke: GRID_COLOR }}
                  tickLine={false}
                  tickFormatter={(v) => `${v}K`}
                />
                <YAxis
                  yAxisId="score"
                  orientation="right"
                  domain={[0, 10]}
                  tick={TICK_STYLE}
                  axisLine={{ stroke: GRID_COLOR }}
                  tickLine={false}
                />
                <Tooltip content={<ScoreTooltip />} />
                <Bar yAxisId="emp" dataKey="employed_k" name="Employment (K)" radius={[2, 2, 0, 0]}>
                  {ageData.map((entry, i) => (
                    <Cell key={i} fill={`${entry.color}80`} stroke={entry.color} strokeWidth={1} />
                  ))}
                </Bar>
                <Line
                  yAxisId="score"
                  type="monotone"
                  dataKey="weighted_ai_score"
                  name="AI Score"
                  stroke="#14B8A6"
                  strokeWidth={2}
                  dot={{ fill: "#14B8A6", r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-2 text-xs text-muted-foreground">
              Peak AI exposure in the 30–44 age bracket (score ~5.3). Workers aged 60+ show
              significantly lower exposure (score ~3.2–3.9), concentrated in manual roles.
            </div>
          </div>

          {/* Qualification Chart */}
          <div className="bg-card rounded-lg border border-slate-200 p-5">
            <div className="mb-4">
              <h3 className="text-base font-semibold text-foreground">By Highest Qualification</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Employment (bars) and AI exposure score (line) by education level
              </p>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={qualData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} />
                <XAxis
                  dataKey="short_label"
                  tick={TICK_STYLE}
                  axisLine={{ stroke: GRID_COLOR }}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="emp"
                  tick={TICK_STYLE}
                  axisLine={{ stroke: GRID_COLOR }}
                  tickLine={false}
                  tickFormatter={(v) => `${v}K`}
                />
                <YAxis
                  yAxisId="score"
                  orientation="right"
                  domain={[0, 10]}
                  tick={TICK_STYLE}
                  axisLine={{ stroke: GRID_COLOR }}
                  tickLine={false}
                />
                <Tooltip content={<ScoreTooltip />} />
                <Bar yAxisId="emp" dataKey="employed_k" name="Employment (K)" radius={[2, 2, 0, 0]}>
                  {qualData.map((entry, i) => (
                    <Cell key={i} fill={`${entry.color}80`} stroke={entry.color} strokeWidth={1} />
                  ))}
                </Bar>
                <Line
                  yAxisId="score"
                  type="monotone"
                  dataKey="weighted_ai_score"
                  name="AI Score"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  dot={{ fill: "#F59E0B", r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-2 text-xs text-muted-foreground">
              Strong positive correlation between education and AI exposure. Degree holders
              score 5.73 vs 2.48 for primary-educated workers — a 2.3× gap.
            </div>
          </div>

          {/* Gender Section */}
          <div className="bg-card rounded-lg border border-slate-200 p-5">
            <div className="mb-4">
              <h3 className="text-base font-semibold text-foreground">By Gender</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Employment share and AI exposure score by sex
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              {[femaleData, maleData].map((g) => {
                if (!g) return null;
                const share = ((g.employed / totalGender) * 100).toFixed(1);
                const color = scoreToColor(g.weighted_ai_score);
                return (
                  <div
                    key={g.sex}
                    className="rounded-lg p-4 border"
                    style={{
                      borderColor: `${color}30`,
                      backgroundColor: `${color}08`,
                    }}
                  >
                    <div className="text-xs text-muted-foreground uppercase tracking-wide mb-2">
                      {g.sex === "male" ? "♂ Male" : "♀ Female"}
                    </div>
                    <div className="text-3xl font-mono font-bold" style={{ color }}>
                      {g.weighted_ai_score.toFixed(2)}
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">AI Exposure Score</div>
                    <div className="mt-3 pt-3 border-t border-slate-200">
                      <div className="text-lg font-bold text-foreground font-mono">
                        {formatNumber(g.employed)}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {share}% of workforce
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Gender bar comparison */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Female AI Exposure</span>
                  <span className="font-mono" style={{ color: scoreToColor(femaleData?.weighted_ai_score || 5) }}>
                    {femaleData?.weighted_ai_score.toFixed(2)}/10
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded overflow-hidden">
                  <div
                    className="h-full rounded"
                    style={{
                      width: `${((femaleData?.weighted_ai_score || 0) / 10) * 100}%`,
                      backgroundColor: scoreToColor(femaleData?.weighted_ai_score || 5),
                    }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Male AI Exposure</span>
                  <span className="font-mono" style={{ color: scoreToColor(maleData?.weighted_ai_score || 5) }}>
                    {maleData?.weighted_ai_score.toFixed(2)}/10
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded overflow-hidden">
                  <div
                    className="h-full rounded"
                    style={{
                      width: `${((maleData?.weighted_ai_score || 0) / 10) * 100}%`,
                      backgroundColor: scoreToColor(maleData?.weighted_ai_score || 5),
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="mt-3 text-xs text-muted-foreground">
              Female workers show slightly higher AI exposure (4.89 vs 4.63), concentrated in
              professional and clerical roles. Male workers are more represented in lower-exposure
              trades and manual occupations.
            </div>
          </div>

          {/* Occupation Group Radar */}
          <div className="bg-card rounded-lg border border-slate-200 p-5">
            <div className="mb-4">
              <h3 className="text-base font-semibold text-foreground">
                AI Exposure by Occupation Group
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Average AI exposure score per SSOC major group
              </p>
            </div>
            <ResponsiveContainer width="100%" height={340}>
              <RadarChart
                cx="50%"
                cy="50%"
                outerRadius="60%"
                data={uniqueGroups.map((g) => ({
                  group: g.group,
                  score: g.avg_score,
                  employment: g.employment,
                }))}
              >
                <PolarGrid stroke={GRID_COLOR} />
                <PolarAngleAxis
                  dataKey="group"
                  tick={({ x, y, payload }: any) => {
                    const words = (payload.value as string).split(" ");
                    // Split into lines of max 2 words each
                    const lines: string[] = [];
                    for (let i = 0; i < words.length; i += 2) {
                      lines.push(words.slice(i, i + 2).join(" "));
                    }
                    return (
                      <g transform={`translate(${x},${y})`}>
                        {lines.map((line, idx) => (
                          <text
                            key={idx}
                            x={0}
                            y={idx * 12}
                            textAnchor="middle"
                            dominantBaseline="central"
                            fill="rgba(51,65,85,0.75)"
                            fontSize={9}
                            fontFamily="Aptos, Segoe UI, system-ui, sans-serif"
                          >
                            {line}
                          </text>
                        ))}
                      </g>
                    );
                  }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 10]}
                  tick={{ fill: "rgba(51,65,85,0.4)", fontSize: 9 }}
                />
                <Radar
                  name="AI Score"
                  dataKey="score"
                  stroke="#14B8A6"
                  fill="#14B8A6"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Tooltip content={<ScoreTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
            <div className="mt-2 text-xs text-muted-foreground">
              Managers, Professionals, and Clerical workers cluster at the high-exposure end.
              Agricultural, Craftsmen, and Plant operators occupy the low-exposure periphery.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
