"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Smoothed wheel scrolling (Lenis), driven by GSAP's ticker so ScrollTrigger
 * scenes stay in step with it. Off when the visitor prefers reduced motion.
 * Touch scrolling stays native.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.085, anchors: true });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  // New page: start at the top, or at the linked section, without easing from
  // the old position.
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    window.__lenis?.scrollTo(section ?? 0, { immediate: true, force: true });
  }, [pathname]);

  return null;
}
