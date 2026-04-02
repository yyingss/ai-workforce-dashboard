/**
 * TreemapChart — Digital AI Exposure treemap
 * Size = employment, Color = AI exposure score (green → red)
 * Built with D3 hierarchy + squarify for reliable rendering
 */

import { useEffect, useRef, useState, useCallback } from "react";
import * as d3Hierarchy from "d3-hierarchy";
import type { TreemapNode } from "@/hooks/useData";
import { scoreToColor, scoreToLabel } from "@/lib/scoreColor";

interface TreemapChartProps {
  nodes: TreemapNode[];
}

interface HierarchyItem {
  id: string;
  name: string;
  score: number;
  value?: number;
  employment?: number;
  occ_count?: number;
  rationale?: string;
  definition?: string;
  code?: string;
  type: string;
  children?: HierarchyItem[];
}

interface TooltipState {
  x: number;
  y: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  node: any;
}

const MAJOR_GROUP_DISPLAY: Record<string, string> = {
  "1": "Managers & Administrators",
  "2": "Professionals",
  "3": "Associate Professionals & Technicians",
  "4": "Clerical Support Workers",
  "5": "Service & Sales Workers",
  "6": "Agricultural & Related Workers",
  "7": "Craftsmen & Related Trades Workers",
  "8": "Plant & Machine Operators",
  "9": "Cleaners, Labourers & Related Workers",
};

function buildHierarchy(nodes: TreemapNode[]): HierarchyItem {
  const root: HierarchyItem = {
    id: "root",
    name: "All Occupations",
    score: 5,
    type: "root",
    children: [],
  };

  const majorGroups: Record<string, HierarchyItem> = {};

  // Create major group nodes
  nodes
    .filter((n) => n.type === "major_group")
    .forEach((n) => {
      const digit = n.id.replace("major_", "");
      const group: HierarchyItem = {
        id: n.id,
        name: MAJOR_GROUP_DISPLAY[digit] || n.name,
        score: n.score,
        employment: n.employment,
        occ_count: n.occ_count,
        type: "major_group",
        children: [],
      };
      majorGroups[n.id] = group;
      root.children!.push(group);
    });

  // Add occupation nodes to their parent groups
  nodes
    .filter((n) => n.type === "occupation")
    .forEach((n) => {
      const parent = majorGroups[n.parent];
      if (parent && n.value > 0) {
        parent.children!.push({
          id: n.id,
          name: n.name,
          score: n.score,
          value: n.value,
          rationale: n.rationale,
          definition: n.definition,
          code: n.code,
          type: "occupation",
        });
      }
    });

  return root;
}

