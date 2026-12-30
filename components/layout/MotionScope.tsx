"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { type ReactNode, useRef, ViewTransition } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

// Dev-only handle for debugging motion in the browser console.
if (process.env.NODE_ENV === "development" && typeof window !== "undefined") {
  (window as unknown as { __gsap: unknown }).__gsap = { gsap, ScrollTrigger };
}

declare global {
  interface Window {
    __motionReady?: boolean;
  }
}

const EASE = "expo.out";
const START = "top 88%";

/**
 * Fade and rise into place, ending at each element's own CSS opacity (some
 * are meant to be 60-90%), read before the tween touches it.
 */
function fadeUp(
  targets: Element[],
  vars: gsap.TweenVars & { distance?: number },
) {
  const { distance = 28, ...rest } = vars;
  const opacity = targets.map((el) => getComputedStyle(el).opacity);
  return gsap.fromTo(
    targets,
    { opacity: 0, visibility: "visible", y: distance },
    { opacity: (i: number) => opacity[i], y: 0, ease: EASE, ...rest },
  );
}

/**
 * Wrap a page's content in this. After that content has hydrated, it runs the
 * animations declared inside it with lib/motion attributes; on unmount
 * (navigating away) useGSAP reverts every tween, trigger and split.
 *
 * It must live inside the page, not the layout: effects there can run before
 * the page hydrates, and GSAP would edit markup React hasn't claimed yet.
 */
export function MotionScope({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      window.__motionReady = true;
      const root = document.documentElement;
      if (!root.classList.contains("motion")) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const main = scope.current;
        if (!main) return;
        const q = (sel: string) =>
          Array.from(main.querySelectorAll<HTMLElement>(sel));

        // Headlines: masked line slide-up.
        for (const el of q("[data-m-lines]")) {
          const inHero = el.closest("[data-m-hero]");
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            linesClass: "m-line",
            autoSplit: true,
            onSplit(self) {
              gsap.set(el, { visibility: "visible" });
              return gsap.from(self.lines, {
                yPercent: 135,
                duration: 1.1,
                stagger: 0.09,
                ease: EASE,
                delay: inHero ? 0.15 : 0,
                scrollTrigger: inHero
                  ? undefined
                  : { trigger: el, start: START, once: true },
              });
            },
          });
        }

        // Hero: everything else in the hero fades up on load.
        for (const hero of q("[data-m-hero]")) {
          const items = Array.from(
            hero.querySelectorAll<HTMLElement>(
              "[data-m-reveal], [data-m-stagger] > *",
            ),
          );
          fadeUp(items, {
            distance: 24,
            duration: 1,
            stagger: 0.08,
            delay: 0.45,
          });
        }

        // Single reveals.
        for (const el of q("[data-m-reveal]").filter(
          (e) => !e.closest("[data-m-hero]"),
        )) {
          fadeUp([el], {
            distance: 32,
            duration: 1,
            scrollTrigger: { trigger: el, start: START, once: true },
          });
        }

        // Staggered children.
        for (const group of q("[data-m-stagger]").filter(
          (e) => !e.closest("[data-m-hero]"),
        )) {
          fadeUp(Array.from(group.children), {
            duration: 0.9,
            stagger: 0.07,
            scrollTrigger: { trigger: group, start: START, once: true },
          });
        }

        // Images: scale down into place.
        for (const frame of q("[data-m-image]")) {
          const img = frame.querySelector("img");
          if (!img) continue;
          gsap.fromTo(
            img,
            { scale: 1.08, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              duration: 1.4,
              ease: EASE,
              clearProps: "transform",
              scrollTrigger: { trigger: frame, start: "top 92%", once: true },
            },
          );
        }

        // Hero photos hang back as the page scrolls on.
        for (const el of q("[data-m-parallax]")) {
          gsap.to(el, {
            yPercent: 14,
            ease: "none",
            scrollTrigger: {
              trigger: el.closest("section") ?? el,
              start: "clamp(top top+=96)",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        // Photos pan inside their frame.
        for (const el of q("[data-m-pan]")) {
          gsap.fromTo(
            el,
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }

        // Photos that start large and settle back inside a fixed frame.
        for (const el of q("[data-m-zoom]")) {
          gsap.fromTo(
            el,
            { scale: 1.7 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "clamp(center 45%)",
                scrub: 0.5,
              },
            },
          );
        }

        // Tiles uncover upwards, neighbours one after another.
        const tiles = q("[data-m-wipe]");
        if (tiles.length > 0) {
          gsap.set(tiles, { clipPath: "inset(100% 0% 0% 0%)" });
          ScrollTrigger.batch(tiles, {
            start: "top 90%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.3,
                stagger: 0.12,
                ease: "expo.inOut",
                clearProps: "clipPath",
              }),
          });
        }

        // Lines that draw with the scroll.
        for (const el of q("[data-m-draw]")) {
          gsap.fromTo(
            el,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                end: "top 40%",
                scrub: 0.6,
              },
            },
          );
        }

        // Stats: count up once.
        for (const el of q("[data-m-count]")) {
          const target = Number(el.dataset.mCount);
          const counter = { n: 0 };
          el.textContent = "0";
          gsap.to(counter, {
            n: target,
            duration: 1.6,
            ease: "power3.out",
            snap: { n: 1 },
            onUpdate: () => {
              el.textContent = String(counter.n);
            },
            scrollTrigger: { trigger: el, start: START, once: true },
          });
        }

        // Hero keywords: drift slowly and fade in and out, out of step.
        for (const el of q("[data-m-drift]")) {
          gsap.to(el, {
            x: () => gsap.utils.random(-60, 60),
            y: () => gsap.utils.random(-30, 30),
            duration: gsap.utils.random(7, 12),
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
          gsap
            .timeline({
              repeat: -1,
              delay: gsap.utils.random(0, 4),
              repeatDelay: gsap.utils.random(1, 4),
            })
            .fromTo(
              el,
              { autoAlpha: 0 },
              { autoAlpha: 0.75, duration: 1.6, ease: "sine.inOut" },
            )
            .to(
              el,
              { autoAlpha: 0, duration: 1.6, ease: "sine.inOut" },
              `+=${gsap.utils.random(3, 6)}`,
            );
        }

        // Parallax: elements drift at their own speed (large screens only).
        if (window.matchMedia("(min-width: 64rem)").matches) {
          for (const el of q("[data-m-speed]")) {
            const speed = Number(el.dataset.mSpeed);
            if (!speed) continue;
            gsap.fromTo(
              el,
              { yPercent: -speed * 100 },
              {
                yPercent: speed * 100,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          }
        }

        // Layout can shift once fonts and images settle.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });

      return () => mm.revert();
    },
    { scope },
  );

  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div ref={scope} data-m-scope="" className="flex flex-1 flex-col">
        {children}
      </div>
    </ViewTransition>
  );
}
