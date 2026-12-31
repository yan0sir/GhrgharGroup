"use client";

import { type RefObject, useEffect, useState } from "react";
import { usePathname } from "@/i18n/navigation";

type Rgb = [number, number, number];

/**
 * solid: the section's own colour. clear: see-through, over a page's opening
 * photo. glass: semi-transparent and blurred, over photos further down.
 */
type Surface = { color: string; look: "solid" | "clear" | "glass" };

const PAPER = "rgb(255, 255, 255)";
const MIDNIGHT = "rgb(15, 30, 61)";
const NAVY = "rgb(28, 60, 117)";
/** Stands for "an opening photo" while votes are counted. */
const CLEAR = "clear";

/**
 * Where to look across the width of the screen, just under the header, and
 * how much each place counts. The logo's side leads: titles sit there too.
 */
const COLUMNS = [
  { at: 0.04, weight: 1.5 },
  { at: 0.2, weight: 1.5 },
  { at: 0.36, weight: 1.5 },
  { at: 0.5, weight: 1 },
  { at: 0.64, weight: 1 },
  { at: 0.8, weight: 1 },
  { at: 0.96, weight: 1 },
];

/** What each page opens with, so the header is right before it is measured. */
function opening(pathname: string): Surface {
  const solid = (color: string): Surface => ({ color, look: "solid" });
  if (pathname === "/news") return solid(PAPER);
  if (pathname.startsWith("/news/")) return solid(NAVY);
  if (pathname === "/contact" || pathname === "/leadership") return solid(NAVY);
  if (pathname === "/careers") return solid("rgb(180, 203, 230)");
  if (pathname === "/privacy-policy") return solid("rgb(233, 225, 207)");
  if (pathname === "/partners" || pathname === "/global-presence") {
    return solid(MIDNIGHT);
  }
  return { color: MIDNIGHT, look: "clear" };
}

/**
 * A photo that opens the page is clear until it starts to scroll, then
 * frosted, so the words on it never run through the menu.
 */
const openingPhoto = (img: Element) => {
  const hero = img.closest("[data-under-header]");
  if (!hero) return null;
  return hero.getBoundingClientRect().top > -24 ? CLEAR : MIDNIGHT;
};

const parse = (color: string): { rgb: Rgb; alpha: number } | null => {
  const m = color.match(/^rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(/[\s,/]+/).map(Number);
  return { rgb: [r, g, b], alpha: a };
};

/** WCAG relative luminance, 0 (black) to 1 (white). */
const luminance = (rgb: Rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** White text reads better than ink on anything darker than this. */
const isDark = (color: string) => {
  const c = parse(color);
  return c ? luminance(c.rgb) < 0.22 : false;
};

/** A photo counts as light or dark; the header then takes our own colour. */
const photoColors = new Map<string, string>();
function photoColor(img: HTMLImageElement): string | null {
  if (!img.naturalWidth) return null;
  const known = photoColors.get(img.currentSrc);
  if (known) return known;
  let color = MIDNIGHT;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 8;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (ctx) {
    ctx.drawImage(img, 0, 0, 8, 8);
    const { data } = ctx.getImageData(0, 0, 8, 8);
    let sum = 0;
    for (let i = 0; i < data.length; i += 4) {
      sum += luminance([data[i], data[i + 1], data[i + 2]]);
    }
    if (sum / 64 > 0.5) color = PAPER;
  }
  photoColors.set(img.currentSrc, color);
  return color;
}

const isShown = (el: Element | null): boolean => {
  let opacity = 1;
  for (let e = el; e && e !== document.body; e = e.parentElement) {
    opacity *= Number(getComputedStyle(e).opacity);
    if (opacity < 0.5) return false;
  }
  return true;
};

/** The colour filling the page at a point; small cards and text don't count. */
function colorAt(x: number, y: number) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.closest("body > header")) continue;
    // Backgrounds that come and go within a scene.
    if (el.matches('[data-header-bg="none"]')) continue;
    const box = el.getBoundingClientRect();
    const wholeWidth = box.width > innerWidth * 0.95;
    const large =
      box.width > innerWidth * 0.3 && box.height > innerHeight * 0.35;
    if (!wholeWidth && !large && !el.matches("[data-header-bg]")) continue;
    if (el instanceof HTMLImageElement) {
      if (!isShown(el)) continue;
      if (!el.complete) return "loading";
      const color = openingPhoto(el) ?? photoColor(el);
      if (color) return { color, photo: true };
      continue;
    }
    const background = getComputedStyle(el).backgroundColor;
    const c = parse(background);
    if (c && c.alpha > 0.9 && isShown(el)) {
      return { color: `rgb(${c.rgb.join(", ")})`, photo: false };
    }
  }
  return null;
}

/**
 * The main colour under the header. Plain colours win over photos. Null when
 * there is nothing to go on yet, such as a photo that is still loading.
 */
function measure(header: HTMLElement): Surface | null {
  const y = header.getBoundingClientRect().bottom + 1;
  const plain = new Map<string, number>();
  const photo = new Map<string, number>();
  for (const { at, weight } of COLUMNS) {
    const found = colorAt(innerWidth * at, y);
    if (found === "loading") return null;
    if (!found) continue;
    const votes = found.photo ? photo : plain;
    votes.set(found.color, (votes.get(found.color) ?? 0) + weight);
  }
  const top = (votes: Map<string, number>) =>
    [...votes].sort((a, b) => b[1] - a[1])[0];
  const best = top(plain);
  if (best && best[1] >= 2) return { color: best[0], look: "solid" };
  const picture = top(photo)?.[0];
  if (picture === CLEAR) return { color: MIDNIGHT, look: "clear" };
  if (picture) return { color: picture, look: "glass" };
  return best ? { color: best[0], look: "solid" } : null;
}

/**
 * How the header should look over whatever is beneath it. The page is
 * measured on every scrolled frame, and on a slow beat besides, because
 * pinned scenes keep changing colour after the scrolling has stopped.
 */
export function useHeaderColor(ref: RefObject<HTMLElement | null>) {
  const pathname = usePathname();
  const [measured, setMeasured] = useState<Surface & { path: string }>();

  useEffect(() => {
    const check = () => {
      if (document.hidden || !ref.current) return;
      if (document.querySelector("dialog[open]")) return;
      const found = measure(ref.current);
      if (!found) return;
      setMeasured((last) =>
        last?.path === pathname &&
        last.color === found.color &&
        last.look === found.look
          ? last
          : { path: pathname, ...found },
      );
    };
    // Every frame while the page moves, so the colour changes the moment a
    // section arrives; a slow beat covers scenes that settle afterwards.
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        check();
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const timer = window.setInterval(check, 100);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, [pathname, ref]);

  const { color, look } =
    measured?.path === pathname ? measured : opening(pathname);
  const alpha = { solid: 1, clear: 0, glass: 0.78 }[look];
  return {
    background: color.replace(/^rgb\((.+)\)$/, `rgba($1, ${alpha})`),
    dark: isDark(color),
    look,
  };
}
