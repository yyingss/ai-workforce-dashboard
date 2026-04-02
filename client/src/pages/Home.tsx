/**
 * Home — AI Workforce Impact Dashboard
 * Dark Intelligence Dashboard: Space Grotesk + JetBrains Mono
 * Charcoal background, teal→amber→crimson exposure spectrum
 */

import { useEffect, useRef, useState } from "react";
import { useDashboardData } from "@/hooks/useData";
import Header from "@/components/Header";
import HeroStats from "@/components/HeroStats";
import TreemapChart from "@/components/TreemapChart";
import SectorsChart from "@/components/SectorsChart";
import DemographicsSection from "@/components/DemographicsSection";
import TopOccupations from "@/components/TopOccupations";
import AIForceMultiplier from "@/components/AIForceMultiplier";
import WorkforceTransformation from "@/components/WorkforceTransformation";
import Methodology from "@/components/Methodology";
import Footer from "@/components/Footer";

const SECTIONS = ["overview", "treemap", "sectors", "demographics", "occupations", "ai-force-multiplier", "workforce-transformation", "methodology"];

export default function Home() {
  const { data, loading, error } = useDashboardData();
  const [activeSection, setActiveSection] = useState("overview");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-80px 0px -40% 0px" }
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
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
        <HeroStats stats={data.summary} />
        <div className="section-divider container" />
        <TreemapChart nodes={data.treemap} />
        <SectorsChart groupExposure={data.demographics.group_exposure} />
        <DemographicsSection data={data.demographics} />
        <TopOccupations top={data.topExposed.top} least={data.topExposed.least} />
        <div className="section-divider container" />
        <AIForceMultiplier />
        <WorkforceTransformation />
        <Methodology />
      </main>

      <Footer />
    </div>
  );
}
