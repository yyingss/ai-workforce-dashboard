/**
 * TreemapChart — Digital AI Exposure treemap
 * Size = employment, Color = AI exposure score (green → red)
 * Built with D3 hierarchy + squarify for reliable rendering
 * Features: search bar, detail side panel with OECD/McKinsey/BCG data
 */

import { useEffect, useRef, useState, useCallback } from "react";
import * as d3Hierarchy from "d3-hierarchy";
import type { TreemapNode } from "@/hooks/useData";
import { scoreToColor, scoreToLabel } from "@/lib/scoreColor";
import { Search, X, ChevronRight } from "lucide-react";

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

interface AdvancedData {
  oecd_dual_index: Record<string, { displacement_risk: number; productivity_uplift: number; quadrant: string; key_tasks_at_risk: string[]; key_tasks_augmented: string[] }>;
  mckinsey_timeline: Record<string, { automation_pct_2025: number; automation_pct_2030: number; automation_pct_2045: number; peak_disruption_year: number; urgency_wave: string; urgency_color: string }>;
  bcg_jagged_frontier: Record<string, { inside_frontier_pct: number; outside_frontier_pct: number; inside_tasks: string[]; outside_tasks: string[]; bcg_finding: string }>;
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

// Map SSOC major group digit → advanced data key
const GROUP_KEY_MAP: Record<string, string> = {
  "1": "Managers",
  "2": "Professionals",
  "3": "Technicians and Associate Professionals",
  "4": "Clerical Support Workers",
  "5": "Service and Sales Workers",
  "6": "Agricultural and Related Workers",
  "7": "Craftsmen and Related Trades Workers",
  "8": "Plant and Machine Operators and Assemblers",
  "9": "Cleaners, Labourers and Related Workers",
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

// ─── Detail side panel ────────────────────────────────────────────────────────

function DetailPanel({
  node,
  advData,
  onClose,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  node: any;
  advData: AdvancedData | null;
  onClose: () => void;
}) {
  const score = node.data?.score ?? node.score ?? 0;
  const name = node.data?.name ?? node.name ?? "";
  const code = node.data?.code ?? node.code ?? "";
  const rationale = node.data?.rationale ?? node.rationale ?? "";
  const employment = node.value ?? node.employment ?? 0;

  // Determine major group key from code
  const majorDigit = code ? code[0] : "";
  const groupKey = GROUP_KEY_MAP[majorDigit] ?? "";

  const oecd = advData?.oecd_dual_index?.[groupKey];
  const mckinsey = advData?.mckinsey_timeline?.[groupKey];
  const bcg = advData?.bcg_jagged_frontier?.[groupKey];

  const WAVE_COLOR: Record<string, string> = {
    red: "#ef4444", orange: "#f97316", amber: "#f59e0b",
    yellow: "#eab308", green: "#22c55e",
  };

  return (
    <div className="flex flex-col h-full bg-white/95 border-l border-slate-200 overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 flex items-start justify-between gap-2 sticky top-0 bg-white/95 backdrop-blur z-10">
        <div className="min-w-0">
          <p className="text-xs font-mono text-slate-500 mb-0.5">SSOC {code}</p>
          <h3 className="text-sm font-bold text-slate-900 leading-snug">{name}</h3>
        </div>
        <button
          onClick={onClose}
          className="flex-shrink-0 p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-4 flex-1">
        {/* AI Exposure Score */}
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-mono">AI Exposure Score</p>
          <div className="flex items-center gap-3">
            <div
              className="text-3xl font-bold font-mono"
              style={{ color: scoreToColor(score) }}
            >
              {score.toFixed(1)}
            </div>
            <div>
              <div
                className="text-xs px-2 py-0.5 rounded font-semibold"
                style={{ backgroundColor: `${scoreToColor(score)}25`, color: scoreToColor(score) }}
              >
                {scoreToLabel(score)}
              </div>
              {employment > 0 && (
                <div className="text-xs text-slate-500 mt-0.5 font-mono">
                  {employment.toLocaleString()} workers
                </div>
              )}
            </div>
          </div>
          {/* Score bar */}
          <div className="mt-2 h-2 bg-slate-50 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: `${score * 10}%`, backgroundColor: scoreToColor(score) }}
            />
          </div>
        </div>

        {/* Rationale */}
        {rationale && (
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-mono">Scoring Rationale</p>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-50 rounded-lg p-3 border border-slate-100">
              {rationale}
            </p>
          </div>
        )}

        {/* OECD Dual Index */}
        {oecd && (
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-mono">OECD Dual Index</p>
            <div className="grid grid-cols-2 gap-2 mb-2">
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-center">
                <div className="text-xl font-bold font-mono text-red-400">{oecd.displacement_risk.toFixed(1)}</div>
                <div className="text-xs text-slate-400 mt-0.5">Displacement Risk</div>
              </div>
              <div className="bg-teal-50 border border-teal-200 rounded-lg p-3 text-center">
                <div className="text-xl font-bold font-mono text-teal-400">{oecd.productivity_uplift.toFixed(1)}</div>
                <div className="text-xs text-slate-400 mt-0.5">Productivity Uplift</div>
              </div>
            </div>
            <div className="bg-slate-50/40 rounded-lg p-2 border border-slate-100">
              <p className="text-xs text-slate-400 font-semibold mb-1">Quadrant: <span className="text-slate-200">{oecd.quadrant}</span></p>
              {oecd.key_tasks_at_risk.length > 0 && (
                <div className="mt-1">
                  <p className="text-xs text-red-400 mb-1">At-risk tasks:</p>
                  {oecd.key_tasks_at_risk.slice(0, 2).map((t, i) => (
                    <p key={i} className="text-xs text-slate-400 flex items-start gap-1">
                      <span className="text-red-500 mt-0.5">·</span> {t}
                    </p>
                  ))}
                </div>
              )}
              {oecd.key_tasks_augmented.length > 0 && (
                <div className="mt-1">
                  <p className="text-xs text-teal-400 mb-1">Augmented tasks:</p>
                  {oecd.key_tasks_augmented.slice(0, 2).map((t, i) => (
                    <p key={i} className="text-xs text-slate-400 flex items-start gap-1">
                      <span className="text-teal-500 mt-0.5">·</span> {t}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* McKinsey Timeline */}
        {mckinsey && (
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-mono">McKinsey Automation Timeline</p>
            <div
              className="rounded-lg p-3 border mb-2"
              style={{
                backgroundColor: `${WAVE_COLOR[mckinsey.urgency_color] ?? "#f59e0b"}15`,
                borderColor: `${WAVE_COLOR[mckinsey.urgency_color] ?? "#f59e0b"}30`,
              }}
            >
              <p
                className="text-xs font-bold mb-1"
                style={{ color: WAVE_COLOR[mckinsey.urgency_color] ?? "#f59e0b" }}
              >
                {mckinsey.urgency_wave}
              </p>
              <p className="text-xs text-slate-400">
                Peak disruption: <span className="text-slate-200 font-mono">{mckinsey.peak_disruption_year}</span>
              </p>
            </div>
            <div className="space-y-1.5">
              {[
                { year: "2025", pct: mckinsey.automation_pct_2025 },
                { year: "2030", pct: mckinsey.automation_pct_2030 },
                { year: "2045", pct: mckinsey.automation_pct_2045 },
              ].map(({ year, pct }) => (
                <div key={year} className="flex items-center gap-2">
                  <span className="text-xs font-mono text-slate-500 w-8">{year}</span>
                  <div className="flex-1 h-1.5 bg-slate-50 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: WAVE_COLOR[mckinsey.urgency_color] ?? "#f59e0b",
                      }}
                    />
                  </div>
                  <span className="text-xs font-mono text-slate-400 w-8 text-right">{pct}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* BCG Jagged Frontier */}
        {bcg && (
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 font-mono">BCG Jagged Frontier</p>
            <div className="flex gap-2 mb-2">
              <div className="flex-1 bg-teal-50 border border-teal-200 rounded-lg p-3 text-center">
                <div className="text-xl font-bold font-mono text-teal-400">{bcg.inside_frontier_pct}%</div>
                <div className="text-xs text-slate-400 mt-0.5">Inside Frontier</div>
                <div className="text-xs text-teal-600 mt-0.5">AI excels</div>
              </div>
              <div className="flex-1 bg-slate-50/40 border border-slate-100 rounded-lg p-3 text-center">
                <div className="text-xl font-bold font-mono text-slate-300">{bcg.outside_frontier_pct}%</div>
                <div className="text-xs text-slate-400 mt-0.5">Outside Frontier</div>
                <div className="text-xs text-slate-600 mt-0.5">Human edge</div>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-2">
              <p className="text-xs text-amber-700 leading-relaxed">{bcg.bcg_finding}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Search results dropdown ──────────────────────────────────────────────────

function SearchResult({
  node,
  onSelect,
}: {
  node: TreemapNode;
  onSelect: (node: TreemapNode) => void;
}) {
  return (
    <button
      onClick={() => onSelect(node)}
      className="w-full text-left px-3 py-2 hover:bg-slate-100 transition-colors flex items-center justify-between gap-2 border-b border-slate-100 last:border-0"
    >
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-200 truncate">{node.name}</p>
        <p className="text-xs text-slate-500 font-mono">SSOC {node.code}</p>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <span
          className="text-xs font-mono font-bold"
          style={{ color: scoreToColor(node.score) }}
        >
          {node.score.toFixed(1)}
        </span>
        <ChevronRight className="w-3 h-3 text-slate-600" />
      </div>
    </button>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function TreemapChart({ nodes }: TreemapChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [dimensions, setDimensions] = useState({ width: 800, height: 580 });

  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<TreemapNode[]>([]);
  const [showResults, setShowResults] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedOccupation, setSelectedOccupation] = useState<any | null>(null);
  const [highlightId, setHighlightId] = useState<string | null>(null);

  // Advanced data
  const [advData, setAdvData] = useState<AdvancedData | null>(null);

  useEffect(() => {
    fetch("/advanced_layers.json")
      .then((r) => r.json())
      .then(setAdvData)
      .catch(() => {});
  }, []);

  const occupationNodes = nodes.filter((n) => n.type === "occupation");

  const majorGroups = nodes
    .filter((n) => n.type === "major_group")
    .sort((a, b) => (b.employment || 0) - (a.employment || 0));

  // Search handler
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }
    const q = searchQuery.toLowerCase();
    const results = occupationNodes
      .filter(
        (n) =>
          n.name.toLowerCase().includes(q) ||
          (n.code && n.code.includes(q))
      )
      .slice(0, 8);
    setSearchResults(results);
    setShowResults(true);
  }, [searchQuery]);

  const handleSelectOccupation = (node: TreemapNode) => {
    setSelectedOccupation(node);
    setHighlightId(node.id);
    setSearchQuery(node.name);
    setShowResults(false);
    // Auto-filter to the node's major group
    const digit = node.parent?.replace("major_", "") ?? "";
    if (digit) setFilter(digit);
    renderTreemap();
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
    setShowResults(false);
    setSelectedOccupation(null);
    setHighlightId(null);
  };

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

    const hierarchyData = buildHierarchy(nodes);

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
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const leaves = root.leaves();
    const groups = filter === "all" ? root.children || [] : [];

    // Draw group background rects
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

        const gw = (group as any).x1 - (group as any).x0;
        if (gw > 60) {
          const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
          text.setAttribute("x", String((group as any).x0 + 6));
          text.setAttribute("y", String((group as any).y0 + 14));
          text.setAttribute("fill", scoreToColor(group.data.score));
          text.setAttribute("font-size", "10");
          text.setAttribute("font-weight", "600");
          text.setAttribute("font-family", "'Aptos', 'Segoe UI', system-ui, sans-serif");
          text.setAttribute("clip-path", `url(#clip-${group.data.id})`);

          const shortName = group.data.name.split(" ").slice(0, 3).join(" ");
          text.textContent = shortName;
          g.appendChild(text);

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

    // Draw leaf rectangles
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
      const isHighlighted = highlightId && leaf.data.id === highlightId;

      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", String(lx0));
      rect.setAttribute("y", String(ly0));
      rect.setAttribute("width", String(lw));
      rect.setAttribute("height", String(lh));
      rect.setAttribute("fill", color);
      rect.setAttribute("stroke", isHighlighted ? "rgba(255,255,255,1)" : "rgba(0,0,0,0.45)");
      rect.setAttribute("stroke-width", isHighlighted ? "2.5" : "0.5");
      rect.setAttribute("rx", "1");
      rect.setAttribute("opacity", isHighlighted ? "1" : "0.85");

      // Hover effect
      g.addEventListener("mouseenter", (e) => {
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
        rect.setAttribute("stroke", isHighlighted ? "rgba(255,255,255,1)" : "rgba(0,0,0,0.5)");
        rect.setAttribute("stroke-width", isHighlighted ? "2.5" : "0.5");
        rect.setAttribute("opacity", isHighlighted ? "1" : "0.82");
        setTooltip(null);
      });

      // Click to open detail panel
      g.addEventListener("click", () => {
        setSelectedOccupation(leaf);
        setHighlightId(leaf.data.id);
        setSearchQuery(leaf.data.name);
        setShowResults(false);
      });

      g.appendChild(rect);

      // Label text
      if (lw > 45 && lh > 20) {
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
        text.setAttribute("x", String(lx0 + lw / 2));
        text.setAttribute("y", String(ly0 + lh / 2));
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("fill", "rgba(255,255,255,0.9)");
        text.setAttribute("font-size", lw > 100 && lh > 40 ? "10" : "8");
        text.setAttribute("font-family", "'Aptos', 'Segoe UI', system-ui, sans-serif");
        text.setAttribute("font-weight", "500");
        text.setAttribute("pointer-events", "none");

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

        const maxChars = Math.floor(lw / 5.5);
        const name = leaf.data.name.length > maxChars
          ? leaf.data.name.slice(0, maxChars - 1) + "…"
          : leaf.data.name;
        text.textContent = name;
        g.appendChild(text);

        if (lw > 80 && lh > 35) {
          const scoreText = document.createElementNS("http://www.w3.org/2000/svg", "text");
          scoreText.setAttribute("x", String(lx0 + lw / 2));
          scoreText.setAttribute("y", String(ly0 + lh / 2 + 12));
          scoreText.setAttribute("text-anchor", "middle");
          scoreText.setAttribute("fill", "rgba(255,255,255,0.7)");
          scoreText.setAttribute("font-size", "8");
          scoreText.setAttribute("font-family", "'Aptos', 'Segoe UI', system-ui, sans-serif");
          scoreText.setAttribute("font-weight", "700");
          scoreText.setAttribute("pointer-events", "none");
          scoreText.setAttribute("clip-path", `url(#${clipId})`);
          scoreText.textContent = leaf.data.score.toFixed(1);
          g.appendChild(scoreText);
        }
      }

      svg.appendChild(g);
    });
  }, [nodes, filter, dimensions, highlightId]);

  useEffect(() => {
    renderTreemap();
  }, [renderTreemap]);

  const showSidePanel = selectedOccupation !== null;

  return (
    <section id="treemap" className="py-12">
      <div className="container">
        {/* Section header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest px-2">
              Digital AI Exposure
            </span>
            <div className="h-px flex-1 bg-slate-200" />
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
                for very high. Click any rectangle or search below for a detailed breakdown.
              </p>
            </div>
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

        {/* Search bar */}
        <div className="relative mb-4">
          <div className="flex items-center gap-2 bg-slate-2000 border border-slate-200 rounded-xl px-3 py-2 focus-within:border-teal-500/50 transition-colors">
            <Search className="w-4 h-4 text-slate-500 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => searchResults.length > 0 && setShowResults(true)}
              placeholder="Search any occupation — e.g. 'software engineer', 'nurse', 'accountant'…"
              className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-600 outline-none"
            />
            {searchQuery && (
              <button onClick={clearSearch} className="text-slate-500 hover:text-slate-300 transition-colors">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Search results dropdown */}
          {showResults && searchResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-2xl z-20 overflow-hidden">
              {searchResults.map((node) => (
                <SearchResult key={node.id} node={node} onSelect={handleSelectOccupation} />
              ))}
            </div>
          )}
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-4">
          <button
            onClick={() => setFilter("all")}
            className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors ${
              filter === "all"
                ? "bg-primary/20 border-primary/40 text-primary"
                : "border-slate-200 text-muted-foreground hover:text-foreground hover:border-slate-300"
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
                className="px-3 py-1.5 text-xs font-medium rounded border transition-colors"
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

        {/* Treemap + side panel layout */}
        <div className={`flex gap-4 ${showSidePanel ? "items-stretch" : ""}`}>
          {/* Treemap */}
          <div
            ref={containerRef}
            className="flex-1 rounded-lg border border-slate-200 bg-card overflow-hidden relative"
            style={{ height: "580px" }}
          >
            <svg ref={svgRef} style={{ width: "100%", height: "100%" }} />

            {/* Tooltip */}
            {tooltip && (
              <div
                className="absolute z-10 pointer-events-none bg-card border border-slate-300 rounded-lg p-3 shadow-2xl text-xs max-w-xs"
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
                  <div className="mt-2 text-muted-foreground leading-relaxed border-t border-slate-200 pt-2">
                    {tooltip.node.data.rationale.slice(0, 150)}
                    {tooltip.node.data.rationale.length > 150 ? "…" : ""}
                  </div>
                )}
                <p className="text-xs text-slate-600 mt-1 italic">Click for full breakdown →</p>
              </div>
            )}
          </div>

          {/* Detail side panel */}
          {showSidePanel && (
            <div
              className="rounded-lg border border-slate-200 overflow-hidden flex-shrink-0"
              style={{ width: "300px", height: "580px" }}
            >
              <DetailPanel
                node={selectedOccupation}
                advData={advData}
                onClose={clearSearch}
              />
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
              className="p-3 rounded border border-slate-200 bg-card/50"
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