export default function TreemapChart({ nodes }: TreemapChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [dimensions, setDimensions] = useState({ width: 800, height: 580 });

  const majorGroups = nodes
    .filter((n) => n.type === "major_group")
    .sort((a, b) => (b.employment || 0) - (a.employment || 0));

  // Observe container size
  useEffect(() => {
    if (!containerRef.current) return;
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      if (width > 0 && height > 0) {
        setDimensions({ width: Math.floor(width), height: Math.floor(height) });
      }
    });
    ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, []);

  const renderTreemap = useCallback(() => {
    if (!svgRef.current || dimensions.width === 0) return;

    const { width, height } = dimensions;

    // Build hierarchy
    const hierarchyData = buildHierarchy(nodes);

    // Filter if needed
    let filteredData = hierarchyData;
    if (filter !== "all") {
      const targetGroup = hierarchyData.children?.find(
        (c) => c.id === `major_${filter}`
      );
      if (targetGroup) {
        filteredData = {
          ...targetGroup,
          children: targetGroup.children,
        };
      }
    }

    const root = d3Hierarchy
      .hierarchy<HierarchyItem>(filteredData)
      .sum((d) => d.value || 0)
      .sort((a, b) => (b.value || 0) - (a.value || 0));

    const treemapLayout = d3Hierarchy
      .treemap<HierarchyItem>()
      .size([width, height])
      .paddingOuter(3)
      .paddingInner(1)
      .paddingTop(filter === "all" ? 22 : 0)
      .round(true);

    treemapLayout(root);

    const svg = svgRef.current;
    // Clear previous content
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const leaves = filter === "all" ? root.leaves() : root.leaves();
    const groups = filter === "all" ? root.children || [] : [];

    // Draw group background rects (major groups)
    if (filter === "all" && groups.length > 0) {
      groups.forEach((group) => {
        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");

        const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", String((group as any).x0));
        rect.setAttribute("y", String((group as any).y0));
        rect.setAttribute("width", String((group as any).x1 - (group as any).x0));
        rect.setAttribute("height", String((group as any).y1 - (group as any).y0));
        rect.setAttribute("fill", `${scoreToColor(group.data.score)}15`);
        rect.setAttribute("stroke", `${scoreToColor(group.data.score)}40`);
        rect.setAttribute("stroke-width", "1.5");
        rect.setAttribute("rx", "3");
        g.appendChild(rect);

        // Group label
        const gw = (group as any).x1 - (group as any).x0;
        if (gw > 60) {
          const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
          text.setAttribute("x", String((group as any).x0 + 6));
          text.setAttribute("y", String((group as any).y0 + 14));
          text.setAttribute("fill", scoreToColor(group.data.score));
          text.setAttribute("font-size", "10");
          text.setAttribute("font-weight", "600");
          text.setAttribute("font-family", "Aptos, 'Plus Jakarta Sans', sans-serif");
          text.setAttribute("clip-path", `url(#clip-${group.data.id})`);

          const shortName = group.data.name.split(" ").slice(0, 3).join(" ");
          text.textContent = shortName;
          g.appendChild(text);

          // Clip path for group label
          const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
          const clipPath = document.createElementNS("http://www.w3.org/2000/svg", "clipPath");
          clipPath.setAttribute("id", `clip-${group.data.id}`);
          const clipRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
          clipRect.setAttribute("x", String((group as any).x0));
          clipRect.setAttribute("y", String((group as any).y0));
          clipRect.setAttribute("width", String(gw - 4));
          clipRect.setAttribute("height", "20");
          clipPath.appendChild(clipRect);
          defs.appendChild(clipPath);
          svg.insertBefore(defs, svg.firstChild);
        }

        svg.appendChild(g);
      });
    }

    // Draw leaf rectangles (occupations)
    leaves.forEach((leaf) => {
      const lx0 = (leaf as any).x0;
      const ly0 = (leaf as any).y0;
      const lx1 = (leaf as any).x1;
      const ly1 = (leaf as any).y1;
      const lw = lx1 - lx0;
      const lh = ly1 - ly0;

      if (lw < 2 || lh < 2) return;

      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.style.cursor = "pointer";

      const color = scoreToColor(leaf.data.score);

      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", String(lx0));
      rect.setAttribute("y", String(ly0));
      rect.setAttribute("width", String(lw));
      rect.setAttribute("height", String(lh));
      rect.setAttribute("fill", color);
      rect.setAttribute("stroke", "rgba(0,0,0,0.45)");
      rect.setAttribute("stroke-width", "0.5");
      rect.setAttribute("rx", "1");
      rect.setAttribute("opacity", "0.85");

      // Hover effect
      g.addEventListener("mouseenter", (e) => {
        rect.setAttribute("fill", color);
        rect.setAttribute("stroke", "rgba(255,255,255,0.9)");
        rect.setAttribute("stroke-width", "1.5");
        rect.setAttribute("opacity", "1");
        const svgRect = svgRef.current!.getBoundingClientRect();
        setTooltip({
          x: (e as MouseEvent).clientX - svgRect.left,
          y: (e as MouseEvent).clientY - svgRect.top,
          node: leaf,
        });
      });
      g.addEventListener("mouseleave", () => {
        rect.setAttribute("fill", color);
        rect.setAttribute("stroke", "rgba(0,0,0,0.5)");
        rect.setAttribute("stroke-width", "0.5");
        rect.setAttribute("opacity", "0.82");
        setTooltip(null);
      });

      g.appendChild(rect);

      // Label text (only if rect is large enough)
      if (lw > 45 && lh > 20) {
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", String(lx0 + lw / 2));
        text.setAttribute("y", String(ly0 + lh / 2));
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("fill", "rgba(255,255,255,0.9)");
        text.setAttribute("font-size", lw > 100 && lh > 40 ? "10" : "8");
        text.setAttribute("font-family", "Aptos, 'Plus Jakarta Sans', sans-serif");
        text.setAttribute("font-weight", "500");
        text.setAttribute("pointer-events", "none");

        // Clip text to rect
        const clipId = `clip-leaf-${leaf.data.id}`;
        const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
        const clipPath = document.createElementNS("http://www.w3.org/2000/svg", "clipPath");
        clipPath.setAttribute("id", clipId);
        const clipRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        clipRect.setAttribute("x", String(lx0 + 2));
        clipRect.setAttribute("y", String(ly0 + 2));
        clipRect.setAttribute("width", String(lw - 4));
        clipRect.setAttribute("height", String(lh - 4));
        clipPath.appendChild(clipRect);
        defs.appendChild(clipPath);
        svg.appendChild(defs);

        text.setAttribute("clip-path", `url(#${clipId})`);

        // Truncate name
        const maxChars = Math.floor(lw / 5.5);
        const name = leaf.data.name.length > maxChars
          ? leaf.data.name.slice(0, maxChars - 1) + "…"
          : leaf.data.name;
        text.textContent = name;
        g.appendChild(text);

        // Score badge for larger rects
        if (lw > 80 && lh > 35) {
          const scoreText = document.createElementNS("http://www.w3.org/2000/svg", "text");
          scoreText.setAttribute("x", String(lx0 + lw / 2));
          scoreText.setAttribute("y", String(ly0 + lh / 2 + 12));
          scoreText.setAttribute("text-anchor", "middle");
          scoreText.setAttribute("fill", "rgba(255,255,255,0.7)");
          scoreText.setAttribute("font-size", "8");
          scoreText.setAttribute("font-family", "JetBrains Mono, monospace");
          scoreText.setAttribute("font-weight", "700");
          scoreText.setAttribute("pointer-events", "none");
          scoreText.setAttribute("clip-path", `url(#${clipId})`);
          scoreText.textContent = leaf.data.score.toFixed(1);
          g.appendChild(scoreText);
        }
      }

      svg.appendChild(g);
    });
  }, [nodes, filter, dimensions]);

  useEffect(() => {
    renderTreemap();
  }, [renderTreemap]);

  return (
    <section id="treemap" className="py-12">
      <div className="container">
        {/* Section header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px flex-1 bg-white/8" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest px-2">
              Digital AI Exposure
            </span>
            <div className="h-px flex-1 bg-white/8" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                AI Exposure by Occupation
              </h2>
              <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
                Rectangle size is proportional to total employment. Colour reflects AI exposure
                score —{" "}
                <span style={{ color: scoreToColor(1) }} className="font-medium">
                  green
                </span>{" "}
                for minimal exposure,{" "}
                <span style={{ color: scoreToColor(9) }} className="font-medium">
                  red
                </span>{" "}
                for very high. Hover for details.
              </p>
            </div>
            {/* Colour legend */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs text-muted-foreground">Low (0)</span>
              <div
                className="h-4 w-32 rounded"
                style={{
                  background:
                    "linear-gradient(to right, rgb(20,184,166), rgb(245,158,11), rgb(192,57,43))",
                }}
              />
              <span className="text-xs text-muted-foreground">High (10)</span>
            </div>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors ${
              filter === "all"
                ? "bg-primary/20 border-primary/40 text-primary"
                : "border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20"
            }`}
          >
            All Groups
          </button>
          {majorGroups.map((g) => {
            const digit = g.id.replace("major_", "");
            return (
              <button
                key={g.id}
                onClick={() => setFilter(digit)}
                className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors`}
                style={
                  filter === digit
                    ? {
                        backgroundColor: `${scoreToColor(g.score)}25`,
                        borderColor: `${scoreToColor(g.score)}50`,
                        color: scoreToColor(g.score),
                      }
                    : {
                        borderColor: "rgba(255,255,255,0.1)",
                        color: "rgba(255,255,255,0.5)",
                      }
                }
              >
                {MAJOR_GROUP_DISPLAY[digit]?.split(" ").slice(0, 2).join(" ") || g.name}
              </button>
            );
          })}
        </div>

        {/* Treemap container */}
        <div
          ref={containerRef}
          className="rounded-lg border border-white/8 bg-card overflow-hidden relative"
          style={{ height: "580px" }}
        >
          <svg ref={svgRef} style={{ width: "100%", height: "100%" }} />

          {/* Tooltip */}
          {tooltip && (
            <div
              className="absolute z-10 pointer-events-none bg-card border border-white/15 rounded-lg p-3 shadow-2xl text-xs max-w-xs"
              style={{
                left: Math.min(tooltip.x + 12, dimensions.width - 200),
                top: Math.max(tooltip.y - 80, 8),
              }}
            >
              <div className="font-semibold text-foreground mb-1">
                {tooltip.node.data.name}
              </div>
              {tooltip.node.data.code && (
                <div className="font-mono text-muted-foreground mb-1">
                  SSOC {tooltip.node.data.code}
                </div>
              )}
              <div className="flex items-center gap-2 mb-1">
                <span className="text-muted-foreground">AI Score:</span>
                <span
                  className="font-mono font-bold"
                  style={{ color: scoreToColor(tooltip.node.data.score) }}
                >
                  {tooltip.node.data.score.toFixed(1)}/10
                </span>
                <span
                  className="px-1.5 py-0.5 rounded text-xs"
                  style={{
                    backgroundColor: `${scoreToColor(tooltip.node.data.score)}20`,
                    color: scoreToColor(tooltip.node.data.score),
                  }}
                >
                  {scoreToLabel(tooltip.node.data.score)}
                </span>
              </div>
              {tooltip.node.value && (
                <div className="text-muted-foreground">
                  Employment:{" "}
                  <span className="text-foreground font-mono">
                    {tooltip.node.value.toLocaleString()}
                  </span>
                </div>
              )}
              {tooltip.node.data.rationale && (
                <div className="mt-2 text-muted-foreground leading-relaxed border-t border-white/8 pt-2">
                  {tooltip.node.data.rationale.slice(0, 150)}
                  {tooltip.node.data.rationale.length > 150 ? "…" : ""}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Score reference */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-2">
          {[
            { range: "0–2", label: "Minimal", example: "Roofer, Janitor", score: 1 },
            { range: "2–4", label: "Low", example: "Cook, Driver, Nurse", score: 3 },
            { range: "4–6", label: "Moderate", example: "Retail Worker, Teacher", score: 5 },
            { range: "6–8", label: "High", example: "Accountant, HR Manager", score: 7 },
            { range: "8–10", label: "Very High", example: "Software Dev, Data Analyst", score: 9 },
          ].map((tier) => (
            <div
              key={tier.range}
              className="p-3 rounded border border-white/8 bg-card/50"
              style={{ borderLeftColor: scoreToColor(tier.score), borderLeftWidth: "3px" }}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className="text-xs font-bold font-mono"
                  style={{ color: scoreToColor(tier.score) }}
                >
                  {tier.range}
                </span>
                <span className="text-xs text-muted-foreground">{tier.label}</span>
              </div>
              <div className="text-xs text-muted-foreground leading-tight">{tier.example}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
