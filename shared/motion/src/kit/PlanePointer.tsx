import { tokens } from "../tokens";

export type PlaneShade = keyof typeof tokens.cursor.planes;

// Both the shared Cursor and custom flight paths anchor the nose at (0, 0).
export function PlanePointer({
  shade,
  gradientId,
  angle = 45,
  width = tokens.cursor.width,
}: {
  shade: PlaneShade;
  gradientId: string;
  angle?: number;
  width?: number;
}) {
  const [top, deep] = tokens.cursor.planes[shade];
  return (
    <svg
      width={width}
      height={(width * 32) / 36}
      viewBox="0 -16 36 32"
      style={{
        position: "absolute",
        top: (-width * 16) / 36,
        left: 0,
        overflow: "visible",
        transformOrigin: "0 50%",
        rotate: angle + "deg",
      }}
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={top} />
          <stop offset="1" stopColor={deep} />
        </linearGradient>
      </defs>
      <path d="M0 0L34 -14L26 0L34 14Z" fill={"url(#" + gradientId + ")"} />
    </svg>
  );
}
