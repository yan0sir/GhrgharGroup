"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/ui";
import type { ImageRef, Value } from "@/lib/content";
import { cn } from "@/lib/cn";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Item = Value & {
  image: ImageRef;
  /** Raise the photo, when its subject would sit behind the words. */
  raised?: boolean;
};

const photoBox = (item: Item) =>
  cn("absolute inset-x-0 bottom-0", item.raised ? "h-[128%]" : "h-full");

/**
 * Mission and vision as one screen. The page holds while a bar fills under
 * each word of the title in turn, and that word's photo and statement are
 * uncovered beside it. Picking a word goes straight to it. On small screens
 * they are photo cards to swipe through.
 */
export function PurposeSequence({
  title,
  items,
  link,
}: {
  title: string;
  items: Item[];
  link: { href: string; label: string };
}) {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      if (!document.documentElement.classList.contains("motion")) return;
      const el = root.current!;
      const bars = el.querySelectorAll("[data-bar]");
      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: {
            trigger: el,
            start: () =>
              `top top+=${document.querySelector("header")?.offsetHeight ?? 96}`,
            end: () => `+=${window.innerHeight * 0.6 * items.length}`,
            pin: true,
            pinSpacing: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) =>
              setActive(
                Math.min(
                  items.length - 1,
                  Math.floor(self.progress * items.length),
                ),
              ),
          },
        });
        gsap.set(bars, { scaleX: 0 });
        bars.forEach((bar, i) => tl.to(bar, { scaleX: 1 }, i));
        pin.current = tl.scrollTrigger ?? null;
        return () => {
          pin.current = null;
        };
      });
    },
    { scope: root },
  );

  const pick = (i: number) => {
    const st = pin.current;
    if (!st) return setActive(i);
    const y = st.start + ((i + 0.5) / items.length) * (st.end - st.start);
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo(0, y);
  };

  // The title, with each item's own word picked out of it.
  const parts = title.split(
    new RegExp(`(${items.map((item) => item.title).join("|")})`, "i"),
  );
  const indexOf = (part: string) =>
    items.findIndex((item) => item.title.toLowerCase() === part.toLowerCase());

  return (
    <section ref={root} className="bg-mist text-ink">
      {/* Desktop: names on one side, the photo of the lit one on the other. */}
      <div className="grid h-[calc(100svh-var(--header-h))] min-h-[32rem] grid-cols-[5fr_7fr] max-lg:hidden">
        <div className="flex flex-col justify-between gap-6 px-(--gutter) py-[clamp(1.5rem,6svh,4rem)]">
          <div>
            <h2
              data-m-reveal=""
              className="max-w-[14ch] font-display text-display-md leading-[1.3] uppercase"
            >
              {parts.map((part, n) => {
                const i = indexOf(part);
                if (i < 0) return part;
                return (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={active === i}
                    onClick={() => pick(i)}
                    className="relative inline-block uppercase"
                  >
                    {part}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-ink/10"
                    >
                      <span
                        data-bar
                        className={cn(
                          "absolute inset-0 origin-[0_0] bg-gold rtl:origin-[100%_0]",
                          active !== i && "motion-reduce:opacity-0",
                        )}
                      />
                    </span>
                  </button>
                );
              })}
            </h2>
            {items.map((item) => (
              <p key={item.key} className="sr-only">
                {item.title}: {item.statement}
              </p>
            ))}
          </div>
          <Button href={link.href} variant="text" className="self-start">
            {link.label}
          </Button>
        </div>

        <div aria-hidden className="relative overflow-hidden bg-ink">
          {items.map((item, i) => (
            <div
              key={item.key}
              className="absolute inset-0 overflow-hidden transition-[clip-path] duration-[1.1s] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:transition-none"
              style={{
                clipPath: i <= active ? "inset(0)" : "inset(100% 0 0 0)",
              }}
            >
              <div className={photoBox(item)}>
                <Image
                  src={item.image.src}
                  alt=""
                  fill
                  sizes="58vw"
                  className={cn(
                    "object-cover transition-transform duration-[1.8s] ease-out-expo motion-reduce:transition-none",
                    i > active && "scale-[1.18]",
                  )}
                />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-midnight/90 via-midnight/40 via-30% to-transparent" />
            </div>
          ))}
          {items.map((item, i) => (
            <p
              key={item.key}
              className={cn(
                "absolute inset-x-0 bottom-0 max-w-[38ch] p-(--gutter) pb-[clamp(1.5rem,6svh,4rem)] font-display text-[clamp(1.5rem,min(2.5vw,4.4svh),2.375rem)] leading-[1.2] text-pretty text-paper transition-[opacity,translate] ease-out-expo motion-reduce:transition-none",
                active === i
                  ? "opacity-100 delay-300 duration-1000"
                  : "translate-y-6 opacity-0 duration-300",
              )}
            >
              {item.statement}
            </p>
          ))}
        </div>
      </div>

      {/* Small screens: cards to swipe. */}
      <div className="py-16 lg:hidden">
        <div className="flex flex-col items-start gap-6 px-(--gutter)">
          <h2
            data-m-lines=""
            className="max-w-[14ch] font-display text-display-md uppercase"
          >
            {title}
          </h2>
        </div>
        <ul
          tabIndex={0}
          aria-label={title}
          className="mt-10 flex snap-x snap-mandatory scroll-px-(--gutter) [scrollbar-width:none] gap-3 overflow-x-auto px-(--gutter)"
        >
          {items.map((item) => (
            <li
              key={item.key}
              className="relative isolate flex aspect-[3/4] w-[80%] shrink-0 snap-start flex-col justify-end overflow-hidden bg-midnight p-6 text-paper sm:w-[44%]"
            >
              <div className="absolute inset-x-0 top-0 -z-20 h-[72%] overflow-hidden">
                <div className={photoBox(item)}>
                  <Image
                    src={item.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 44vw, 80vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <span className="absolute inset-0 -z-10 bg-linear-to-t from-midnight from-30% via-midnight/60 via-50% to-transparent to-75%" />
              <h3 className="font-display text-[1.875rem] leading-none uppercase">
                {item.title}
              </h3>
              <p className="mt-4 border-t border-gold pt-4">{item.statement}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 px-(--gutter)">
          <Button href={link.href} variant="text">
            {link.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
