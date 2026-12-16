import { countries } from "@/lib/content";

// Equirectangular projection of the region the group operates in.
// 10 SVG units per degree; bounds chosen to frame Scotland → Dubai.
const LON_MIN = -12;
const LON_MAX = 62;
const LAT_MIN = 18;
const LAT_MAX = 62;
const S = 10;
const W = (LON_MAX - LON_MIN) * S;
const H = (LAT_MAX - LAT_MIN) * S;
const x = (lon: number) => (lon - LON_MIN) * S;
const y = (lat: number) => (LAT_MAX - lat) * S;

const meridians = [-10, 0, 10, 20, 30, 40, 50, 60];
const parallels = [20, 30, 40, 50, 60];
const deg = (v: number, pos: string, neg: string) =>
  v === 0 ? "0°" : `${Math.abs(v)}°${v > 0 ? pos : neg}`;

/**
 * Abstract map: hairline latitude/longitude grid (echoing the hero grid) with
 * real coordinates for each location and arcs from the Dubai HQ.
 */
export function PresenceMap({ label }: { label: string }) {
  const places = countries.flatMap((c) => c.places);
  const hq = places.find((p) => p.hq)!;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
      className="h-auto w-full"
    >
      <g className="stroke-line" strokeWidth={1}>
        {meridians.map((lon) => (
          <line key={lon} x1={x(lon)} x2={x(lon)} y1={0} y2={H} />
        ))}
        {parallels.map((lat) => (
          <line key={lat} x1={0} x2={W} y1={y(lat)} y2={y(lat)} />
        ))}
      </g>
      <g
        className="fill-current font-label opacity-40"
        fontSize={15}
        letterSpacing="0.06em"
      >
        {meridians.map((lon) => (
          <text key={lon} x={x(lon) + 4} y={H - 6}>
            {deg(lon, "E", "W")}
          </text>
        ))}
        {parallels.map((lat) => (
          <text key={lat} x={4} y={y(lat) - 6}>
            {deg(lat, "N", "S")}
          </text>
        ))}
      </g>

      {/* Arcs from HQ */}
      <g
        fill="none"
        className="stroke-forest"
        strokeWidth={1}
        strokeDasharray="3 4"
      >
        {places
          .filter((p) => !p.hq)
          .map((p) => {
            const x1 = x(hq.lon);
            const y1 = y(hq.lat);
            const x2 = x(p.lon);
            const y2 = y(p.lat);
            const cx = (x1 + x2) / 2;
            const cy = Math.min(y1, y2) - Math.abs(x1 - x2) * 0.18;
            return (
              <path key={p.name} d={`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`} />
            );
          })}
      </g>

      {places.map((p) => {
        const px = x(p.lon);
        const py = y(p.lat);
        const labelLeft = p.label === "left" || px > W * 0.8;
        const above = p.label === "above";
        return (
          <g key={p.name}>
            {p.hq && (
              <circle cx={px} cy={py} r={18} className="fill-forest/15" />
            )}
            <circle
              cx={px}
              cy={py}
              r={p.hq ? 7 : 5.5}
              className="fill-forest"
            />
            <text
              x={above ? px : labelLeft ? px - 16 : px + 14}
              y={above ? py - 16 : py + 7}
              textAnchor={above ? "middle" : labelLeft ? "end" : "start"}
              className="fill-current font-label uppercase"
              fontSize={20}
              letterSpacing="0.07em"
            >
              {p.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
