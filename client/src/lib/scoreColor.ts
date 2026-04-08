/**
 * Returns a CSS color string for a given AI exposure score (0-10).
 * Spectrum: teal (0) → amber (5) → crimson (10)
 * Tuned for light/white backgrounds — slightly darker and more saturated.
 */
export function scoreToColor(score: number): string {
  const t = Math.max(0, Math.min(10, score)) / 10;

  // Three-stop gradient: teal → amber → crimson
  if (t <= 0.5) {
    // teal to amber
    const u = t / 0.5;
    const r = Math.round(13 + u * (217 - 13));
    const g = Math.round(148 + u * (119 - 148));
    const b = Math.round(136 + u * (6 - 136));
    return `rgb(${r},${g},${b})`;
  } else {
    // amber to crimson
    const u = (t - 0.5) / 0.5;
    const r = Math.round(217 + u * (185 - 217));
    const g = Math.round(119 + u * (28 - 119));
    const b = Math.round(6 + u * (28 - 6));
    return `rgb(${r},${g},${b})`;
  }
}

/**
 * Returns a hex color for a given score.
 */
export function scoreToHex(score: number): string {
  const t = Math.max(0, Math.min(10, score)) / 10;
  if (t <= 0.5) {
    const u = t / 0.5;
    const r = Math.round(13 + u * (217 - 13));
    const g = Math.round(148 + u * (119 - 148));
    const b = Math.round(136 + u * (6 - 136));
    return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
  } else {
    const u = (t - 0.5) / 0.5;
    const r = Math.round(217 + u * (185 - 217));
    const g = Math.round(119 + u * (28 - 119));
    const b = Math.round(6 + u * (28 - 6));
    return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
  }
}

/**
 * Returns a label for the exposure tier.
 */
export function scoreToLabel(score: number): string {
  if (score < 2) return "Minimal";
  if (score < 4) return "Low";
  if (score < 6) return "Moderate";
  if (score < 8) return "High";
  return "Very High";
}

/**
 * Returns a CSS class for the exposure tier.
 */
export function scoreToTierClass(score: number): string {
  if (score < 2) return "tier-minimal";
  if (score < 4) return "tier-low";
  if (score < 6) return "tier-moderate";
  if (score < 8) return "tier-high";
  return "tier-very-high";
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K`;
  return n.toString();
}
