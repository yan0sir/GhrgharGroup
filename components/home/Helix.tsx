import { cn } from "@/lib/cn";

type HelixProps = {
  /** Colours of the two strands. */
  colors: [string, string];
  /** Height in px of one copy of the pattern (the SVG repeats it twice). */
  height?: number;
  className?: string;
};

const WIDTH = 56;
const AMPLITUDE = 17;
const PERIOD = 260;
const STROKE = 12;

function strand(height: number, phase: number) {
  const points: string[] = [];
  for (let y = -STROKE; y <= height + STROKE; y += 4) {
    const x =
      WIDTH / 2 + AMPLITUDE * Math.sin((2 * Math.PI * y) / PERIOD + phase);
    points.push(`${x.toFixed(2)},${y}`);
  }
  return `M${points.join("L")}`;
}

/**
 * Two strands twisting round each other, with stitch marks along them: the
 * group's long-term ties, drawn as a decorative ribbon. Twice the given
 * height so a parent can scroll it seamlessly (translate by -50%).
 */
export function Helix({ colors, height = 1560, className }: HelixProps) {
  const total = height * 2;
  const paths = [strand(total, 0), strand(total, Math.PI)];
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${total}`}
      width={WIDTH}
      height={total}
      className={cn("block overflow-visible", className)}
    >
      {paths.map((d, i) => (
        <g key={i}>
          <path
            d={d}
            fill="none"
            stroke={colors[i]}
            strokeWidth={STROKE}
            strokeLinecap="round"
          />
          <path
            d={d}
            fill="none"
            stroke="#121826"
            strokeWidth={STROKE - 4}
            strokeDasharray="2 9 5 22"
            strokeDashoffset={i * 11}
            opacity={0.85}
          />
          <path
            d={d}
            fill="none"
            stroke="#ffffff"
            strokeWidth={STROKE - 6}
            strokeDasharray="3 33"
            strokeDashoffset={i * 17 + 6}
          />
        </g>
      ))}
    </svg>
  );
}
