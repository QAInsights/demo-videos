import type { ReactNode } from "react";
import { Img, staticFile, useCurrentFrame } from "remotion";
import { z } from "zod";
import { BoxContext, ToneContext, useLayout } from "../../kit/layout";
import { enter } from "../../kit/motion";
import { product } from "../../kit/product";
import { tokens } from "../../tokens";
import { useFonts } from "../../tokens/fonts";

export const BrowserWindowSchema = z.object({
  url: z.string().default(product.url),
  image: z.string().default(""),
  tilt: z.number().default(3),
  start: z.number().int().default(0),
});
export type BrowserWindowProps = z.input<typeof BrowserWindowSchema> & {
  /** Page content. Shown over the image if both are set. */
  children?: ReactNode;
};

export function BrowserWindow({ children, ...props }: BrowserWindowProps) {
  const { url, image, tilt, start } = BrowserWindowSchema.parse(props);
  const t = enter(useCurrentFrame() - start, tokens.duration.slow);
  const { shape, room } = useLayout();
  const fonts = useFonts();
  if (!fonts) return null;
  const { window: w } = tokens;
  const { text, outline, muted } = tokens.tone.light;
  const width = Math.min(room, w.maxWidth[shape]);
  const size = w.titleSize[shape];
  return (
    <ToneContext.Provider value="light">
      <BoxContext.Provider
        value={{
          width: width - 2 * w.padding[shape] - 4,
          codeSize: w.codeSize[shape],
        }}
      >
        <div
          style={{
            width,
            boxSizing: "border-box",
            background: w.light.background,
            color: text,
            border: `2px solid ${outline}`,
            borderRadius: w.radius,
            boxShadow: tokens.shadow.window,
            transform: `perspective(${w.perspective}px) rotateX(${tilt}deg) rotateY(${tilt * (1 - t * 0.8)}deg)`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: size,
              padding: `${w.barPadding.y}px ${w.barPadding.x}px`,
              background: w.light.bar,
              color: muted,
              fontSize: size,
            }}
          >
            <svg
              width={size * 2.4}
              height={size}
              viewBox="0 0 72 30"
              fill="none"
              stroke="currentColor"
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ flexShrink: 0 }}
            >
              <path d="M15 4 L4 15 L15 26" />
              <path d="M57 4 L68 15 L57 26" opacity={0.4} />
            </svg>
            <div
              style={{
                flex: 1,
                minWidth: 0,
                padding: "0.35em 1em",
                borderRadius: "1em",
                background: w.light.field,
                color: text,
                textAlign: "center",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {url}
            </div>
          </div>
          <div
            style={{
              position: "relative",
              height: w.pageHeight[shape],
              overflow: "hidden",
            }}
          >
            {image && (
              <Img
                src={staticFile(image)}
                style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "top",
                }}
              />
            )}
            <div
              style={{
                position: "absolute",
                inset: 0,
                boxSizing: "border-box",
                padding: w.padding[shape],
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {children}
            </div>
          </div>
        </div>
      </BoxContext.Provider>
    </ToneContext.Provider>
  );
}
