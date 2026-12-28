const violet = "#a484ff";
const cyan = "#67e7fa";
const deepViolet = "#6b3df5";
const deepCyan = "#007f99";

const gradient = (from: string, to: string) =>
  `linear-gradient(105deg, ${from}, ${to})`;

export const tokens = {
  fps: 60,
  color: { night: "#07070A", paper: "#F5F5F7", violet, cyan },
  tone: {
    dark: {
      background: "#07070A",
      text: "#F5F5F7",
      accent: cyan,
      gradient: gradient(violet, cyan),
    },
    light: {
      background: "#F5F5F7",
      text: "#07070A",
      accent: deepViolet,
      gradient: gradient(deepViolet, deepCyan),
    },
  },
  font: {
    headline: "CabinetGrotesk-Extrabold",
    text: "Switzer-Regular",
    textMedium: "Switzer-Medium",
    code: "Commit Mono",
  },
  type: {
    headlineSize: { wide: 240, square: 180, tall: 200 },
    headlineLines: { wide: 2, square: 3, tall: 4 },
    headlineTracking: "-0.035em",
    headlineLeading: 1.04,
    codeSize: { wide: 84, square: 64, tall: 64 },
    codeSizeMin: 36,
    codeLines: { wide: 1, square: 2, tall: 2 },
    codeAdvance: 0.6,
    codeLeading: 1.5,
  },
  spring: { smooth: { damping: 200 }, playful: { damping: 12 } },
  duration: { fast: 12, normal: 24, slow: 45 },
  stagger: 4,
  exitRatio: 0.7,
  safeArea: 0.08,
} as const;

export type Tone = keyof typeof tokens.tone;
