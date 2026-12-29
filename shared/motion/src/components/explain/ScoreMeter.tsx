import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { parade as c } from "../../tokens/parade";
import { smoothProgress as ramp } from "../../kit/smooth";
export const ScoreMeterSchema = z.object({
  value: z.number().min(0).max(100).default(100),
  color: z.string().min(1).default(c.blue),
});
export function ScoreMeterLayer({
  frame,
  value,
  color,
}: z.output<typeof ScoreMeterSchema> & { frame: number }) {
  const fill = ramp(frame, c.meter.delay, c.meter.duration) * value;
  return (
    <div style={{ display: "flex", gap: c.meter.gap, alignItems: "center" }}>
      {Array.from({ length: 24 }, (_, i) => (
        <div
          key={i}
          style={{
            borderRadius: c.meter.radius,
            background: i < Math.round(fill * 0.24) ? color : c.ink,
            opacity: i < Math.round(fill * 0.24) ? 1 : 0.13,
            width: c.meter.width,
            height: 50 + 20 * Math.exp(-(((i - fill * 0.24) / 1.6) ** 2)),
          }}
        />
      ))}
    </div>
  );
}
export function ScoreMeter(props: z.input<typeof ScoreMeterSchema>) {
  const frame = useCurrentFrame();
  return <ScoreMeterLayer {...ScoreMeterSchema.parse(props)} frame={frame} />;
}
