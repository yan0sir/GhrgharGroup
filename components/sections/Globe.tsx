"use client";

import { useEffect, useRef } from "react";
import { landDots, litCountries } from "@/lib/globe-data";

type Vec = [number, number, number];

export type GlobeCountry = {
  slug: string;
  label: string;
  /** Where the globe turns to when the country is picked. */
  lat: number;
  lon: number;
};

const RAD = Math.PI / 180;
/** Middle of the region the group works in: the spin slows down here. */
const REGION_LON = 26;
const TILT = 24;

/** Longitude and latitude to a point on the unit sphere. */
const vec = (lon: number, lat: number): Vec => {
  const c = Math.cos(lat * RAD);
  return [
    c * Math.sin(lon * RAD),
    Math.sin(lat * RAD),
    c * Math.cos(lon * RAD),
  ];
};

const dots: Vec[] = [];
for (let i = 0; i < landDots.length; i += 2)
  dots.push(vec(landDots[i] / 10, landDots[i + 1] / 10));

const shapes = Object.entries(litCountries).map(([slug, rings]) => ({
  slug,
  rings: rings.map((ring) => ring.map(([lon, lat]) => vec(lon, lat))),
}));

const HOME = vec(55.27, 25.2);

/** An arc from Dubai that lifts off the surface and lands on the place. */
const arcTo = (lon: number, lat: number): Vec[] => {
  const end = vec(lon, lat);
  const angle = Math.acos(
    HOME[0] * end[0] + HOME[1] * end[1] + HOME[2] * end[2],
  );
  return Array.from({ length: 49 }, (_, i) => {
    const t = i / 48;
    const a = Math.sin((1 - t) * angle) / Math.sin(angle);
    const b = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + Math.sin(Math.PI * t) * angle * 0.22;
    return [0, 1, 2].map((k) => (a * HOME[k] + b * end[k]) * lift) as Vec;
  });
};
const arcs = [
  arcTo(13.19, 32.89),
  arcTo(31.24, 30.04),
  arcTo(-3.9, 56.2),
  arcTo(2.4, 46.8),
];

/** Where each name sits, in pixels from the country at a 300px radius. */
const labelAt: Record<
  string,
  { dx: number; dy: number; align: CanvasTextAlign }
> = {
  uae: { dx: 18, dy: 22, align: "start" },
  libya: { dx: 0, dy: 4, align: "center" },
  egypt: { dx: 0, dy: 4, align: "center" },
  uk: { dx: -34, dy: -8, align: "end" },
  france: { dx: -32, dy: 14, align: "end" },
};

const shortest = (from: number, to: number) =>
  ((((to - from) % 360) + 540) % 360) - 180;

/**
 * A slowly spinning globe with the group's countries lit in gold and arcs
 * running out from Dubai. It eases off as our region comes round, turns to
 * `active` when one is picked, and can be dragged. Drawn on a canvas, only
 * while on screen; with reduced motion it holds still on our region.
 */
