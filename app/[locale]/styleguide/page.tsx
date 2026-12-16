import type { Metadata } from "next";
import {
  Button,
  Container,
  Divider,
  Eyebrow,
  Grid,
  Heading,
  Icon,
  type IconName,
  Img,
  Logo,
  Section,
  Stat,
  Tag,
  Text,
  type Tone,
} from "@/components/ui";

// Internal review page for the design system (phase 2). Not indexed.
export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const colours = [
  {
    name: "ink",
    hex: "#000000",
    use: "Text, dark sections, primary hover",
    swatch: "bg-ink",
    dark: true,
  },
  {
    name: "ink-soft",
    hex: "#0A0A0A",
    use: "Card overlays, footer",
    swatch: "bg-ink-soft",
    dark: true,
  },
  {
    name: "forest",
    hex: "#16231B",
    use: "Brand: buttons, active states, feature blocks",
    swatch: "bg-forest",
    dark: true,
  },
  {
    name: "paper",
    hex: "#FFFEFA",
    use: "Default page background",
    swatch: "bg-paper",
  },
  {
    name: "cream",
    hex: "#F9F5EB",
    use: "Alternate section background",
    swatch: "bg-cream",
  },
  {
    name: "sand",
    hex: "#ECE7D9",
    use: "Value blocks, subtle fills",
    swatch: "bg-sand",
  },
  {
    name: "stone",
    hex: "#D9DBD7",
    use: "Borders, image placeholders",
    swatch: "bg-stone",
  },
  {
    name: "line",
    hex: "forest 20%",
    use: "Hairlines, list dividers",
    swatch: "bg-line",
  },
  {
    name: "overlay",
    hex: "#020203 37%",
    use: "Scrim on photos under text",
    swatch: "bg-overlay",
    dark: true,
  },
] as const;

const typeScale = [
  {
    token: "display-xl",
    size: "44 → 112px",
    sample: "Building the future",
    cls: "font-display text-display-xl uppercase",
  },
  {
    token: "display-lg",
    size: "36 → 72px",
    sample: "Our diversified industries",
    cls: "font-display text-display-lg uppercase",
  },
  {
    token: "display-md",
    size: "28 → 48px",
    sample: "Integrity",
    cls: "font-display text-display-md uppercase",
  },
  {
    token: "h3",
    size: "20 → 24px",
    sample: "Ghargrow Agro-Industries",
    cls: "font-display text-h3 uppercase",
  },
  {
    token: "body-lg",
    size: "18 → 20px",
    sample:
      "Ghrghar is a diversified holding company overseeing a portfolio of businesses across multiple sectors.",
    cls: "text-body-lg",
  },
  {
    token: "body",
    size: "16px",
    sample:
      "What began in 1992 as a bold vision to build a diversified, family-led enterprise has grown into a global group of companies.",
    cls: "text-body",
  },
  {
    token: "small",
    size: "14px",
    sample: "9th Floor, O14 Tower, Marasi Drive, Business Bay, Dubai",
    cls: "text-small",
  },
  {
    token: "label",
    size: "11 → 13px · Google Sans",
    sample: "Who we are · Dubai 14:34",
    cls: "font-label text-label uppercase",
  },
] as const;

const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160];

const tones: Tone[] = ["paper", "cream", "sand", "forest", "ink"];

const icons: IconName[] = [
  "arrow-up-right",
  "arrow-right",
  "arrow-left",
  "chevron-down",
  "plus",
  "minus",
  "close",
  "menu",
  "external",
  "linkedin",
  "instagram",
  "facebook",
];

function Block({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-8 border-t border-line py-16">
      <Eyebrow className="mb-10">{title}</Eyebrow>
      {children}
    </section>
  );
}

