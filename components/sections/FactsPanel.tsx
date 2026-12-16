import type { ReactNode } from "react";
import { motion } from "@/lib/motion/attrs";

/** Definition list of facts; rows without a value are skipped. */
export function FactsPanel({
  title,
  facts,
}: {
  title: string;
  facts: { label: string; value?: ReactNode }[];
}) {
  const rows = facts.filter((f) => f.value);
  if (rows.length === 0) return null;
  return (
    <aside
      {...motion.reveal}
      aria-label={title}
      className="rounded-xs bg-cream p-6 md:p-8"
    >
      <h2 className="mb-4 font-label text-label uppercase">{title}</h2>
      <dl>
        {rows.map((f) => (
          <div
            key={f.label}
            className="flex flex-col gap-1 border-t border-line py-4"
          >
            <dt className="font-label text-label uppercase opacity-60">
              {f.label}
            </dt>
            <dd className="text-small break-words">{f.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
