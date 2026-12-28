import { createContext, useContext, type ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import tokens from "./tokens.json";

export const pairs = {
  funnel: ["funnel-display", "martian-mono"],
  expanded: ["zalando-sans-expanded", "fragment-mono"],
  schibsted: ["schibsted-grotesk", "azeret-mono"],
} as const;
export type Pair = keyof typeof pairs;
for (const family of Object.values(pairs).flat()) {
  void loadFont({ family, url: staticFile("fonts/" + family + ".woff2") });
}
const Typography = createContext<Pair>("funnel");
export const ease = Easing.bezier(0.65, 0, 0.24, 1);
export function phase(
  frame: number,
  start: number,
  duration: number = tokens.normal,
) {
  return interpolate(frame, [start, start + duration], [0, 1], {
    easing: ease,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}
export function pop(
  frame: number,
  duration: number = tokens.slow,
  playful = false,
) {
  return spring({
    frame,
    fps: tokens.fps,
    config: playful ? tokens.playful : tokens.smooth,
    durationInFrames: duration,
  });
}
export function useDesign() {
  const { width, height } = useVideoConfig();
  const [display, mono] = pairs[useContext(Typography)];
  const compact = width <= height;
  const portrait = width < height;
  const usable = 1 - 2 * tokens.safe;
  return {
    ...tokens,
    width,
    height,
    compact,
    portrait,
    display,
    mono,
    accent: "linear-gradient(105deg," + tokens.violet + "," + tokens.cyan + ")",
    safeWidth: width * usable,
    safeHeight: height * usable,
    titleSize: compact
      ? display === "zalando-sans-expanded"
        ? 120
        : 132
      : tokens.headline,
    codeSize: compact ? 36 : tokens.code,
    exit: Math.round(tokens.normal * tokens.exitRatio),
  };
}
export function Canvas({
  pair = "funnel",
  children,
}: {
  pair?: Pair;
  children: ReactNode;
}) {
  return (
    <Typography.Provider value={pair}>
      <AbsoluteFill
        style={{
          background: tokens.night,
          color: tokens.paper,
          fontFamily: pairs[pair][0],
          fontSize: 48,
          lineHeight: 1.12,
          fontWeight: 400,
          overflow: "hidden",
          fontSynthesis: "none",
        }}
      >
        {children}
      </AbsoluteFill>
    </Typography.Provider>
  );
}
export function Safe({ children }: { children: ReactNode }) {
  const d = useDesign();
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        paddingInline: d.width * d.safe,
        paddingTop: d.height * d.safe,
        paddingBottom: d.height * d.safe + (d.portrait ? 180 : 114),
        boxSizing: "border-box",
      }}
    >
      {children}
    </AbsoluteFill>
  );
}
export function useLocal(start = 0) {
  return { f: useCurrentFrame() - start, d: useDesign() };
}
