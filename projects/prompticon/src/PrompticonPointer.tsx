import { gate, progress } from "./motion";

type Point = { x: number; y: number };

/**
 * Crisp Apple-style studio arrow pointer rendered in screen space.
 * The tip sits exactly at (pos.x, pos.y), with subtle press squash,
 * delicate emerald click ring, and optional 450 ms radial hold ring.
 */
export function PrompticonPointer({
  t,
  position,
  clickAt,
  holdProgress = 0,
  opacity = 1,
  scale = 1,
}: {
  t: number;
  position: Point;
  clickAt: number | null;
  holdProgress?: number;
  opacity?: number;
  scale?: number;
}) {
  if (opacity <= 0.01) return null;

  const since = clickAt !== null ? t - clickAt : -1;
  const press =
    clickAt !== null ? gate(since, -0.04, 0.2, 0.06) : holdProgress > 0 ? 0.65 : 0;
  const ring =
    clickAt !== null && since >= 0 && since < 0.58
      ? progress(since, 0, 0.58)
      : -1;
  const arrowScale = scale * (1 - 0.14 * press);
  const ringR = 26;
  const circ = 2 * Math.PI * ringR;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 80,
        opacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: position.x,
          top: position.y,
        }}
      >
        {/* Crisp single emerald click ripple */}
        {ring >= 0 && (
          <div
            style={{
              position: "absolute",
              left: -34,
              top: -34,
              width: 68,
              height: 68,
              borderRadius: "50%",
              border: "2.5px solid #10b981",
              background: "rgba(16, 185, 129, 0.14)",
              opacity: 1 - ring,
              transform: `scale(${0.28 + ring * 0.96})`,
            }}
          />
        )}

        {/* Delicate 450 ms radial long-press progress ring */}
        {holdProgress > 0.005 && (
          <svg
            width={72}
            height={72}
            viewBox="0 0 72 72"
            style={{
              position: "absolute",
              left: -36,
              top: -36,
              overflow: "visible",
              filter: "drop-shadow(0 2px 10px rgba(16, 185, 129, 0.45))",
            }}
          >
            <circle
              cx={36}
              cy={36}
              r={ringR}
              fill="rgba(16, 185, 129, 0.08)"
              stroke="rgba(255, 255, 255, 0.28)"
              strokeWidth={3}
            />
            <circle
              cx={36}
              cy={36}
              r={ringR}
              fill="none"
              stroke="#34d399"
              strokeWidth={3.5}
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={circ * (1 - Math.min(1, holdProgress))}
              transform="rotate(-90 36 36)"
            />
          </svg>
        )}

        {/* Studio arrow pointer anchored at exact tip (0, 0) */}
        <svg
          width={30 * arrowScale}
          height={36 * arrowScale}
          viewBox="0 0 30 36"
          style={{
            position: "absolute",
            left: -2 * arrowScale,
            top: -2 * arrowScale,
            overflow: "visible",
            filter: "drop-shadow(0 6px 14px rgba(0, 0, 0, 0.34))",
          }}
        >
          <path
            d="M3 2 L3 29 L9.8 22.8 L14.4 33 L18.6 31.1 L14.1 21.1 L23.5 21.1 Z"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
