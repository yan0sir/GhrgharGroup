/**
 * Accent swatches (tokens in globals.css), each with a readable text colour.
 * Used in order for tiles, chips, row hovers and value cards.
 */
export const swatches = [
  { name: "navy", bg: "#1c3c75", fg: "#ffffff" },
  { name: "powder", bg: "#b4cbe6", fg: "#121826" },
  { name: "steel", bg: "#5a7fb8", fg: "#ffffff" },
  { name: "sand", bg: "#e9e1cf", fg: "#1c3c75" },
  { name: "midnight", bg: "#0f1e3d", fg: "#e9e1cf" },
  { name: "clay", bg: "#b89b6e", fg: "#121826" },
  { name: "ice", bg: "#e3ebf5", fg: "#1c3c75" },
] as const;

export type Swatch = (typeof swatches)[number];

/** The swatch for position `i`, cycling through the list. */
export const swatch = (i: number): Swatch => swatches[i % swatches.length];
