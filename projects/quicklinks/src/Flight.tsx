import { useId } from "react";
import { gate, progress, track } from "./motion";

type Point = { x: number; y: number };
type FlightProps = {
  t: number;
  since: number;
  opacity: number;
  position: (time: number) => Point;
};

// Adapted from Feather Wand's motion-lab/Camera PointerTrail. Trace the tail of
// the folded plane so the ribbon banks with the wings and the nose stays on target.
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
    [16.87, -12],
    [17.22, -10],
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
    [28.34, 5],
    [30.24, 25],
    [31.13, 37],
    [33.6, 16],
    [35.7, 79],
    [36.48, 27],
    [37.37, 25],
    [38.82, 1],
    [39.79, -5],
    [40.65, 31],
    [41.5, 105],
    [43.2, 185],
    [45.61, 5],
    [46.54, 34],
    [48.6, 32],
    [49.39, 158],
    [50.2, 139],
  ])[0];
}
function Trail({ t, position }: Pick<FlightProps, "t" | "position">) {
  const id = useId();
  const count = 40;
  const points = Array.from({ length: count + 1 }, (_, i) => {
    const stamp = t - 0.34 * (1 - i / count);
    const p = position(stamp);
    const angle = (heading(stamp) * Math.PI) / 180;
    return { x: p.x + 38 * Math.cos(angle), y: p.y + 38 * Math.sin(angle) };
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
      const radius = (sign * 7 * i) / count;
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
        opacity: Math.min(1, span / 70),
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
          <stop offset=".27" stopColor="#26c9fa" stopOpacity=".76" />
          <stop offset=".52" stopColor="#5533ff" />
          <stop offset=".77" stopColor="#ff28b2" />
          <stop offset="1" stopColor="#ff8934" />
        </linearGradient>
      </defs>
      <polygon
        points={ribbon}
        fill={"url(#" + id + ")"}
        style={{ filter: "blur(6px)" }}
      />
      <polygon points={ribbon} fill={"url(#" + id + ")"} />
      <polyline
        points={points.map((p) => p.x + "," + p.y).join(" ")}
        stroke="white"
        opacity=".82"
        strokeWidth="1.8"
        fill="none"
      />
    </svg>
  );
}

export function Flight({ position, t, since, opacity }: FlightProps) {
  const { x, y } = position(t);
  const press = gate(since, -0.04, 0.19, 0.09);
  const ring = progress(since, 0, 0.46);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 20, opacity }}>
      <Trail t={t} position={position} />
      <div style={{ position: "absolute", left: x, top: y }}>
        {since < 0.46 &&
          [0, 1].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: -39,
                left: -39,
                width: 78,
                height: 78,
                borderRadius: "50%",
                border: "solid 2px " + (i ? "#00aeee" : "#6237fa"),
                opacity: 1 - ring,
                scale: 0.12 + ring * (1 + i * 0.31),
              }}
            />
          ))}
        <svg
          width={55}
          height={50}
          viewBox="0 -25 55 50"
          style={{
            position: "absolute",
            top: -25,
            left: 0,
            overflow: "visible",
            transformOrigin: "0 50%",
            rotate: heading(t) + "deg",
            scale: 1 - 0.24 * press,
            filter: "drop-shadow(0 3px 3px #17155550)",
          }}
        >
          <path
            d="M0 0L50 -22L39 -3L48 21L28 10L25 17L21 7Z"
            fill="#3030b5"
            stroke="white"
            strokeLinejoin="round"
            strokeWidth="4"
          />
          <path d="M0 0L50 -22L33 -1Z" fill="#16c4fb" />
          <path d="M0 0L39 -3L25 17L21 7Z" fill="#24218e" />
          <path d="M0 0L39 -3L48 21Z" fill="#6443fc" />
          <path d="M0 0L50 -22L39 -3Z" fill="#2692ff" />
          <path d="M0 0L41 -4L38 -1Z" fill="white" />
          <path d="M0 0L48 21L38 -1Z" fill="#5537ed" />
          <path d="M25 17L21 7L31 13Z" fill="#ff58ac" />
        </svg>
      </div>
    </div>
  );
}
