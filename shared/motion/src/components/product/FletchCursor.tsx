import { Img, staticFile, useCurrentFrame } from "remotion";
import { z } from "zod";
import pointers from "../../../public/fletch/pointers.json";
import { robots } from "../../tokens/robots";
import { Cursor, CursorSchema } from "./Cursor";

const { pointer } = robots.studio;

export const FletchCursorSchema = CursorSchema.omit({
  plane: true,
  trail: true,
}).extend({
  pack: z.enum(["robot", "neon", "dot-matrix", "mercury"]).default("robot"),
  height: z.number().positive().default(pointer.height),
  handLead: z
    .number()
    .int()
    .nonnegative()
    .default(pointer.aim - pointer.settle),
  release: z.number().int().nonnegative().optional(),
});
export type FletchCursorProps = z.input<typeof FletchCursorSchema>;

export function FletchCursor(props: FletchCursorProps) {
  const { pack, height, handLead, release, ...motion } =
    FletchCursorSchema.parse(props);
  const frame = useCurrentFrame();
  const { arrow, link } = pointers[pack];
  const hovering =
    frame >= motion.at - handLead && (release === undefined || frame < release);
  const state = hovering ? link : arrow;
  const scale = height / state.size[1];

  // Each drawing has its own hotspot. Keep the fingertip on the arrow's target.
  return (
    <Cursor {...motion}>
      <Img
        src={staticFile(`fletch/${pack}/${state.image}`)}
        style={{
          position: "absolute",
          width: state.size[0] * scale,
          height,
          left: -state.hotspot[0] * scale,
          top: -state.hotspot[1] * scale,
        }}
      />
    </Cursor>
  );
}
