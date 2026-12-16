import { cn } from "@/lib/cn";

/** Hairline rule. Uses the section's --line colour (see Section tones). */
export function Divider({ className }: { className?: string }) {
  return (
    <hr
      className={cn(
        "border-0 border-t border-(--line,var(--color-line))",
        className,
      )}
    />
  );
}
