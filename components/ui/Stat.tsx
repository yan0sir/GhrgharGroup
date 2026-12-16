import { cn } from "@/lib/cn";

type StatProps = {
  value: string;
  label: string;
  caption?: string;
  className?: string;
};

/** Big number + label (count-up animation is added in phase 10). */
export function Stat({ value, label, caption, className }: StatProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 border-t border-(--line,var(--color-line)) pt-5",
        className,
      )}
    >
      <p className="font-display text-display-lg tabular-nums">{value}</p>
      <p className="font-label text-label uppercase">{label}</p>
      {caption && (
        <p className="max-w-[32ch] text-small opacity-70">{caption}</p>
      )}
    </div>
  );
}
