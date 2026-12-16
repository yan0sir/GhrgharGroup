import Image from "next/image";
import { cn } from "@/lib/cn";

// Interim raster logo recoloured from the navy original. Replace with the
// client's vector files (SVG) when they arrive; the API stays the same.
// width/height are the largest display size (CSS sets the actual size), so
// next/image serves a small file instead of the 1600px source.
const files = {
  full: {
    ink: "/brand/logo-black.png",
    paper: "/brand/logo-paper.png",
    width: 400,
    height: 63,
  },
  mark: {
    ink: "/brand/mark-black.png",
    paper: "/brand/mark-paper.png",
    width: 96,
    height: 96,
  },
} as const;

type LogoProps = {
  /** "full" = mark + Arabic + GHRGHAR GROUP; "mark" = icon only. */
  variant?: "full" | "mark";
  /** Monochrome on screen (brief §2): ink on light, paper on dark. */
  tone?: "ink" | "paper";
  className?: string;
  priority?: boolean;
};

export function Logo({
  variant = "full",
  tone = "ink",
  className,
  priority,
}: LogoProps) {
  const f = files[variant];
  return (
    <Image
      src={f[tone]}
      width={f.width}
      height={f.height}
      alt="Ghrghar Group"
      priority={priority}
      className={cn(variant === "full" ? "h-8 w-auto" : "size-10", className)}
    />
  );
}
