import type { ReactNode } from "react";
import { Eyebrow, Grid, Heading, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import { motion } from "@/lib/motion/attrs";

/** Eyebrow + heading on the left, intro and/or action on the right. */
export function SectionIntro({
  eyebrow,
  heading,
  intro,
  action,
  className,
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <Grid className={cn("items-end", className)}>
      <div className="col-span-4 md:col-span-8 lg:col-span-7">
        <Eyebrow {...motion.reveal} className="mb-5">
          {eyebrow}
        </Eyebrow>
        <Heading>{heading}</Heading>
      </div>
      {(intro || action) && (
        <div
          {...motion.reveal}
          className="col-span-4 flex flex-col items-start gap-5 md:col-span-6 lg:col-span-4 lg:col-start-9"
        >
          {intro && <Text muted>{intro}</Text>}
          {action}
        </div>
      )}
    </Grid>
  );
}
