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
 * Mission, vision and values as one screen. Their names stand in a column;
 * the page holds while each lights up in turn and uncovers its own photo and
 * statement beside it. Picking a name goes straight to it. On small screens
 * the same six are photo cards to swipe through.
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
      const rail = el.querySelector("[data-rail]");
      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem)", () => {
        const tween = gsap.fromTo(
          rail,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: () =>
                `top top+=${document.querySelector("header")?.offsetHeight ?? 96}`,
              end: () => `+=${window.innerHeight * 2.6}`,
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
          },
        );
        pin.current = tween.scrollTrigger ?? null;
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

  return (
    <section ref={root} className="bg-mist text-ink">
      {/* Desktop: names on one side, the photo of the lit one on the other. */}
      <div className="grid h-[calc(100svh-var(--header-h))] min-h-[32rem] grid-cols-[5fr_7fr] max-lg:hidden">
        <div className="flex flex-col justify-between gap-6 px-(--gutter) py-[clamp(1.5rem,6svh,4rem)]">
          <h2
            data-m-lines=""
            className="max-w-[14ch] font-display text-display-md uppercase"
          >
            {title}
          </h2>
          <div className="relative ps-7">
            <span
              aria-hidden
              className="absolute inset-y-0 start-0 w-px bg-line"
            />
            <span
              data-rail
              aria-hidden
              className="absolute inset-y-0 start-0 w-0.5 origin-top bg-gold motion-reduce:hidden"
            />
            <ul>
              {items.map((item, i) => (
                <li key={item.key}>
                  <button
                    type="button"
                    aria-pressed={active === i}
                    onClick={() => pick(i)}
                    className={cn(
                      "block py-[0.55svh] text-start font-display text-[clamp(1.5rem,min(3.3vw,5.6svh),3.5rem)] leading-[1.1] uppercase transition-[opacity,translate] duration-700 ease-out-expo",
                      active === i
                        ? "translate-x-2 rtl:-translate-x-2"
                        : "opacity-55 hover:opacity-100",
                    )}
                  >
                    {item.title}
                  </button>
                  <p className="sr-only">{item.statement}</p>
                </li>
              ))}
            </ul>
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
