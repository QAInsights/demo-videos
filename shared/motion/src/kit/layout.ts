import {
  createContext,
  createElement,
  useContext,
  type ReactNode,
} from "react";
import { useVideoConfig } from "remotion";
import { tokens, type Tone } from "../tokens";

export const ToneContext = createContext<Tone>("dark");
export const useTone = () => tokens.tone[useContext(ToneContext)];

/** Set by windows, so content inside fits the window and not the frame. */
export const BoxContext = createContext<{
  width: number;
  codeSize: number;
} | null>(null);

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
  const box = useContext(BoxContext);
  const room = box?.width ?? safe.width;
  return { width, height, shape, safe, room, boxCodeSize: box?.codeSize };
}

/** Tells content inside a padded card how wide it may be. */
export function CardRoom({ children }: { children: ReactNode }) {
  const { shape, room, boxCodeSize } = useLayout();
  const value = {
    width: room - 2 * tokens.cardPad.x,
    codeSize: boxCodeSize ?? tokens.window.codeSize[shape],
  };
  return createElement(BoxContext.Provider, { value }, children);
}
