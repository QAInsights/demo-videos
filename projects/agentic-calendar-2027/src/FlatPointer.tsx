import { tc } from "./tokens";

interface FlatPointerProps {
  x: number;
  y: number;
  pressed?: number; // 0..1 gentle press squash ONLY — NO expanding click rings
  opacity?: number;
}

export function FlatPointer({ x, y, pressed = 0, opacity = 1 }: FlatPointerProps) {
  if (opacity <= 0.01) return null;
  const scale = 1 - 0.13 * pressed;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        pointerEvents: "none",
        opacity,
        transform: `translate(-4px, -3px) scale(${scale})`,
        transformOrigin: "4px 3px",
        filter: "drop-shadow(0 8px 14px rgba(27, 26, 46, 0.34))",
        zIndex: 80,
      }}
    >
      <svg width="42" height="46" viewBox="0 0 28 32" fill="none">
        <path
          d="M3 2L24 17.5L13.5 18.8L18.5 28L14.5 30L9.6 20.6L3 26.5V2Z"
          fill={tc.ink}
          stroke={tc.surface}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
