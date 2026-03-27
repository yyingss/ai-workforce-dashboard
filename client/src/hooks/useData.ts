import { useEffect, useState } from "react";

export interface TreemapNode {
  id: string;
  parent: string;
  name: string;
  value: number;
  score: number;
  type: "root" | "major_group" | "occupation";
  employment?: number;
  occ_count?: number;
  rationale?: string;
  definition?: string;
  code?: string;
}

export interface AgeData {
  age_group: string;
  total_employed: number;
  weighted_ai_score: number;
}

export interface GenderData {
  sex: string;
  employed: number;
  weighted_ai_score: number;
}

export interface QualData {
  qualification: string;
  total_employed: number;
  weighted_ai_score: number;
  qual_order: number;
}

export interface GroupExposure {
  group: string;
  mom_key: string;
  employment: number;
  avg_score: number;
  high_exposure_pct: number;
  occ_count: number;
}

export interface DemographicData {
  by_age: AgeData[];
  by_gender: GenderData[];
  by_qualification: QualData[];
  group_exposure: GroupExposure[];
}

export interface SummaryStats {
  total_occupations: number;
  total_employed: number;
  weighted_avg_score: number;
  score_distribution: {
    minimal_0_3: number;
    low_3_5: number;
    moderate_5_7: number;
    high_7_9: number;
    very_high_9_10: number;
  };
  high_exposure_employment: number;
  high_exposure_pct: number;
  data_year: number;
  source_ssoc: string;
  source_employment: string;
  methodology: string;
}

export interface ExposedOccupation {
  code: string;
  title: string;
  score: number;
  rationale: string;
}

export interface TopExposed {
  top: ExposedOccupation[];
  least: ExposedOccupation[];
}

export interface DashboardData {
  treemap: TreemapNode[];
  demographics: DemographicData;
  summary: SummaryStats;
  topExposed: TopExposed;
}

export function useDashboardData() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [treemap, demographics, summary, topExposed] = await Promise.all([
          fetch("/treemap_data.json").then((r) => r.json()),
          fetch("/demographic_data.json").then((r) => r.json()),
          fetch("/summary_stats.json").then((r) => r.json()),
          fetch("/top_exposed.json").then((r) => r.json()),
        ]);
        setData({ treemap, demographics, summary, topExposed });
      } catch (e) {
        setError("Failed to load dashboard data");
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return { data, loading, error };
}
