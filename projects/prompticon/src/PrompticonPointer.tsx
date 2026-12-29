import { gate, progress } from "./motion";

type Point = { x: number; y: number };

/**
 * Crisp Apple-style studio arrow pointer rendered in screen space.
 * No radial circle ring — during long-press, the target chip itself inflates
 * smoothly like a frosted glass bubble.
 */
export function PrompticonPointer({
  t,
  position,
  clickAt,
  holding = false,
  opacity = 1,
  scale = 1,
}: {
  t: number;
  position: Point;
  clickAt: number | null;
  holding?: boolean;
  opacity?: number;
  scale?: number;
}) {
  if (opacity <= 0.01) return null;

  const since = clickAt !== null ? t - clickAt : -1;
  const press =
    clickAt !== null ? gate(since, -0.04, 0.2, 0.06) : holding ? 0.55 : 0;
  const ring =
    clickAt !== null && since >= 0 && since < 0.54
      ? progress(since, 0, 0.54)
      : -1;
  const arrowScale = scale * (1 - 0.14 * press);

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
        {/* Subtle click ripple only on tap clicks (never on long-press hold!) */}
        {ring >= 0 && !holding && (
          <div
            style={{
              position: "absolute",
              left: -30,
              top: -30,
              width: 60,
              height: 60,
              borderRadius: "50%",
              border: "2px solid #10b981",
              background: "rgba(16, 185, 129, 0.10)",
              opacity: 1 - ring,
              transform: `scale(${0.28 + ring * 0.92})`,
            }}
          />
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
            filter: "drop-shadow(0 6px 14px rgba(15, 23, 42, 0.28))",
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
