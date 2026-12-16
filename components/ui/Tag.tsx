import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Small uppercase chip for industry, country or article type. */
export function Tag({
  className,
  active = false,
  ...props
}: ComponentPropsWithoutRef<"span"> & { active?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-xs border px-2 py-1 font-label text-label uppercase",
        active
          ? "border-forest bg-forest text-paper"
          : "border-(--line,var(--color-line))",
        className,
      )}
      {...props}
    />
  );
}
