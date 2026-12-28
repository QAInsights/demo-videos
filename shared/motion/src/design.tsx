import { createContext, useContext, type ReactNode } from "react";
import {
  AbsoluteFill,
  Easing,
  getStaticFiles,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { tokens as kit } from "./tokens";
import { FontContext, kitFonts, type FontSet } from "./tokens/fonts";

const tokens = {
  ...kit.color,
  ...kit.duration,
  headline: 156,
  code: 42,
  fps: kit.fps,
  smooth: kit.spring.smooth,
  playful: kit.spring.playful,
  stagger: kit.stagger,
  safe: kit.safeArea,
  exitRatio: kit.exitRatio,
};

const bundled = {
  funnel: ["funnel-display", "martian-mono"],
  expanded: ["zalando-sans-expanded", "fragment-mono"],
  schibsted: ["schibsted-grotesk", "azeret-mono"],
} as const;
const bundledFonts = Promise.all(
  Object.values(bundled)
    .flat()
    .map((family) =>
      loadFont({
        family,
        url: staticFile("legacy-fonts/" + family + ".woff2"),
      }),
    ),
);
const bundledSet = ([headline, code]: readonly [string, string]): FontSet => ({
  headline,
  text: headline,
  code,
  load: () => bundledFonts,
});
const localFonts = [
  "CabinetGrotesk-Extrabold",
  "Switzer-Regular",
  "Switzer-Medium",
];
const available = new Set(getStaticFiles().map((file) => file.name));
for (const family of localFonts) {
  const path = "fonts/" + family + ".woff2";
  if (available.has(path)) void loadFont({ family, url: staticFile(path) });
}
if (available.has("fonts/CommitMono-Regular.otf"))
  void loadFont({
    family: "Commit Mono",
    url: staticFile("fonts/CommitMono-Regular.otf"),
  });
export const hasCabinet = available.has("fonts/CabinetGrotesk-Extrabold.woff2");
export const pairs = {
  ...bundled,
  cabinet: ["CabinetGrotesk-Extrabold", "Commit Mono"],
} as const;
export type Pair = keyof typeof pairs;
const fontSets: Record<Pair, FontSet> = {
  funnel: bundledSet(bundled.funnel),
  expanded: bundledSet(bundled.expanded),
  schibsted: bundledSet(bundled.schibsted),
  cabinet: kitFonts,
};
const ready = localFonts.every((name) =>
  available.has("fonts/" + name + ".woff2"),
);
export const defaultPair: Pair = ready ? "cabinet" : "funnel";
const Typography = createContext<Pair>(defaultPair);
function bodyFont(pair: Pair) {
  return pair === "cabinet" ? "Switzer-Regular" : pairs[pair][0];
}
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
  const pair = useContext(Typography);
  const [display, mono] = pairs[pair];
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
    body: bodyFont(pair),
    medium: pair === "cabinet" ? "Switzer-Medium" : display,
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
  pair = defaultPair,
  children,
}: {
  pair?: Pair;
  children: ReactNode;
}) {
  if (pair === "cabinet" && !ready) {
    throw new Error(
      "Run python3 scripts/fonts.py in shared/motion and restart Studio.",
    );
  }
  return (
    <Typography.Provider value={pair}>
      <FontContext.Provider key={pair} value={fontSets[pair]}>
        <AbsoluteFill
          style={{
            background: tokens.night,
            color: tokens.paper,
            fontFamily: bodyFont(pair),
            fontSize: 48,
            lineHeight: 1.12,
            fontWeight: 400,
            overflow: "hidden",
            isolation: "isolate",
            fontSynthesis: "none",
          }}
        >
          {children}
        </AbsoluteFill>
      </FontContext.Provider>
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
