import { tokens } from "../tokens";
import { smoothProgress } from "./smooth";

export function Swatches({
  text,
  colors,
  frame,
  fontSize,
}: {
  text: string;
  colors: readonly string[];
  frame: number;
  fontSize: number;
}) {
  const { swatches } = tokens;
  const [lead, ...emphasis] = text.split("|");
  return (
    <>
      <div
        style={{
          fontSize,
          letterSpacing: tokens.type.headlineTracking,
          whiteSpace: "nowrap",
        }}
      >
        {lead}
        <span
          style={{
            backgroundImage: `linear-gradient(105deg,${colors.join(",")})`,
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {emphasis.join("")}
        </span>
      </div>
      <div
        style={{ display: "flex", gap: swatches.gap, marginTop: swatches.gap }}
      >
        {colors.map((color, i) => (
          <div
            key={i}
            style={{
              background: color,
              width: swatches.size,
              height: swatches.size,
              borderRadius: "50%",
              scale: smoothProgress(
                frame,
                swatches.delay + i * swatches.step,
                swatches.duration,
              ),
            }}
          />
        ))}
      </div>
    </>
  );
}
