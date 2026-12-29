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

// Follow the on-screen path through each camera move. Ease into a resting
// angle at each target so the plane leaves the control label visible.
function heading(t: number) {
  return track(t, [
    [0, 55],
    [0.27, 52],
    [0.63, -40],
    [0.77, -38],
    [1, 36],
    [1.58, 47],
    [2.06, -41],
    [2.29, -35],
    [2.62, 35],
    [3.26, 27],
    [9.98, 185],
    [10.57, 222],
    [10.99, 268],
    [11.27, 132],
    [12.08, 132],
    [12.32, 149],
    [12.78, 48],
    [13, 37],
    [14.25, 37],
    [14.62, 215],
    [14.84, 219],
    [15.13, 245],
    [15.62, 315],
    [16.2, 318],
    [16.65, 290],
    [16.98, 403],
    [17.28, 403],
    [17.75, 522],
    [18.31, 522],
    [18.76, 341],
    [19.08, 318],
    [19.43, 408],
    [19.62, 421],
    [20.02, 500],
    [20.66, 577],
    [20.79, 577],
    [21.21, 450],
    [21.85, 411],
    [23.77, 411],
    [24.24, 450],
    [25.45, 450],
    [25.94, 596],
    [26.13, 596],
    [26.52, 457],
    [26.97, 379],
    [27.74, 379],
    [28.21, 433],
    [28.59, 515],
    [28.92, 398],
    [30.24, 398],
    [30.53, 334],
    [31.13, 397],
    [33.6, 376],
    [35.48, 412],
    [36.19, 412],
    [36.48, 387],
    [37.31, 387],
    [37.72, 207],
    [37.99, 207],
    [38.52, 360],
    [39.79, 355],
    [40.65, 391],
    [41.13, 561],
    [43.22, 577],
    [43.58, 675],
    [45.48, 675],
    [45.78, 790],
    [46.26, 728],
    [46.54, 754],
    [48.1, 754],
    [48.52, 883],
    [48.83, 890],
    [49.04, 945],
    [49.88, 945],
    [50.21, 1012],
    [50.56, 1045],
    [52.25, 1069],
    [53.59, 1036],
    [54.08, 1036],
    [54.42, 1176],
    [54.78, 1210],
    [55.52, 1210],
    [55.97, 1323],
    [56.36, 1284],
    [57.52, 1295],
    [58.06, 1295],
    [58.39, 1125],
    [58.64, 1125],
    [59.1, 1308],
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