export function Globe({
  countries,
  active,
  label,
  className,
}: {
  countries: GlobeCountry[];
  active: string | null;
  label: string;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef<GlobeCountry | null>(null);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    target.current = countries.find((c) => c.slug === active) ?? null;
    wake.current();
  }, [active, countries]);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const token = (name: string) => css.getPropertyValue(name).trim();
    const colour = {
      midnight: token("--color-midnight"),
      navy: token("--color-navy"),
      steel: token("--color-steel"),
      powder: token("--color-powder"),
      gold: token("--color-gold"),
      sand: token("--color-sand"),
      ink: token("--color-ink"),
      paper: token("--color-paper"),
    };
    const font = getComputedStyle(el).fontFamily;

    let size = 0;
    let lon = still ? REGION_LON : REGION_LON - 95;
    let lat = TILT;
    let zoom = 1;
    // Opens with a quick turn that settles on our region.
    let spin = still ? 0 : 90;
    let frame = 0;
    let last = 0;
    let visible = false;
    let drag: { x: number; y: number } | null = null;
    const glow: Record<string, number> = {};

    const draw = (time: number) => {
      const dpr = el.width / size;
      const c = size / 2;
      const R = size * 0.42 * zoom;
      const sinL = Math.sin(lon * RAD);
      const cosL = Math.cos(lon * RAD);
      const sinT = Math.sin(lat * RAD);
      const cosT = Math.cos(lat * RAD);
      /** Turn a point to face the viewer: x and y on screen, z towards us. */
      const turn = ([x, y, z]: Vec): Vec => {
        const x1 = x * cosL - z * sinL;
        const z1 = x * sinL + z * cosL;
        return [x1, y * cosT - z1 * sinT, y * sinT + z1 * cosT];
      };

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      // Air around the globe.
      const air = ctx.createRadialGradient(c, c, R * 0.96, c, c, R * 1.17);
      air.addColorStop(0, colour.steel);
      air.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.34;
      ctx.fillStyle = air;
      ctx.beginPath();
      ctx.arc(c, c, R * 1.17, 0, 7);
      ctx.fill();
      ctx.globalAlpha = 1;

      // The sea, lit from the upper edge.
      const sea = ctx.createRadialGradient(
        c - R * 0.35,
        c - R * 0.45,
        R * 0.1,
        c,
        c,
        R,
      );
      sea.addColorStop(0, colour.navy);
      sea.addColorStop(1, colour.midnight);
      ctx.fillStyle = sea;
      ctx.beginPath();
      ctx.arc(c, c, R, 0, 7);
      ctx.fill();
      ctx.strokeStyle = colour.steel;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Land, in four steps of brightness towards the middle.
      const bands: number[][] = [[], [], [], []];
      for (const p of dots) {
        const [x, y, z] = turn(p);
        if (z > 0.02)
          bands[Math.min(3, Math.floor(z * 4))].push(c + x * R, c - y * R);
      }
      ctx.fillStyle = colour.powder;
      bands.forEach((band, i) => {
        const r = (R / 300) * (0.75 + i * 0.22);
        ctx.globalAlpha = 0.2 + i * 0.17;
        ctx.beginPath();
        for (let k = 0; k < band.length; k += 2) {
          ctx.moveTo(band[k] + r, band[k + 1]);
          ctx.arc(band[k], band[k + 1], r, 0, 7);
        }
        ctx.fill();
      });

      // Our countries. Points past the horizon are held on the edge.
      for (const s of shapes) {
        const lit = glow[s.slug] ?? 0;
        ctx.beginPath();
        let seen = false;
        for (const ring of s.rings) {
          ring.forEach((p, i) => {
            const [px, py, z] = turn(p);
            let x = px;
            let y = py;
            if (z > 0) seen = true;
            else {
              const d = Math.hypot(x, y) || 1;
              x /= d;
              y /= d;
            }
            if (i === 0) ctx.moveTo(c + x * R, c - y * R);
            else ctx.lineTo(c + x * R, c - y * R);
          });
          ctx.closePath();
        }
        if (!seen) continue;
        ctx.lineJoin = "round";
        ctx.strokeStyle = colour.gold;
        ctx.globalAlpha = 0.14 + lit * 0.16;
        ctx.lineWidth = 9 + lit * 8;
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = colour.gold;
        ctx.fill();
        ctx.globalAlpha = lit;
        ctx.fillStyle = colour.sand;
        ctx.fill();
        ctx.globalAlpha = 0.9;
        ctx.strokeStyle = colour.sand;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Arcs from Dubai, each with a light travelling along it.
      ctx.lineCap = "round";
      arcs.forEach((arc, n) => {
        const pts = arc.map(turn);
        const line = (from: number, to: number) => {
          ctx.beginPath();
          let pen = false;
          for (let i = from; i <= to; i++) {
            const [x, y, z] = pts[i];
            if (z < 0 && Math.hypot(x, y) < 1) {
              pen = false;
              continue;
            }
            if (pen) ctx.lineTo(c + x * R, c - y * R);
            else ctx.moveTo(c + x * R, c - y * R);
            pen = true;
          }
          ctx.stroke();
        };
        ctx.strokeStyle = colour.sand;
        ctx.globalAlpha = 0.4;
        ctx.lineWidth = 1;
        line(0, 48);
        if (still) return;
        const head = Math.floor(((time / 3600 + n * 0.27) % 1.35) * 48);
        if (head < 58) {
          ctx.globalAlpha = 1;
          ctx.strokeStyle = colour.paper;
          ctx.lineWidth = 2;
          line(Math.min(48, Math.max(0, head - 9)), Math.min(48, head));
        }
      });

      // Dubai: a steady point with a slow ripple.
      const [hx, hy, hz] = turn(HOME);
      if (hz > 0) {
        const wave = still ? 0.4 : (time / 2400) % 1;
        ctx.strokeStyle = colour.paper;
        ctx.globalAlpha = (1 - wave) * 0.8;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(c + hx * R, c - hy * R, 4 + wave * 16, 0, 7);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = colour.paper;
        ctx.beginPath();
        ctx.arc(c + hx * R, c - hy * R, 3.4, 0, 7);
        ctx.fill();
      }

      // Names fade as they near the horizon.
      const k = R / 300;
      ctx.textBaseline = "middle";
      for (const country of countries) {
        const [x, y, z] = turn(vec(country.lon, country.lat));
        const at = labelAt[country.slug];
        if (!at || z < 0.25) continue;
        ctx.globalAlpha = Math.min(1, (z - 0.25) * 4);
        ctx.textAlign = at.align;
        const inside = at.align === "center";
        ctx.font = `${inside ? 600 : 500} ${Math.max(10, (inside ? 12.5 : 14) * Math.min(1.15, k))}px ${font}`;
        ctx.fillStyle = inside ? colour.ink : colour.paper;
        ctx.fillText(
          country.label,
          c + x * R + at.dx * k,
          c - y * R + at.dy * k,
        );
      }
      ctx.globalAlpha = 1;
    };

    const step = (time: number) => {
      frame = 0;
      const dt = Math.min(0.05, (time - last) / 1000 || 0.016);
      last = time;
      const to = target.current;
      const ease = 1 - Math.exp(-dt * 3.2);
      if (to) {
        lon += shortest(lon, to.lon) * ease;
        lat += (to.lat - 6 - lat) * ease;
        spin = 0;
      } else if (!drag) {
        // Unhurried in front of us, quicker round the far side.
        const away = (1 - Math.cos((lon - REGION_LON) * RAD)) / 2;
        const cruise = 5 + away * 30;
        spin += (cruise - spin) * (1 - Math.exp(-dt * 1.6));
        lon += spin * dt;
        lat += (TILT - lat) * (1 - Math.exp(-dt * 1.2));
      }
      zoom += ((to ? 1.12 : 1) - zoom) * ease;
      for (const c of countries) {
        const now = glow[c.slug] ?? 0;
        glow[c.slug] = now + ((to?.slug === c.slug ? 1 : 0) - now) * ease * 1.4;
      }
      draw(time);
      if (visible && !still) frame = requestAnimationFrame(step);
    };
    const start = () => {
      if (!frame && size && visible) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    };
    wake.current = () => {
      if (!still) return start();
      // No movement: go straight to the picked country.
      const to = target.current;
      lon = to?.lon ?? REGION_LON;
      lat = to ? to.lat - 6 : TILT;
      for (const c of countries) glow[c.slug] = to?.slug === c.slug ? 1 : 0;
      if (size) draw(0);
    };

    const resize = new ResizeObserver(([entry]) => {
      size = entry.contentRect.width;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = el.height = Math.round(size * dpr);
      if (size) draw(performance.now());
      wake.current();
    });
    resize.observe(el);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake.current();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    });
    seen.observe(el);

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      el.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const turnBy = (e.clientX - drag.x) * (57 / (size * 0.42));
      lon -= turnBy;
      spin = Math.max(-160, Math.min(160, -turnBy * 60));
      lat = Math.max(
        -50,
        Math.min(70, lat + (e.clientY - drag.y) * (57 / (size * 0.42))),
      );
      drag = { x: e.clientX, y: e.clientY };
      if (still) draw(0);
    };
    const up = () => {
      drag = null;
    };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    return () => {
      cancelAnimationFrame(frame);
      visible = false;
      resize.disconnect();
      seen.disconnect();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      wake.current = () => {};
    };
  }, [countries]);

  return (
    <canvas ref={canvas} role="img" aria-label={label} className={className} />
  );
}
