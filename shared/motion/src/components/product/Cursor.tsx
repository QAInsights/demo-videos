import { useId, type ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { PlanePointer, type PlaneShade } from "../../kit/PlanePointer";
import { useLayout } from "../../kit/layout";
import { progress } from "../../kit/motion";
import { center, PointSchema } from "../../kit/point";
import { Sfx } from "../../kit/Sfx";
import { tokens } from "../../tokens";

export const CursorSchema = z.object({
  plane: z.enum(Object.keys(tokens.cursor.planes) as PlaneShade[]).optional(),
  from: PointSchema.default({ x: 0.2, y: 0.8 }),
  to: PointSchema.default(center),
  at: z.number().int().default(60),
  bend: z.number().default(-0.06),
  sound: z.boolean().default(true),
  volume: z.number().min(0).max(1).default(0.35),
});
export type CursorProps = z.input<typeof CursorSchema> & {
  /** Replaces the pointer. */
  children?: ReactNode;
};

export function Cursor({ children, ...props }: CursorProps) {
  const gradientId = useId();
  const { plane, from, to, at, bend, sound, volume } =
    CursorSchema.parse(props);
  const frame = useCurrentFrame() - at;
  const { width, height } = useLayout();
  const { slow, fast } = tokens.duration;
  const { cursor } = tokens;
  const t = progress(frame + slow, slow);
  const arc = Math.sin(t * Math.PI);
  const press = Math.sin(progress(frame + fast / 3, fast) * Math.PI);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: width * (from.x + t * (to.x - from.x) + bend * arc),
          top: height * (from.y + t * (to.y - from.y)) - cursor.arc * arc,
          transformOrigin: "0 0",
          scale: 1 - cursor.squash * press,
          filter: tokens.shadow.pointer,
          zIndex: 2,
        }}
      >
        {children ??
          (plane ? (
            <PlanePointer shade={plane} gradientId={gradientId} />
          ) : (
            <svg
              width={cursor.width}
              viewBox="4 4 62 74"
              style={{ display: "block", overflow: "visible" }}
            >
              <path
                d="M4 4L63 47L38 49L28 76Z"
                fill={tokens.color.paper}
                stroke={tokens.color.night}
                strokeWidth="5"
                strokeLinejoin="round"
              />
            </svg>
          ))}
      </div>
      {sound && <Sfx id="mouse_soft_01" at={at} volume={volume} />}
    </>
  );
}
