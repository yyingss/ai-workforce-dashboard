/**
 * SectionDivider — Visual separator between major site sections (light theme)
 */

interface SectionDividerProps {
  label: string;
  description: string;
  color: "amber" | "teal" | "violet";
}

const PALETTE = {
  amber: { line: "bg-amber-300", text: "text-amber-700", desc: "text-amber-500" },
  teal: { line: "bg-teal-300", text: "text-teal-700", desc: "text-teal-500" },
  violet: { line: "bg-violet-300", text: "text-violet-700", desc: "text-violet-500" },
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
