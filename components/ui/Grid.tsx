import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** 12-column grid (4 on mobile, 8 on tablet). Place children with col-span-*. */
export function Grid({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "grid grid-cols-4 gap-x-4 gap-y-10 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12",
        className,
      )}
      {...props}
    />
  );
}
