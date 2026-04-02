/**
 * Home — AI Workforce Impact Dashboard
 * Dark Intelligence Dashboard: Aptos / Plus Jakarta Sans + JetBrains Mono
 * Charcoal background, teal→amber→crimson exposure spectrum
 */

import { useEffect, useState } from "react";
import { useDashboardData } from "@/hooks/useData";
import Header from "@/components/Header";
import HeroStats from "@/components/HeroStats";
import TreemapChart from "@/components/TreemapChart";
import SectorsChart from "@/components/SectorsChart";
import DemographicsSection from "@/components/DemographicsSection";
import TopOccupations from "@/components/TopOccupations";
import AIForceMultiplier from "@/components/AIForceMultiplier";
import WorkforceTransformation from "@/components/WorkforceTransformation";
import AdvancedAnalysis from "@/components/AdvancedAnalysis";
import Methodology from "@/components/Methodology";
import PolicyGap from "@/components/PolicyGap";
import Footer from "@/components/Footer";
import CategoryBanner from "@/components/CategoryBanner";
import HeroLanding from "@/components/HeroLanding";

const SECTIONS = ["ai-force-multiplier", "advanced-analysis", "workforce-transformation", "overview", "treemap", "sectors", "demographics", "occupations", "policy-gap", "methodology"];

export default function Home() {
  const { data, loading, error } = useDashboardData();
  const [activeSection, setActiveSection] = useState("ai-force-multiplier");
  useEffect(() => {
    if (!data) return;

    // Use scroll position to determine which section is currently in view.
    // We pick the section whose top edge is closest to (but not past) 25% down the viewport.
    const handleScroll = () => {
      const offset = window.innerHeight * 0.25 + 56; // 56px = header height
      let current = SECTIONS[0];
      for (const id of SECTIONS) {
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
    handleScroll(); // run once on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, [data]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin mx-auto mb-4" />
          <div className="text-sm text-muted-foreground font-mono">
            Loading 1,001 occupations…
          </div>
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
        <HeroLanding />

        {/* ── RESEARCH INSIGHT ───────────────────────────────── */}
        <CategoryBanner
          label="Research Insight"
          color="amber"
          description="How AI augments workflows, creates new roles, and enables workers to dramatically expand their scope with targeted upskilling."
        />
        <AIForceMultiplier />
        <AdvancedAnalysis />

        {/* ── WORKFORCE TRANSFORMATION ───────────────────────── */}
        <CategoryBanner
          label="Workforce Transformation"
          color="violet"
          description="Emerging AI-complementary roles, job redesign blueprints, and structured progression pathways for 691K Singapore workers."
        />
        <WorkforceTransformation />

        {/* ── EXPOSURE STUDY ─────────────────────────────────── */}
        <CategoryBanner
          label="Exposure Study"
          color="teal"
          description="AI exposure scores across 1,001 SSOC occupations, employment distribution, and demographic breakdowns."
        />
        <HeroStats stats={data.summary} />
        <TreemapChart nodes={data.treemap} />
        <SectorsChart groupExposure={data.demographics.group_exposure} />
        <DemographicsSection data={data.demographics} />
        <TopOccupations top={data.topExposed.top} least={data.topExposed.least} />
        <PolicyGap />
        <Methodology />
      </main>

      <Footer />
    </div>
  );
}
