import { useId } from "react";
import { tokens } from "../../../shared/motion/src/tokens";
import { gate, progress, pt } from "./motion";

type Point = { x: number; y: number };

/**
 * Lime-to-emerald curved pointer modeled after PlanePointer with an anchored
 * nose at (0,0), a subtle light tail in screen space, and a crisp click ripple.
 */
export function PrompticonPointer({
  t,
  position,
  angle,
  clickAt,
  holdProgress = 0,
  opacity = 1,
  scale = 1,
  trail = true,
}: {
  t: number;
  position: (time: number) => Point;
  angle: number;
  clickAt: number;
  holdProgress?: number;
  opacity?: number;
  scale?: number;
  trail?: boolean;
}) {
  const id = useId();
  const pos = position(t);
  const since = t - clickAt;
  const press = gate(since, -0.05, 0.22, 0.08);
  const ring = since >= 0 && since < 0.65 ? progress(since, 0, 0.65) : -1;
  const size = 48 * scale * (1 - tokens.cursor.squash * press);

  // Sample recent pointer positions for a sleek lime-emerald flight trail
  const samples = trail ? 24 : 0;
  const step = 0.012;
  const points: Point[] = [];
  for (let i = samples; i >= 0; i--) {
    points.push(position(t - i * step));
  }
  const pathD =
    points.length > 1
      ? points
          .map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
          .join(" ")
      : "";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 50,
        opacity,
      }}
    >
      {trail && points.length > 1 && (
        <svg
          width={1920}
          height={1080}
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <defs>
            <linearGradient
              id={`${id}-trail`}
              gradientUnits="userSpaceOnUse"
              x1={points[0].x}
              y1={points[0].y}
              x2={pos.x}
              y2={pos.y}
            >
              <stop offset="0%" stopColor={pt.emerald} stopOpacity={0} />
              <stop offset="65%" stopColor={pt.limeDeep} stopOpacity={0.35} />
              <stop offset="100%" stopColor={pt.lime} stopOpacity={0.85} />
            </linearGradient>
          </defs>
          <path
            d={pathD}
            fill="none"
            stroke={`url(#${id}-trail)`}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      <div
        style={{
          position: "absolute",
          left: pos.x,
          top: pos.y,
        }}
      >
        {ring >= 0 && (
          <>
            <div
              style={{
                position: "absolute",
                left: -58,
                top: -58,
                width: 116,
                height: 116,
                borderRadius: "50%",
                border: `4px solid ${pt.limeDeep}`,
                opacity: 1 - ring,
                transform: `scale(${0.22 + ring * 1.15})`,
                boxShadow: `0 0 24px ${pt.lime}`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: -34,
                top: -34,
                width: 68,
                height: 68,
                borderRadius: "50%",
                background: pt.lime,
                opacity: (1 - ring) * 0.28,
                transform: `scale(${0.35 + ring * 1.1})`,
              }}
            />
          </>
        )}

        {holdProgress > 0 && (
          <svg
            width={92}
            height={92}
            viewBox="0 0 92 92"
            style={{
              position: "absolute",
              left: -46,
              top: -46,
              overflow: "visible",
              filter: `drop-shadow(0 0 12px ${pt.emerald})`,
            }}
          >
            <circle
              cx={46}
              cy={46}
              r={36}
              fill="none"
              stroke={pt.ink}
              strokeOpacity={0.14}
              strokeWidth={6}
            />
            <circle
              cx={46}
              cy={46}
              r={36}
              fill="none"
              stroke={pt.green}
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 36}
              strokeDashoffset={2 * Math.PI * 36 * (1 - holdProgress)}
              transform="rotate(-90 46 46)"
            />
          </svg>
        )}

        <div
          style={{
            filter: "drop-shadow(0 10px 18px rgba(13, 19, 16, 0.34))",
          }}
        >
          <svg
            width={size}
            height={(size * 32) / 36}
            viewBox="0 -16 36 32"
            style={{
              position: "absolute",
              left: 0,
              top: (-size * 16) / 36,
              overflow: "visible",
              transformOrigin: "0 50%",
              transform: `rotate(${angle}deg)`,
            }}
          >
            <defs>
              <linearGradient id={`${id}-plane`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={pt.lime} />
                <stop offset="100%" stopColor={pt.green} />
              </linearGradient>
            </defs>
            <path
              d="M0 0L34 -14L26 0L34 14Z"
              fill={`url(#${id}-plane)`}
              stroke={pt.ink}
              strokeWidth={1.6}
              strokeLinejoin="round"
            />
            <path
              d="M0 0L26 0L34 14Z"
              fill={pt.greenDark}
              fillOpacity={0.28}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
