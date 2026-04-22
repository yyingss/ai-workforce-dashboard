/**
 * Home — AI Workforce Impact Study
 * Restructured with narrative-driven architecture:
 * 1. Executive Summary
 * 2. Six Questions (Investment, AI-Native, Future of Work, Best Practices, Skills Gap, Policy)
 * 3. Deep Dive Data (Force Multiplier, Multi-Framework, Transformation, Exposure Study)
 * 4. Appendix (Policy Gap Analysis, Methodology)
 */

import { useEffect, useState } from "react";
import { useDashboardData } from "@/hooks/useData";
import Header from "@/components/Header";
import ExecutiveSummary from "@/components/ExecutiveSummary";
import InvestmentMap from "@/components/InvestmentMap";
import AINativeCompanies from "@/components/AINativeCompanies";
import ChangeWork from "@/components/ChangeWork";
import ICTSkillsFramework from "@/components/ICTSkillsFramework";
import FindYourPath from "@/components/FindYourPath";
import BestPractices from "@/components/BestPractices";
import SkillsGap from "@/components/SkillsGap";
import PolicyRecommendations from "@/components/PolicyRecommendations";
import PolicyScenarios from "@/components/PolicyScenarios";
import SwarmSimulation from "@/components/SwarmSimulation";
import SectionDivider from "@/components/SectionDivider";
import AIForceMultiplier from "@/components/AIForceMultiplier";
import AdvancedAnalysis from "@/components/AdvancedAnalysis";
import WorkforceTransformation from "@/components/WorkforceTransformation";
import HeroStats from "@/components/HeroStats";
import TreemapChart from "@/components/TreemapChart";
import SectorsChart from "@/components/SectorsChart";
import DemographicsSection from "@/components/DemographicsSection";
import TopOccupations from "@/components/TopOccupations";
import PolicyGap from "@/components/PolicyGap";
import Methodology from "@/components/Methodology";
import Footer from "@/components/Footer";

const ALL_SECTIONS = [
  "executive-summary",
  "invest",
  "ai-native",
  "change-work",
  "ict-framework",
  "find-your-path",
  "best-practices",
  "skills-gap",
  "policy",
  "policy-scenarios",
  "swarm-simulation",
  "ai-force-multiplier",
  "advanced-analysis",
  "workforce-transformation",
  "overview",
  "treemap",
  "sectors",
  "demographics",
  "occupations",
  "policy-gap",
  "methodology",
];

export default function Home() {
  const { data, loading, error } = useDashboardData();
  const [activeSection, setActiveSection] = useState("executive-summary");

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.innerHeight * 0.25 + 56;
      let current = ALL_SECTIONS[0];
      for (const id of ALL_SECTIONS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto mb-4" />
          <div className="text-sm text-muted-foreground font-mono">Loading study data…</div>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center text-destructive">
          <div className="text-lg font-bold mb-2">Failed to load data</div>
          <div className="text-sm text-muted-foreground">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header activeSection={activeSection} />

      <main>
        {/* ═══════════════════════════════════════════════════════
            STUDY NARRATIVE — Executive Summary + Six Questions
            ═══════════════════════════════════════════════════════ */}

        <ExecutiveSummary />

        <InvestmentMap />

        <AINativeCompanies />

        <ChangeWork />

        <ICTSkillsFramework />

        <FindYourPath />

        <BestPractices />

        <SkillsGap />

        <PolicyRecommendations />

        <PolicyScenarios />

        <SwarmSimulation />

        {/* ═══════════════════════════════════════════════════════
            DEEP DIVE DATA — Detailed Analysis & Exposure Study
            ═══════════════════════════════════════════════════════ */}

        <SectionDivider
          label="Deep Dive Data"
          description="Granular analysis across 1,001 occupations — AI augmentation, multi-framework scoring, and demographic breakdowns"
          color="teal"
        />

        <AIForceMultiplier />
        <AdvancedAnalysis />
        <WorkforceTransformation />

        <HeroStats stats={data.summary} />
        <TreemapChart nodes={data.treemap} />
        <SectorsChart groupExposure={data.demographics.group_exposure} />
        <DemographicsSection data={data.demographics} />
        <TopOccupations top={data.topExposed.top} least={data.topExposed.least} />

        {/* ═══════════════════════════════════════════════════════
            APPENDIX — Policy Gap Analysis & Methodology
            ═══════════════════════════════════════════════════════ */}

        <SectionDivider
          label="Appendix"
          description="Policy gap analysis by occupation group and scoring methodology"
          color="violet"
        />

        <PolicyGap />
        <Methodology />
      </main>

      <Footer />
    </div>
  );
}
