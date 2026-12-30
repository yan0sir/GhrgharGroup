/**
 * Motion is declared on server-rendered markup with these data attributes and
 * run by <MotionRoot /> (components/layout/MotionRoot.tsx). Without JS, or
 * with reduced motion, everything renders statically.
 *
 * Only use them on markup that renders once per page: elements added later
 * (e.g. filtered lists) would stay hidden, because nothing animates them in.
 */
export const motion = {
  /** Headline: lines slide up from a mask when scrolled into view. */
  lines: { "data-m-lines": "" },
  /** Fade and rise when scrolled into view. */
  reveal: { "data-m-reveal": "" },
  /** Children fade and rise in a stagger (lists, card grids). */
  stagger: { "data-m-stagger": "" },
  /** Image frame: the image scales 1.08 → 1 and fades in. */
  image: { "data-m-image": "" },
  /** Hero: plays on load instead of on scroll. */
  hero: { "data-m-hero": "" },
  /** Hero photo layer: moves slower than the page as it scrolls away. */
  parallax: { "data-m-parallax": "" },
  /** Oversized photo layer: pans gently inside its frame while on screen. */
  pan: { "data-m-pan": "" },
  /** Photo layer that starts large and settles back inside its frame. */
  zoom: { "data-m-zoom": "" },
  /** Uncovers from the bottom edge up, in step with its neighbours. */
  wipe: { "data-m-wipe": "" },
  /** Thin line that draws itself as the section scrolls through. */
  draw: { "data-m-draw": "" },
  /** Hero keyword that drifts and fades in and out. */
  drift: { "data-m-drift": "" },
} as const;

/** Count up to the number once visible (plain integers only). */
export const countAttrs = (value: string) =>
  /^\d{1,3}$/.test(value) ? { "data-m-count": value } : {};
