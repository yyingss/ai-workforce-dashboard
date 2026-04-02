/**
 * SectionDivider — Visual separator between major site sections
 */

interface SectionDividerProps {
  label: string;
  description: string;
  color: "amber" | "teal" | "violet";
}

const PALETTE = {
  amber: { line: "bg-amber-500/30", text: "text-amber-400", desc: "text-amber-300/40" },
  teal: { line: "bg-teal-500/30", text: "text-teal-400", desc: "text-teal-300/40" },
  violet: { line: "bg-violet-500/30", text: "text-violet-400", desc: "text-violet-300/40" },
};

export default function SectionDivider({ label, description, color }: SectionDividerProps) {
  const c = PALETTE[color];
  return (
    <div className="px-4 md:px-8 py-12 max-w-7xl mx-auto">
      <div className="flex items-center gap-4">
        <div className={`h-px flex-1 ${c.line}`} />
        <div className="text-center shrink-0">
          <div className={`text-xs font-mono ${c.text} uppercase tracking-[0.2em] mb-1`}>{label}</div>
          <div className={`text-[10px] ${c.desc}`}>{description}</div>
        </div>
        <div className={`h-px flex-1 ${c.line}`} />
      </div>
    </div>
  );
}
