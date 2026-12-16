import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type Tone = "paper" | "cream" | "sand" | "forest" | "ink";

/**
 * Background + text colour for a band of the page. Also sets --line so
 * dividers and borders inside read correctly on light and dark tones.
 */
export const toneClasses: Record<Tone, string> = {
  paper: "bg-paper text-ink [--line:var(--color-line)]",
  cream: "bg-cream text-ink [--line:var(--color-line)]",
  sand: "bg-sand text-ink [--line:var(--color-line)]",
  forest: "bg-forest text-paper [--line:rgb(255_254_250/0.2)]",
  ink: "bg-ink text-paper [--line:rgb(255_254_250/0.2)]",
};

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  tone?: Tone;
  /** Vertical padding: "lg" 96→160px, "sm" 64→96px, "none". */
  spacing?: "lg" | "sm" | "none";
};

export function Section({
  tone = "paper",
  spacing = "lg",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        toneClasses[tone],
        spacing === "lg" && "section-y",
        spacing === "sm" && "section-y-sm",
        className,
      )}
      {...props}
    />
  );
}
