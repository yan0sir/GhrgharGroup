import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Button, Container, Eyebrow, Heading } from "@/components/ui";
import { heroKeywords } from "@/lib/content";
import { cn } from "@/lib/cn";
import { motion } from "@/lib/motion/attrs";

// Keyword positions inside the grid (percent of hero width/height). Static for
// now; the drift animation is added in phase 10. Later ones show on larger screens.
// Percent of the free area above the headline, so words never sit behind it.
const positions = [
  { x: 6, y: 10 },
  { x: 58, y: 4 },
  { x: 30, y: 30 },
  { x: 74, y: 38 },
  { x: 10, y: 62 },
  { x: 46, y: 70 },
  { x: 84, y: 76 },
  { x: 24, y: 2 },
  { x: 88, y: 12 },
  { x: 40, y: 16 },
  { x: 62, y: 56 },
  { x: 18, y: 44 },
];

/**
 * Varsity-style hero: full-bleed photo split by thin grid lines, keywords
 * scattered across the cells, giant uppercase headline bottom-left.
 */
export async function HomeHero() {
  const t = await getTranslations("Home.hero");

  return (
    <section
      {...motion.hero}
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-ink text-paper lg:min-h-[calc(100svh-6.8rem)]"
    >
      <Image
        src="/images/home/hero-port.jpg"
        alt={t("image")}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/80 via-ink/25 to-ink/35" />

      {/* Grid lines: 2×3 on mobile, 3×2 from tablet */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid grid-cols-2 grid-rows-3 md:grid-cols-3 md:grid-rows-2"
      >
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="border-e border-b border-glass" />
        ))}
      </div>

      {/* Keywords */}
      <ul
        aria-hidden
        className="pointer-events-none relative mx-[clamp(1.25rem,0.833rem+1.852vw,2.5rem)] mt-10 min-h-32 flex-1"
      >
        {heroKeywords.map((word, i) => (
          <li
            key={word}
            {...motion.drift}
            className={cn(
              "absolute font-label text-label whitespace-nowrap uppercase opacity-70",
              i >= 5 && "hidden md:block",
              i >= 9 && "md:hidden lg:block",
            )}
            style={{
              insetInlineStart: `${positions[i].x}%`,
              top: `${positions[i].y}%`,
            }}
          >
            {word}
          </li>
        ))}
      </ul>

      <Container className="relative flex flex-col gap-8 pt-8 pb-10 md:pb-14">
        <Eyebrow {...motion.reveal}>{t("eyebrow")}</Eyebrow>
        <Heading as="h1" size="display-xl" className="max-w-[14ch]">
          {t("headline")}
        </Heading>
        <div {...motion.reveal} className="flex flex-wrap gap-3">
          <Button href="/about" variant="inverse">
            {t("ctaAbout")}
          </Button>
          <Button href="/industries" variant="secondary" icon="arrow-right">
            {t("ctaIndustries")}
          </Button>
        </div>
      </Container>
    </section>
  );
}