export default function StyleguidePage() {
  return (
    <main>
      <Container className="pt-16 pb-8">
        <Eyebrow className="mb-6">
          Ghrghar Group · Design system · Phase 2
        </Eyebrow>
        <Heading as="h1" size="display-xl">
          Styleguide
        </Heading>
        <Text size="lg" muted className="mt-6">
          Every token and base component, from docs/WEBSITE-BRIEF.md §3. Resize
          the window to see the fluid type and spacing.
        </Text>
        <nav
          className="mt-10 flex flex-wrap gap-2"
          aria-label="Styleguide sections"
        >
          {[
            "logo",
            "colour",
            "type",
            "spacing",
            "buttons",
            "tags",
            "icons",
            "tones",
            "stats",
            "image",
            "grid",
          ].map((id) => (
            <a key={id} href={`#${id}`}>
              <Tag className="hover:bg-sand">{id}</Tag>
            </a>
          ))}
        </nav>
      </Container>

      <Container>
        <Block id="logo" title="Logo (interim raster, mono on screen)">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="flex items-center justify-center rounded-xs bg-paper p-12 ring-1 ring-line">
              <Logo className="h-10" />
            </div>
            <div className="flex items-center justify-center rounded-xs bg-forest p-12">
              <Logo tone="paper" className="h-10" />
            </div>
            <div className="flex items-center justify-center gap-8 rounded-xs bg-cream p-12">
              <Logo variant="mark" className="size-16" />
              <Logo variant="mark" className="size-10" />
            </div>
            <div className="flex items-center justify-center gap-8 rounded-xs bg-ink p-12">
              <Logo variant="mark" tone="paper" className="size-16" />
              <Logo variant="mark" tone="paper" className="size-10" />
            </div>
          </div>
          <Text size="sm" muted className="mt-4">
            Recoloured from the navy PNG. Replace with the client&apos;s vector
            logo (SVG) when it arrives.
          </Text>
        </Block>

        <Block id="colour" title="Colour">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {colours.map((c) => (
              <div key={c.name}>
                <div
                  className={`flex aspect-[4/3] items-end rounded-xs p-3 ring-1 ring-line ${c.swatch} ${
                    "dark" in c ? "text-paper" : "text-ink"
                  }`}
                >
                  <span className="font-label text-label uppercase">Aa</span>
                </div>
                <p className="mt-3 font-label text-label uppercase">{c.name}</p>
                <p className="text-small tabular-nums opacity-70">{c.hex}</p>
                <p className="mt-1 text-small opacity-70">{c.use}</p>
              </div>
            ))}
          </div>
          <Text size="sm" muted className="mt-6">
            Navy #012169 is print only and has no token on screen.
          </Text>
        </Block>

        <Block
          id="type"
          title="Typography · Inter Display / Inter / Google Sans"
        >
          <div className="flex flex-col">
            {typeScale.map((t) => (
              <div
                key={t.token}
                className="grid gap-4 border-b border-line py-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-3">
                  <p className="font-label text-label uppercase">{t.token}</p>
                  <p className="text-small opacity-70">{t.size}</p>
                </div>
                <p className={`lg:col-span-9 ${t.cls}`}>{t.sample}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block id="spacing" title="Spacing · radius 2px · no shadows">
          <div className="flex flex-col gap-3">
            {spacing.map((px) => (
              <div key={px} className="flex items-center gap-6">
                <span className="w-12 text-small tabular-nums opacity-70">
                  {px}
                </span>
                <span
                  className="h-3 rounded-xs bg-forest"
                  style={{ width: px }}
                />
              </div>
            ))}
          </div>
          <Text size="sm" muted className="mt-6">
            Sections: 96px → 160px vertical padding (section-y), 64px → 96px
            (section-y-sm). Page gutters 20px → 40px, max width 1440px.
          </Text>
        </Block>

        <Block id="buttons" title="Buttons">
          <div className="flex flex-wrap items-center gap-4">
            <Button href="/contact">Contact us</Button>
            <Button href="/about" variant="secondary">
              About Ghrghar
            </Button>
            <Button href="/industries" variant="text">
              Explore industries
            </Button>
            <Button href="/industries" icon="arrow-right">
              With arrow
            </Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4 rounded-xs bg-forest p-8 text-paper">
            <Button href="/contact" variant="inverse">
              Inverse
            </Button>
            <Button href="/about" variant="secondary">
              Secondary on dark
            </Button>
            <Button
              href="https://www.linkedin.com/company/ghrghar-group/"
              variant="text"
            >
              External link
            </Button>
          </div>
        </Block>

        <Block id="tags" title="Tags">
          <div className="flex flex-wrap gap-2">
            <Tag>Real estate</Tag>
            <Tag>Libya</Tag>
            <Tag>Press</Tag>
            <Tag active>Agriculture</Tag>
          </div>
        </Block>

        <Block id="icons" title="Icons · functional only, 1.5px outline">
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
            {icons.map((name) => (
              <div
                key={name}
                className="flex flex-col items-center gap-3 rounded-xs border border-line py-6"
              >
                <Icon name={name} className="size-6" />
                <span className="text-small opacity-70">{name}</span>
              </div>
            ))}
          </div>
        </Block>
      </Container>

      <Container>
        <Block id="tones" title="Section tones">
          <span />
        </Block>
      </Container>
      {tones.map((tone) => (
        <Section key={tone} tone={tone} spacing="sm">
          <Container>
            <Grid className="items-end">
              <div className="col-span-4 md:col-span-5">
                <Eyebrow className="mb-4">Tone · {tone}</Eyebrow>
                <Heading size="display-md">Integrity</Heading>
              </div>
              <div className="col-span-4 md:col-span-3 lg:col-span-5 lg:col-start-8">
                <Text>
                  We uphold integrity by ensuring transparency and trust in all
                  our interactions.
                </Text>
                <Divider className="my-6" />
                <Button href="/about" variant="text">
                  Our values
                </Button>
              </div>
            </Grid>
          </Container>
        </Section>
      ))}

      <Container>
        <Block
          id="stats"
          title="Stats (placeholder numbers until the client confirms)"
        >
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <Stat
              value="5"
              label="Countries"
              caption="UAE, Libya, Egypt, UK and France"
            />
            <Stat
              value="18"
              label="Companies"
              caption="Across nine industries"
            />
            <Stat
              value="9"
              label="Industries"
              caption="From agriculture to digital solutions"
            />
            <Stat value="30+" label="Years" caption="Building since 1992" />
          </div>
        </Block>

        <Block id="image" title="Image with overlay">
          <div className="relative">
            <Img
              src="/images/styleguide-sample.jpg"
              alt="Sample photograph from ghrghar.com"
              overlay
              frameClassName="aspect-[16/9] rounded-xs"
              sizes="(min-width: 1440px) 1360px, 100vw"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-paper md:p-10">
              <Eyebrow className="mb-3">We are Ghrghar Group</Eyebrow>
              <Heading size="display-lg">Foundation of excellence</Heading>
            </div>
          </div>
        </Block>

        <Block id="grid" title="Grid · 4 / 8 / 12 columns">
          <Grid className="gap-y-4">
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                className="col-span-1 flex h-20 items-end justify-center rounded-xs bg-sand pb-2 text-small tabular-nums"
              >
                {i + 1}
              </div>
            ))}
          </Grid>
        </Block>
      </Container>
    </main>
  );
}
