import { useId } from "react";
import { PlanePointer } from "../../../shared/motion/src/kit/PlanePointer";
import { gate, progress, track } from "./motion";

type Point = { x: number; y: number };
type FlightProps = {
  t: number;
  since: number;
  zoom?: number;
  direction?: (time: number) => number;
  opacity: number;
  position: (time: number) => Point;
};

// The SVG points left at zero degrees. Follow the screen-space tangent
// in flight, then settle in the same upper-left pose before each click.
const landing = 42;
function heading(t: number) {
  return track(t, [
    [9.98, 145],
    [10.43, 140],
    [10.59, 92],
    [10.79, 12],
    [11.23, landing],
    [12.08, landing],
    [12.28, 124],
    [12.5, 99],
    [12.7, 63],
    [13, landing],
    [14.02, landing],
    [14.32, -68],
    [14.55, -68],
    [14.88, landing],
    [15.86, landing],
    [16.16, -45],
    [16.57, -76],
    [16.91, landing],
    [17.2, landing],
    [17.55, 136],
    [17.75, 127],
    [17.91, 70],
    [18.23, 7],
    [18.97, -45],
    [19.16, -45],
    [19.43, landing],
    [19.58, landing],
    [19.9, 144],
    [20.04, 149],
    [20.24, 177],
    [20.52, 215],
    [20.55, 215],
    [20.97, landing],
    [21.17, landing],
    [21.49, 200],
    [21.95, 186],
    [22.7, 33],
    [23.23, 33],
    [23.6, landing],
    [24.16, landing],
    [24.44, 135],
    [24.71, 141],
    [25.1, 165],
    [25.75, 57],
    [26.42, 61],
    [27.16, 41],
    [27.86, 32],
    [28.11, 74],
    [28.33, 155],
    [28.48, 156],
    [28.89, landing],
    [30.12, landing],
    [30.4, -33],
    [30.77, -33],
    [31.16, landing],
    [35.46, 52],
    [36.26, 52],
    [36.49, landing],
    [37.06, landing],
    [37.24, 90],
    [37.51, 202],
    [37.67, 209],
    [37.97, 264],
    [38.53, 364],
    [39.6, 359],
    [40.1, 355],
    [40.45, landing + 360],
    [40.61, landing + 360],
    [41.04, 200],
    [41.6, 199],
    [42.84, 218],
    [43.42, 218],
    [44.18, landing],
    [45.5, landing],
    [45.75, 77],
    [45.99, 42],
    [46.33, 7],
    [46.83, landing],
    [47.98, landing],
    [48.32, 163],
    [48.94, 176],
    [49.36, landing],
    [49.75, landing],
    [50.11, -107],
    [50.24, -51],
    [50.45, -31],
    [50.87, landing],
    [52.11, landing],
    [52.53, -23],
    [52.82, -32],
    [53.23, -86],
    [53.87, landing],
    [54.12, landing],
    [54.35, 28],
    [54.94, 53],
    [55.36, -37],
    [55.83, -127],
    [56.62, -174],
    [57.24, -136],
    [57.45, -116],
    [57.84, landing],
    [58.89, landing],
  ])[0];
}

function Trail({
  t,
  position,
  angle,
  size,
}: Pick<FlightProps, "t" | "position"> & { angle: number; size: number }) {
  const id = useId();
  const nose = position(t);
  const radians = (angle * Math.PI) / 180;
  const dx = Math.cos(radians);
  const dy = Math.sin(radians);
  // The notch of the 36-unit plane is at x=26. Start just inside it,
  // skip the path hidden under the wings and stop at a reversal.
  const tip = { x: nose.x + 25 * size * dx, y: nose.y + 25 * size * dy };
  const points = [tip];
  let span = 0;
  for (let i = 1; i <= 36; i++) {
    const p = position(t - i / 200);
    const behind = (p.x - tip.x) * dx + (p.y - tip.y) * dy;
    if (behind < 0 && !span) continue;
    if (behind < span) break;
    points.push(p);
    span = behind;
    if (span >= 210) break;
  }
  if (span < 4) return null;
  points.reverse();
  const count = points.length - 1;
  const start = points[0];
  const side = (sign: number) =>
    points.map(({ x, y }, i) => {
      const a = points[Math.max(0, i - 1)];
      const b = points[Math.min(i + 1, count)];
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const radius = (sign * 2.3 * i) / count;
      return [x - radius * Math.sin(angle), y + radius * Math.cos(angle)].join(
        ",",
      );
    });
  const ribbon = side(1).concat(side(-1).reverse()).join(" ");
  return (
    <svg
      width={1920}
      height={1080}
      style={{
        position: "absolute",
        overflow: "visible",
        opacity: progress(span, 4, 70),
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
          <stop stopColor="#0ad2ee" stopOpacity=".04" />
          <stop offset=".27" stopColor="#47d4f5" stopOpacity=".76" />
          <stop offset=".52" stopColor="#659DCD" />
          <stop offset=".77" stopColor="#b38aff" />
          <stop offset="1" stopColor="#A1D2F6" />
        </linearGradient>
      </defs>
      <polygon
        points={ribbon}
        fill={"url(#" + id + ")"}
        style={{ filter: "blur(1.6px)" }}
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

export function Flight({
  position,
  t,
  since,
  opacity,
  zoom,
  direction = heading,
}: FlightProps) {
  const { x, y } = position(t);
  // Maintain a readable nose-to-tail length when the camera pulls back.
  const angle = direction(t);
  const gradientId = useId();
  const press = gate(since, -0.04, 0.19, 0.09);
  const size = (zoom ? Math.max(zoom, 1.6) : 1) * (1 - 0.12 * press);
  const ring = progress(since, 0, 0.46);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 20, opacity }}>
      <Trail t={t} position={position} angle={angle} size={size} />
      <div style={{ position: "absolute", left: x, top: y }}>
        {since < 0.46 && (
          <div
            style={{
              position: "absolute",
              left: -27,
              top: -27,
              width: 54,
              height: 54,
              borderRadius: "50%",
              border: "1.5px solid #659DCD",
              opacity: 1 - ring,
              scale: (0.12 + ring) * (zoom ?? 1),
              background: "rgba(161,210,246," + 0.18 * (1 - ring) + ")",
            }}
          />
        )}
        <div style={{ filter: "drop-shadow(0 1px 1px #061c3f30)" }}>
          <PlanePointer
            shade="cobalt"
            gradientId={gradientId}
            angle={angle}
            width={36 * size}
          />
        </div>
      </div>
    </div>
  );
}
