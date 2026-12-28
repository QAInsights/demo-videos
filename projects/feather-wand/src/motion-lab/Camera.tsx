import { useId } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { mix, phase, Point, settle } from "./motion";

type CameraProps = {
  children: React.ReactNode;
  focus: (frame: number) => Point;
  scale: number;
  enter: [number, number];
  leave: [number, number];
  snap?: boolean;
};

export function Zoom({
  children,
  focus,
  scale,
  enter,
  leave,
  snap,
}: CameraProps) {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const p = phase(f, ...enter) * (1 - phase(f, ...leave));
  const overshoot = snap
    ? 0.09 * Math.sin(Math.PI * phase(f, enter[1] - 6, enter[1] + 15, settle))
    : 0;
  const zoom = mix(1, scale, p) + overshoot;
  const target = focus(f);
  const x = width / 2 - zoom * mix(width / 2, target.x, p);
  const y = height / 2 - zoom * mix(height / 2, target.y, p);
  return (
    <AbsoluteFill
      style={{
        transformOrigin: "0 0",
        transform: "translate(" + x + "px," + y + "px) scale(" + zoom + ")",
      }}
    >
      {children}
    </AbsoluteFill>
  );
}

export type TrailStyle = "ink" | "dots" | "light";

type TrailProps = {
  position: (frame: number) => Point;
  style: TrailStyle;
  color?: string;
  frames?: number;
};

export function PointerTrail({
  position,
  style,
  color = "#7750ff",
  frames = 20,
}: TrailProps) {
  const gradient = useId();
  const fill = "url(#" + gradient + ")";
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const count = style === "dots" ? 12 : 56;
  // Sample the curved path by frame so seeking backwards gives the same trail.
  const points = Array.from({ length: count + 1 }, (_, i) =>
    position(frame - frames * (1 - i / count)),
  );
  const tip = points[count];
  const span = Math.hypot(tip.x - points[0].x, tip.y - points[0].y);
  if (span < 1) return null;
  const glow = style === "light";
  const radius = glow ? 7 : 4;
  const side = (sign: number) =>
    points.map(({ x, y }, i) => {
      const a = points[Math.max(0, i - 1)];
      const b = points[Math.min(i + 1, count)];
      const angle = Math.atan2(b.y - a.y, b.x - a.x);
      const r = (radius * sign * i) / count;
      return [x - r * Math.sin(angle), y + r * Math.cos(angle)].join(",");
    });
  const ribbon = side(1).concat(side(-1).reverse()).join(" ");
  return (
    <svg
      width={width}
      height={height}
      style={{
        position: "absolute",
        inset: 0,
        overflow: "visible",
        opacity: Math.min(1, span / 120),
      }}
    >
      {style === "dots" ? (
        points.map(({ x, y }, i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i * 0.68}
            fill={color}
            opacity={(0.85 * i) / count}
          />
        ))
      ) : (
        <>
          <defs>
            <linearGradient
              id={gradient}
              gradientUnits="userSpaceOnUse"
              x1={points[0].x}
              y1={points[0].y}
              x2={tip.x}
              y2={tip.y}
            >
              <stop stopColor={glow ? "#09b9f9" : color} stopOpacity=".05" />
              <stop
                offset=".5"
                stopColor={glow ? "#328aff" : color}
                stopOpacity=".66"
              />
              <stop offset="1" stopColor={color} />
            </linearGradient>
          </defs>
          {glow && (
            <polygon
              points={ribbon}
              fill={fill}
              style={{ filter: "blur(10px)" }}
            />
          )}
          <polygon points={ribbon} fill={fill} />
          {glow && (
            <polyline
              points={points.map(({ x, y }) => x + "," + y).join(" ")}
              stroke="#fff"
              opacity=".9"
              strokeWidth="2.5"
              fill="none"
            />
          )}
        </>
      )}
    </svg>
  );
}
