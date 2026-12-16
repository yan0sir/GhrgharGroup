import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/cn";
import { motion } from "@/lib/motion/attrs";

type Polymorphic<T extends ElementType, P = object> = P & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof P | "as">;

const headingSizes = {
  "display-xl": "text-display-xl",
  "display-lg": "text-display-lg",
  "display-md": "text-display-md",
  h3: "text-h3",
} as const;

/**
 * Headlines: always uppercase, Inter Display cut. The size is independent of
 * the HTML level, so pick `as` for document outline and `size` for looks.
 */
export function Heading<T extends ElementType = "h2">({
  as,
  size = "display-lg",
  animate = size !== "h3",
  className,
  ...props
}: Polymorphic<
  T,
  {
    size?: keyof typeof headingSizes;
    /** Masked line reveal on scroll (display sizes by default). */
    animate?: boolean;
  }
>) {
  const Tag = as ?? "h2";
  return (
    <Tag
      className={cn(
        "font-display text-balance uppercase",
        headingSizes[size],
        className,
      )}
      {...(animate ? motion.lines : {})}
      {...props}
    />
  );
}

/** Small uppercase label above a heading, e.g. "WHO WE ARE". */
export function Eyebrow<T extends ElementType = "p">({
  as,
  className,
  ...props
}: Polymorphic<T>) {
  const Tag = as ?? "p";
  return (
    <Tag
      className={cn("font-label text-label uppercase", className)}
      {...props}
    />
  );
}

const textSizes = {
  lg: "text-body-lg",
  md: "text-body",
  sm: "text-small",
} as const;

/** Body copy. `muted` lowers emphasis without a new colour. */
export function Text<T extends ElementType = "p">({
  as,
  size = "md",
  muted = false,
  className,
  ...props
}: Polymorphic<T, { size?: keyof typeof textSizes; muted?: boolean }>) {
  const Tag = as ?? "p";
  return (
    <Tag
      className={cn(
        "max-w-[65ch] text-pretty",
        textSizes[size],
        muted && "opacity-70",
        className,
      )}
      {...props}
    />
  );
}
