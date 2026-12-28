import { z } from "zod";

/** A place in the frame: 0 is left or top, 1 is right or bottom. */
export const PointSchema = z.object({ x: z.number(), y: z.number() });
export type Point = z.infer<typeof PointSchema>;
export const center: Point = { x: 0.5, y: 0.5 };
