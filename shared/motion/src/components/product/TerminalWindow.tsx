import type { ReactNode } from "react";
import { useCurrentFrame } from "remotion";
import { z } from "zod";
import { BoxContext, ToneContext, useLayout } from "../../kit/layout";
import { enter } from "../../kit/motion";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const TerminalWindowSchema = z.object({
  title: z.string().default("Terminal"),
  tilt: z.number().default(3),
  start: z.number().int().default(0),
});
export type TerminalWindowProps = z.input<typeof TerminalWindowSchema> & {
  children?: ReactNode;
};

export function TerminalWindow({ children, ...props }: TerminalWindowProps) {
  const { title, tilt, start } = TerminalWindowSchema.parse(props);
  const t = enter(useCurrentFrame() - start, tokens.duration.slow);
  const { shape, room } = useLayout();
  const fonts = useFonts();
  if (!fonts) return null;
  const { window: w } = tokens;
  const { text, outline, muted, accent } = tokens.tone.dark;
  const width = Math.min(room, w.maxWidth[shape]);
  const codeSize = w.codeSize[shape];
  const border = `2px solid ${outline}`;
  return (
    <ToneContext.Provider value="dark">
      <BoxContext.Provider
        value={{ width: width - 2 * w.padding[shape] - 4, codeSize }}
      >
        <div
          style={{
            width,
            boxSizing: "border-box",
            background: w.dark.background,
            color: text,
            border,
            borderRadius: w.radius,
            boxShadow: tokens.shadow.window,
            transform: `perspective(${w.perspective}px) rotateX(${tilt}deg) rotateY(${-tilt * (1 - t * 0.8)}deg)`,
            overflow: "hidden",
            textAlign: "left",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: `${w.barPadding.y}px ${w.barPadding.x}px`,
              borderBottom: border,
              fontSize: w.titleSize[shape],
              color: muted,
            }}
          >
            <span style={{ color: accent, fontFamily: fonts.code }}>&gt;_</span>
            {title}
          </div>
          <div
            style={{
              padding: w.padding[shape],
              fontFamily: fonts.code,
              fontSize: codeSize,
              lineHeight: w.codeLeading,
              overflowWrap: "anywhere",
            }}
          >
            {children}
          </div>
        </div>
      </BoxContext.Provider>
    </ToneContext.Provider>
  );
}
