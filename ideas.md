# AI Workforce Impact Dashboard — Design Brainstorm

## Design Philosophy Options

<response>
<idea>
**Design Movement**: Data Brutalism meets Singapore Civic Intelligence
**Core Principles**:
1. Raw data honesty — numbers and charts presented without decorative sugar-coating
2. Typographic hierarchy as the primary design tool — massive numerals, tight labels
3. Grid-breaking asymmetry — charts bleed to edges, text overlaps data
4. Monochromatic base with a single high-contrast accent (signal red for high exposure)

**Color Philosophy**: Near-black (#0D0F14) background with off-white text. A single spectrum from forest green (#1A7A4A) to signal red (#D63B2F) for the exposure gradient. The red-green axis is not decorative — it IS the data.

**Layout Paradigm**: Split-column layout with a fixed left rail (20%) containing navigation and key stats, and a dominant right canvas (80%) for visualisations. Charts overflow their containers intentionally.

**Signature Elements**:
- Oversized SSOC code numbers as background texture
- Thin hairline rules separating sections (0.5px, 30% opacity)
- Score badges rendered as bold monospace numerals

**Interaction Philosophy**: Hover states reveal raw data. Click drills down. No animations except data transitions.

**Animation**: Data enters via staggered count-up. Treemap cells fade in sequentially by score. No decorative motion.

**Typography System**: IBM Plex Mono (data/numbers) + IBM Plex Sans (labels/body). Sizes: 72px hero stat, 14px labels, 11px data annotations.
</idea>
<probability>0.07</probability>
</response>

<response>
<idea>
**Design Movement**: Singapore Government Intelligence Report — Elevated Civic Design
**Core Principles**:
1. Authority through restraint — clean, credible, institutional but not sterile
2. Data density with breathing room — pack information without overwhelming
3. Colour as signal, not decoration — the red-green spectrum carries all meaning
4. Responsive grid that works as a research dashboard

**Color Philosophy**: Warm white (#FAFAF8) background. Deep navy (#1B2A4A) for primary text and headers. The AI exposure spectrum runs from deep green (#0F7B4F) through amber (#E8A020) to crimson (#C0392B). Secondary UI uses slate (#64748B).

**Layout Paradigm**: Sticky top navigation with section anchors. Hero banner with key stat. Full-width treemap section. Three-column demographic grid below. Sidebar-style filter panel on the treemap.

**Signature Elements**:
- Thin left-border accent on stat cards (3px, colour-coded by exposure tier)
- Section headers with small-caps label + large display number
- Subtle grid paper texture on the background (5% opacity)

**Interaction Philosophy**: Hover tooltips with rich occupation details. Filter controls that animate the treemap. Smooth scroll between sections.

**Animation**: Treemap cells animate in with a staggered fade + scale. Bar charts grow from baseline. Number counters animate on scroll entry.

**Typography System**: DM Serif Display (section headers) + DM Sans (body/labels). Sizes: 48px section titles, 16px body, 12px data labels.
</idea>
<probability>0.08</probability>
</response>

<response>
<idea>
**Design Movement**: Dark Intelligence Dashboard — Financial Terminal Aesthetic
**Core Principles**:
1. Dark canvas as the default — data glows against darkness
2. Neon-adjacent accent colours without being garish — cool teal for neutral, warm amber for caution, red for high exposure
3. Dense information architecture — maximise data per pixel
4. Terminal-inspired typography with modern polish

**Color Philosophy**: Deep charcoal (#111827) background. The exposure spectrum uses: cool teal (#14B8A6) for low exposure → amber (#F59E0B) for medium → crimson (#EF4444) for high. White (#F9FAFB) for primary text, slate (#9CA3AF) for secondary.

**Layout Paradigm**: Full-width dark canvas. Top navigation bar with section tabs. Hero section with animated counter stats. Treemap fills the viewport width. Demographic charts in a 2×2 grid.

**Signature Elements**:
- Glowing score badges (box-shadow with colour matching the score)
- Subtle scanline texture on chart backgrounds (2px repeating gradient)
- Monospace font for all numerical data

**Interaction Philosophy**: Hover reveals a floating tooltip card with full occupation details. Treemap cells pulse on hover. Filter chips animate in/out.

**Animation**: Treemap cells build from left to right. Stats count up from 0. Charts animate on scroll entry with easing.

**Typography System**: Space Grotesk (headers/UI) + JetBrains Mono (numbers/codes). Sizes: 56px hero stats, 18px section headers, 13px data labels.
</idea>
<probability>0.09</probability>
</response>

## Selected Design: Option 3 — Dark Intelligence Dashboard

The dark terminal aesthetic is most appropriate for a data-heavy research dashboard. It maximises contrast for the red-green exposure spectrum, gives the treemap maximum visual impact, and creates a sense of analytical authority. The Space Grotesk + JetBrains Mono pairing is distinctive without being gimmicky.
