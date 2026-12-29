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

// Adapted from Feather Wand's motion-lab/Camera PointerTrail. Trace the tail of
// the paper plane so the ribbon banks with the wings and the nose stays on target.
function heading(t: number) {
  return track(t, [
    [0, 18],
    [0.5, -18],
    [0.91, 36],
    [1.76, 35],
    [2.39, -7],
    [3.26, 39],
    [9.98, 218],
    [10.51, 230],
    [10.79, 184],
    [11.25, 132],
    [12.16, 94],
    [12.81, 43],
    [14.3, 29],
    [14.77, 25],
    [15.48, -20],
    [16.2, -47],
    [16.87, 43],
    [17.22, 43],
    [17.66, 166],
    [18.36, 143],
    [19.27, 47],
    [19.57, 59],
    [19.97, 155],
    [20.56, 198],
    [21.08, 129],
    [23.6, 130],
    [24.36, 100],
    [25.32, 54],
    [26.24, 8],
    [27.77, 16],
    [28.66, 38],
    [30.24, 38],
    [30.53, -26],
    [31.13, 37],
    [33.6, 16],
    [35.7, 79],
    [36.48, 27],
    [37.37, 25],
    [38.82, 1],
    [39.79, -5],
    [40.65, 31],
    [41.5, 105],
    [43.22, 213],
    [43.58, 315],
    [45.48, 315],
    [45.95, 409],
    [46.54, 394],
    [48.1, 394],
    [48.62, 531],
    [49.04, 585],
    [49.88, 585],
    [50.21, 652],
    [50.56, 685],
    [52.25, 685],
    [53.59, 676],
    [54.08, 676],
    [54.63, 825],
    [55.16, 862],
    [56.03, 862],
    [56.85, 940],
    [57.52, 935],
    [58.23, 935],
    [58.56, 1020],
    [59.38, 962],
  ])[0];
}
function Trail({
  t,
  position,
  direction = heading,
}: Pick<FlightProps, "t" | "position" | "direction">) {
  const id = useId();
  const count = 40;
  const points = Array.from({ length: count + 1 }, (_, i) => {
    const stamp = t - 0.29 * (1 - i / count);
    const p = position(stamp);
    const angle = (direction(stamp) * Math.PI) / 180;
    return { x: p.x + 24 * Math.cos(angle), y: p.y + 24 * Math.sin(angle) };
  });
  const start = points[0];
  const tip = points[count];
  const span = Math.hypot(tip.x - start.x, tip.y - start.y);
  if (span < 3) return null;
  const side = (sign: number) =>
    points.map(({ x, y }, i) => {
      const a = points[Math.max(0, i - 1)];
      const b = points[Math.min(i + 1, count)];
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const radius = (sign * 2.1 * i) / count;
      return [x - radius * Math.sin(angle), y + radius * Math.cos(angle)].join(
        ",",
      );
    });
  const ribbon = side(1).concat(side(-1).reverse()).join(" ");
  return (
    <svg
      width={1680}
      height={800}
      style={{
        position: "absolute",
        overflow: "visible",
        opacity: Math.min(1, span / 88),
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
  const size = zoom ? Math.max(1, 1.6 / zoom) : 1;
  const gradientId = useId();
  const press = gate(since, -0.04, 0.19, 0.09);
  const ring = progress(since, 0, 0.46);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 20, opacity }}>
      <Trail t={t} position={position} direction={direction} />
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
              scale: 0.12 + ring,
              background: "rgba(161,210,246," + 0.18 * (1 - ring) + ")",
            }}
          />
        )}
        <div style={{ filter: "drop-shadow(0 1px 1px #061c3f30)" }}>
          <PlanePointer
            shade="cobalt"
            gradientId={gradientId}
            angle={direction(t)}
            width={36 * size * (1 - 0.12 * press)}
          />
        </div>
      </div>
    </div>
  );
}
