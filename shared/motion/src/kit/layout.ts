import { createContext, useContext } from "react";
import { useVideoConfig } from "remotion";
import { tokens, type Tone } from "../tokens";

export const ToneContext = createContext<Tone>("dark");
export const useTone = () => tokens.tone[useContext(ToneContext)];

export type Shape = "wide" | "square" | "tall";

export function useLayout() {
  const { width, height } = useVideoConfig();
  const shape: Shape =
    width > height ? "wide" : width === height ? "square" : "tall";
  const safe = {
    x: width * tokens.safeArea,
    y: height * tokens.safeArea,
    width: width * (1 - 2 * tokens.safeArea),
    height: height * (1 - 2 * tokens.safeArea),
  };
  return { width, height, shape, safe };
}
