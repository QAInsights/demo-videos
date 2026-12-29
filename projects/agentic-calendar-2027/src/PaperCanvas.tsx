import type { ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { BODY_FONT, tc } from "./tokens";

interface PaperCanvasProps {
  dark?: boolean;
  wash?: string;
  children: ReactNode;
}

/**
 * Tactile warm-cream or midnight-ink editorial paper canvas with deterministic grain
 * and soft radial ambient glow. No randomness, no CSS animations.
 */
export function PaperCanvas({ dark = false, wash, children }: PaperCanvasProps) {
  const baseBg = dark ? tc.darkPaper : tc.paper;
  const glowA = dark
    ? "radial-gradient(ellipse 60% 48% at 50% 0%, rgba(203, 172, 243, 0.14), transparent 70%)"
    : `radial-gradient(ellipse 66% 52% at 50% 8%, ${wash ?? "rgba(255, 233, 143, 0.42)"}, transparent 72%)`;
  const glowB = dark
    ? "radial-gradient(ellipse 50% 45% at 88% 92%, rgba(245, 200, 66, 0.10), transparent 68%)"
    : "radial-gradient(ellipse 52% 44% at 10% 94%, rgba(151, 184, 234, 0.18), transparent 68%)";
  const dotColor = dark ? "rgba(244, 238, 221, 0.055)" : "rgba(27, 26, 46, 0.055)";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: baseBg,
        backgroundImage: `${glowA}, ${glowB}`,
        fontFamily: BODY_FONT,
        color: dark ? tc.darkInk : tc.ink,
        overflow: "hidden",
      }}
    >
      {/* Subtle deterministic dot-grid paper texture */}
      <svg
        width="1920"
        height="1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern
            id={dark ? "cal-dots-dark" : "cal-dots-light"}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.15" fill={dotColor} />
          </pattern>
        </defs>
        <rect
          width="1920"
          height="1080"
          fill={`url(#${dark ? "cal-dots-dark" : "cal-dots-light"})`}
        />
      </svg>

      {/* Safe-area content layer */}
      <AbsoluteFill
        style={{
          padding: "56px 96px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
