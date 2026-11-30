interface SectionLabelProps {
  index: string;
  label: string;
}

export function SectionLabel({ index, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-ultrawide text-gold-500/80">
      <span className="text-gold-500">{index}</span>
      <span className="h-px w-10 bg-gold-500/40" />
      <span>{label}</span>
    </div>
  );
}
