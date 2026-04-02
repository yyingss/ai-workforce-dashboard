/**
 * CategoryBanner — Compact single-line section divider
 * Design: Dark Intelligence Dashboard
 */

interface CategoryBannerProps {
  label: string;
  color: "teal" | "amber" | "violet";
  description: string;
}

const PALETTE = {
  teal:   { border: "border-teal-500/30",   dot: "bg-teal-400",   text: "text-teal-400",   line: "bg-teal-500/50" },
  amber:  { border: "border-amber-500/30",  dot: "bg-amber-400",  text: "text-amber-400",  line: "bg-amber-500/50" },
  violet: { border: "border-violet-500/30", dot: "bg-violet-400", text: "text-violet-400", line: "bg-violet-500/50" },
};

export default function CategoryBanner({ label, color, description }: CategoryBannerProps) {
  const p = PALETTE[color];
  return (
    <div className={`border-t ${p.border} mt-12 mb-0`}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-3 pb-1 flex items-center gap-3">
        <div className={`w-0.5 h-4 rounded-full ${p.line} shrink-0`} />
        <span className={`text-[10px] font-mono font-bold uppercase tracking-[0.2em] ${p.text}`}>{label}</span>
        <span className="text-white/15 text-xs">·</span>
        <span className="text-[11px] text-white/35 leading-relaxed truncate">{description}</span>
      </div>
    </div>
  );
}
