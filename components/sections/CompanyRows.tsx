import { ListRow, Tag } from "@/components/ui";
import { countryBySlug, type Company } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";

/** Company list rows (industry page, "more from" on company pages). */
export function CompanyRows({ companies }: { companies: Company[] }) {
  return (
    <ul {...motion.stagger} className="border-b border-line">
      {companies.map((c) => (
        <ListRow
          key={c.slug}
          href={`/companies/${c.slug}`}
          title={c.name}
          label={c.city}
          description={c.summary}
          meta={
            c.country ? <Tag>{countryBySlug[c.country].short}</Tag> : undefined
          }
        />
      ))}
    </ul>
  );
}
