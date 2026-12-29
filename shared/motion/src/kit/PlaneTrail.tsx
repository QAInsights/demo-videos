import { tokens } from "../tokens";
import { smoothProgress } from "./smooth";

type Point = { x: number; y: number };

/** Sample the nose in screen pixels at a time in seconds, including camera moves. */
export function PlaneTrail({
  id,
  t,
  position,
  angle,
  width,
}: {
  id: string;
  t: number;
  position: (seconds: number) => Point;
  angle: number;
  width: number;
}) {
  const { trail } = tokens.cursor;
  const nose = position(t);
  const radians = (angle * Math.PI) / 180;
  const dx = Math.cos(radians);
  const dy = Math.sin(radians);
  // The notch of the 36-unit plane is at x=26. Start just inside it,
  // skip the path hidden under the wings and stop at a reversal.
  const tip = {
    x: nose.x + (25 / 36) * width * dx,
    y: nose.y + (25 / 36) * width * dy,
  };
  const points = [tip];
  let span = 0;
  for (let i = 1; i <= trail.samples; i++) {
    const p = position(t - i * trail.interval);
    const behind = (p.x - tip.x) * dx + (p.y - tip.y) * dy;
    if (behind < 0 && !span) continue;
    if (behind < span) break;
    points.push(p);
    span = behind;
    if (span >= trail.length) break;
  }
  if (span < trail.minimum) return null;
  points.reverse();
  const count = points.length - 1;
  const start = points[0];
  const side = (sign: number) =>
    points.map(({ x, y }, i) => {
      const a = points[Math.max(0, i - 1)];
      const b = points[Math.min(i + 1, count)];
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const radius = (sign * trail.radius * i) / count;
      return [x - radius * Math.sin(angle), y + radius * Math.cos(angle)].join(
        ",",
      );
    });
  const ribbon = side(1).concat(side(-1).reverse()).join(" ");
  return (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "visible",
        opacity: smoothProgress(span, trail.minimum, trail.fade),
      }}
    >
      <defs>
        <linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          x1={start.x}
          y1={start.y}
          x2={tip.x}
          y2={tip.y}
        >
          <stop stopColor={trail.colors[0]} stopOpacity=".04" />
          <stop offset=".27" stopColor={trail.colors[1]} stopOpacity=".76" />
          <stop offset=".52" stopColor={trail.colors[2]} />
          <stop offset=".77" stopColor={trail.colors[3]} />
          <stop offset="1" stopColor={trail.colors[4]} />
        </linearGradient>
      </defs>
      <polygon
        points={ribbon}
        fill={"url(#" + id + ")"}
        style={{ filter: `blur(${trail.blur}px)` }}
      />
      <polygon points={ribbon} fill={"url(#" + id + ")"} />
      <polyline
        points={points.map((p) => p.x + "," + p.y).join(" ")}
        stroke="white"
        opacity=".5"
        strokeWidth=".6"
        fill="none"
      />
    </svg>
  );
}
