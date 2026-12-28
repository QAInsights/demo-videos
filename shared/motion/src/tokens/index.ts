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
      surface: "#ffffff0f",
      outline: "#ffffff33",
      wave: { halo: violet, beam: cyan, core: "#ffffff" },
    },
    light: {
      background: "#F5F5F7",
      text: "#07070A",
      accent: deepViolet,
      gradient: gradient(deepViolet, deepCyan),
      surface: "#ffffff",
      outline: "#07070a1f",
      wave: { halo: violet, beam: cyan, core: "#ffffff" },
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
  endCard: {
    logoSize: { wide: 200, square: 170, tall: 240 },
    nameSize: { wide: 168, square: 132, tall: 156 },
    taglineSize: { wide: 48, square: 42, tall: 48 },
    urlSize: { wide: 76, square: 64, tall: 80 },
    gap: { wide: 30, square: 28, tall: 44 },
    pill: {
      codeSize: { wide: 44, square: 40, tall: 40 },
      paddingX: { wide: 44, square: 36, tall: 36 },
      paddingY: 26,
      icon: { wide: 52, square: 48, tall: 48 },
      gap: 28,
      radius: 32,
    },
  },
  wave: {
    halo: { width: 0.24, blur: 0.08, opacity: 0.4 },
    beam: { width: 0.09, blur: 0.03 },
    core: { width: 0.014, blur: 0.006 },
  },
  travel: 64,
  blur: 15,
  ease: [0.65, 0, 0.24, 1],
  spring: { smooth: { damping: 200 }, playful: { damping: 12 } },
  duration: { fast: 12, normal: 24, slow: 45 },
  stagger: 4,
  exitRatio: 0.7,
  safeArea: 0.08,
} as const;

export type Tone = keyof typeof tokens.tone;
