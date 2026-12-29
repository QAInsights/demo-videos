import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { parade as c } from "../../tokens/parade";
import product from "../../../content/product.json";
import { colors, pop } from "../../kit/parade";
import { useFonts } from "../../tokens/fonts";
const chart = c.traffic;
export const MetricBarsSchema = z.object({
  data: z
    .record(z.string().min(1).max(4), z.number().nonnegative())
    .refine((data) => Object.keys(data).length > 0, "Provide at least one bar")
    .default(product.pluginParade.traffic.monthlyVisits),
  stagger: z.number().int().min(0).max(12).default(chart.stagger),
});
type LayerProps = z.output<typeof MetricBarsSchema> & {
  frame: number;
  x: number;
  y: number;
};
export function MetricBarsLayer({ data, frame, stagger, x, y }: LayerProps) {
  const maximum = Math.max(0, ...Object.values(data)) || 1;
  return (
    <>
      {Object.entries(data).map(([label, value], i) => {
        const entrance = pop(frame - stagger * i, chart.barEnter);
        const height = (value / maximum) * chart.maxHeight * entrance;
        return (
          <g key={label} transform={`translate(${x + i * chart.step} ${y})`}>
            <rect
              y={-height}
              x={-chart.radius}
              width={chart.radius * 2}
              height={height}
              rx={chart.radius}
              fill={colors[i % colors.length]}
            />
            <text
              y={chart.monthOffset}
              fill={c.soft}
              fontSize={Math.min(chart.detail, chart.step / label.length)}
              fontWeight={620}
              textAnchor="middle"
            >
              {label}
            </text>
          </g>
        );
      })}
    </>
  );
}
export function MetricBars(props: z.input<typeof MetricBarsSchema>) {
  const { data, stagger } = MetricBarsSchema.parse(props);
  const frame = useCurrentFrame();
  const fonts = useFonts();
  const span = Math.max(0, Object.keys(data).length - 1) * chart.step;
  const width = Math.max(650, (span + chart.step) * 1.25);
  if (!fonts) return null;
  return (
    <svg
      width="100%"
      height="100%"
      viewBox={`${-width / 2} -605 ${width} 810`}
      style={{ fontFamily: fonts.text }}
    >
      <MetricBarsLayer
        frame={frame}
        data={data}
        stagger={stagger}
        x={-span / 2}
        y={0}
      />
    </svg>
  );
}
