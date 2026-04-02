/**
 * CategoryBanner — section group divider
 * Colours: teal (Exposure Study) | amber (Research Insight) | violet (Workforce Transformation)
 */

interface CategoryBannerProps {
  label: string;
  color: "teal" | "amber" | "violet";
  description: string;
}

const PALETTE = {
  teal: {
    border: "border-teal-500/40",
    bg: "bg-teal-500/8",
    dot: "bg-teal-400",
    label: "text-teal-300",
    line: "from-teal-500/60 to-transparent",
    badge: "bg-teal-500/15 border-teal-500/30 text-teal-300",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-teal-400">
        <circle cx="8" cy="8" r="3" fill="currentColor" opacity="0.8" />
        <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      </svg>
    ),
  },
  amber: {
    border: "border-amber-500/40",
    bg: "bg-amber-500/8",
    dot: "bg-amber-400",
    label: "text-amber-300",
    line: "from-amber-500/60 to-transparent",
    badge: "bg-amber-500/15 border-amber-500/30 text-amber-300",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-amber-400">
        <path d="M8 2L10 6H14L11 9L12 13L8 11L4 13L5 9L2 6H6L8 2Z" fill="currentColor" opacity="0.8" />
      </svg>
    ),
  },
  violet: {
    border: "border-violet-500/40",
    bg: "bg-violet-500/8",
    dot: "bg-violet-400",
    label: "text-violet-300",
    line: "from-violet-500/60 to-transparent",
    badge: "bg-violet-500/15 border-violet-500/30 text-violet-300",
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-violet-400">
        <path d="M8 1L15 5V11L8 15L1 11V5L8 1Z" stroke="currentColor" strokeWidth="1.5" fill="currentColor" opacity="0.3" />
        <path d="M8 5L11 7V10L8 12L5 10V7L8 5Z" fill="currentColor" opacity="0.8" />
      </svg>
    ),
  },
};

export default function CategoryBanner({ label, color, description }: CategoryBannerProps) {
  const p = PALETTE[color];

  return (
    <div className={`relative border-t border-b ${p.border} ${p.bg} py-5 mt-8 mb-0`}>
      {/* Left accent line */}
      <div className={`absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b ${p.line}`} />

      <div className="container">
        <div className="flex items-center gap-3">
          {/* Icon */}
          <div className={`w-8 h-8 rounded-lg border ${p.border} bg-background/60 flex items-center justify-center shrink-0`}>
            {p.icon}
          </div>

          {/* Text */}
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className={`text-xs font-bold uppercase tracking-[0.15em] ${p.label}`}>
                {label}
              </span>
              <div className={`w-1.5 h-1.5 rounded-full ${p.dot} opacity-70`} />
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
