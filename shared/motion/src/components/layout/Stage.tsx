import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { z } from "zod";
import { ToneContext, useLayout } from "../../kit/layout";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const StageSchema = z.object({
  tone: z.enum(["dark", "light"]).default("dark"),
});
export type StageProps = z.input<typeof StageSchema> & {
  children?: ReactNode;
};

export function Stage({ children, ...props }: StageProps) {
  const { tone } = StageSchema.parse(props);
  const { safe } = useLayout();
  const ready = useFonts();
  const colors = tokens.tone[tone];
  return (
    <ToneContext.Provider value={tone}>
      <AbsoluteFill
        style={{
          background: colors.background,
          color: colors.text,
          fontFamily: tokens.font.text,
          fontSynthesis: "none",
          boxSizing: "border-box",
          padding: `${safe.y}px ${safe.x}px`,
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          isolation: "isolate",
        }}
      >
        {ready && children}
      </AbsoluteFill>
    </ToneContext.Provider>
  );
}
