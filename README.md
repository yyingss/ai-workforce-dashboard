# AI Impact on Singapore's Workforce

An interactive research dashboard exploring how artificial intelligence is reshaping Singapore's labour market — analysing 1,001 occupations across multiple frameworks, modelling policy scenarios, and simulating stakeholder responses over time.

**Built entirely through vibe coding** by a policy officer with no formal engineering training, using AI as a research and development collaborator.

> This is Part 2 of a personal project series. Part 1 is [aiforu.tech](https://aiforu.tech) — a quiz-format platform that nudges professionals towards AI fluency across six domain areas.

---

## Why This Exists

AI adoption in Singapore is accelerating, but workforce readiness is not keeping pace. Published data points to a widening gap between the demand for AI-capable workers and the supply of professionals with relevant skills. Meanwhile, retrenchment figures and transformation awards often appear in the same sectors, suggesting that adoption and displacement are not opposites — they are co-located.

This dashboard was built to make that complexity navigable. Rather than presenting a single conclusion, it provides an interactive environment where users can explore the data, test policy assumptions, and form their own views.

---

## What It Does

The dashboard is organised into three tiers:

### Study Narrative

A six-question analytical framework that structures the research around the questions that matter most:

| Section | Question |
|---------|----------|
| **Investment Map** | Where should Singapore invest for AI? |
| **AI-Native Companies** | What do AI-native organisations actually look like? |
| **How AI Changes Work** | How will AI change the way we work? |
| **Best Practices** | What are the best practices to adopt? |
| **Skills Gap** | How far is the AI skills gap, and what is the cost of retraining vs retrenching? |
| **Policy Recommendations** | What is the best policy to reduce cost and maximise output? |

Following the narrative sections, two interactive tools allow users to explore outcomes:

**Policy Scenario Explorer** — Toggle six policy levers (AI literacy mandate, contract worker protections, polytechnic COIs, sector transformation plans, SSOC code updates, retraining tax credit) under three economic conditions (expansion, steady state, recession). Four presets (Status Quo, Minimum Viable, Full Package, Recession-Ready) provide quick starting points. Six outcome metrics update in real time.

**Agent-Based Workforce Simulation** — Inspired by [MiroFish](https://github.com/666ghj/MiroFish) swarm intelligence research. Six stakeholder archetypes (PME Workers, Rank-and-File Workers, SME Employers, MNC Employers, Government, Training Providers) interact over 12 simulated quarters with independent behavioural rules. Sector-level drill-downs cover Finance & Banking, Manufacturing, Healthcare, Transport & Logistics, and Infocomm & Connectivity — each with sub-agents, sector-specific dynamics, and employment impact projections.

### Deep Dive Data

Granular analysis across all 1,001 SSOC occupations:

- **AI Force Multiplier** — Task-level augmentation potential by occupation group, with upskilling leverage analysis and Singapore programme mapping
- **Multi-Framework Scoring** — Composite exposure scores combining task automation probability, skill complementarity, and industry adoption rates
- **Workforce Transformation** — Mapping current government schemes and industry initiatives to occupation-level needs
- **Exposure Overview** — Summary statistics, treemap visualisation, sector-level employment charts, demographic breakdowns (age, education, gender, nationality), and top/bottom exposed occupations

### Appendix

- **Policy Gap Analysis** — Identifies where current schemes (SkillsFuture, NTUC EWTP, PSG, Mentorship Support Grant, Polytechnic COIs) leave coverage gaps by occupation group
- **Methodology** — Scoring framework, data sources, and analytical assumptions

---

## Data Sources

| Source | What It Provides |
|--------|-----------------|
| **SingStat** | Employment by occupation (SSOC 2024), demographic breakdowns, sector employment |
| **LinkedIn Economic Graph** | AI skills penetration, talent demand-supply ratios, skills growth trends |
| **MOM** | Job vacancy reports, retrenchment statistics, labour market indicators |
| **Singapore Budget 2026** | National AI Missions, COE targets, policy commitments |
| **Goldman Sachs Global Investment Research** | Displacement scarring effects, earnings impact, recession amplification |
| **MiroFish (GitHub)** | Swarm intelligence modelling framework referenced for agent-based simulation design |
| **Industry sources** | SkillsFuture Employer Awards, IDC Future Enterprise Awards, SGTech AI-Ready Initiative, IBF Inspire Awards |

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 19 + TypeScript |
| **Styling** | Tailwind CSS 4 + shadcn/ui (Radix primitives) |
| **Charts** | Recharts, Plotly.js, D3 (treemap, scales) |
| **Animation** | Framer Motion |
| **Routing** | Wouter |
| **Build** | Vite 7 |
| **Package Manager** | pnpm |
| **Font** | Aptos (system font) |

---

## Project Structure

```
client/
  public/
    summary_stats.json          # Aggregate exposure statistics
    demographic_data.json       # Age, education, gender, nationality breakdowns
    treemap_data.json           # Occupation group treemap hierarchy
    top_exposed.json            # Highest and lowest exposed occupations
    ai_force_multiplier.json    # Task-level augmentation scoring
    advanced_layers.json        # Multi-framework composite scores
    workforce_transformation.json # Government schemes and initiatives
    policy_gap_data.json        # Scheme coverage gaps by occupation
  src/
    pages/
      Home.tsx                  # Main page — three-tier layout
    components/
      ExecutiveSummary.tsx       # Opening narrative with key findings
      InvestmentMap.tsx          # Where to invest (COEs, National AI Missions)
      AINativeCompanies.tsx      # AI-native company traits and case studies
      ChangeWork.tsx             # Four shifts in how work changes
      BestPractices.tsx          # Transformation blueprints from award winners
      SkillsGap.tsx              # 3:1 gap, retraining vs retrenching economics
      PolicyRecommendations.tsx  # Six costed policy recommendations
      PolicyScenarios.tsx        # Interactive policy lever explorer
      SwarmSimulation.tsx        # Agent-based workforce prediction engine
      SectorDrilldown.tsx        # Five-sector sub-agent simulation
      AIForceMultiplier.tsx      # Task augmentation deep dive
      AdvancedAnalysis.tsx       # Multi-framework scoring analysis
      WorkforceTransformation.tsx # Scheme and initiative mapping
      SectorsChart.tsx           # Employment by occupation group bars
      DemographicsSection.tsx    # Demographic breakdown charts
      TreemapChart.tsx           # D3 treemap of occupation hierarchy
      TopOccupations.tsx         # Highest/lowest exposure tables
      PolicyGap.tsx              # Scheme coverage gap analysis
      Methodology.tsx            # Scoring methodology documentation
      Header.tsx                 # Three-tier navigation
      Footer.tsx                 # Attribution and sources
    hooks/
      useData.ts                # Data fetching and caching
    lib/
      scoreColor.ts             # Exposure score to colour mapping
```

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/yyingss/ai-workforce-dashboard.git
cd ai-workforce-dashboard

# Install dependencies
pnpm install

# Start the development server
pnpm dev
```

The dashboard will be available at `http://localhost:3000`.

---

## How This Was Built

This project was built through **vibe coding** — using AI as a collaborative research and development partner. The process involved:

1. **Defining the research questions** — identifying the six strategic questions that structure the narrative, based on domain knowledge of Singapore's workforce policy landscape.

2. **Providing data and sources** — pointing the AI to published research papers, public datasets from SingStat and LinkedIn, MOM reports, Budget 2026 documents, and MiroFish's GitHub repository for swarm intelligence modelling.

3. **Iterative development** — describing what each section should explore, reviewing the output, correcting analytical framing, and refining the presentation. The AI handled the code, visualisations, and component architecture. The human handled the lines of inquiry, judgement calls, and the "so what."

4. **Continuous refinement** — correcting outputs that were technically correct but analytically shallow, rethinking approaches that didn't land, and iterating until the data told a coherent story.

The entire dashboard was built in a single extended session. The productivity gain was genuine, but it required sustained engagement and critical thinking throughout.

For more on the build process, see the [LinkedIn article](https://www.linkedin.com/pulse/vibe-coding-part-2-lee-ying-ying-clyuc/).

---

## Disclaimer

This is a **personal research project**. It is not an official government product, and the views expressed do not represent those of any organisation. The analysis is based on publicly available data and published research. The policy scenario models and agent-based simulations are illustrative tools designed to explore "what if" questions — they are not predictions.

---

## License

MIT License. See [LICENSE](LICENSE) for details.

---

## Related

- **Part 1**: [aiforu.tech](https://aiforu.tech) — AI fluency platform for professionals across Legal, Public Policy, HR, Leadership, Marketing, and Accountancy
- **LinkedIn Post**: [Vibe Coding Part 2](https://www.linkedin.com/pulse/vibe-coding-part-2-lee-ying-ying-clyuc/)
- **MiroFish**: [github.com/666ghj/MiroFish](https://github.com/666ghj/MiroFish) — Swarm intelligence prediction framework referenced for agent-based simulation design
