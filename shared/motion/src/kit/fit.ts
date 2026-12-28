import { tokens } from "../tokens";
import type { Shape } from "./layout";

/** Largest code size that keeps the longest word and the line count in width. */
export function fitCode(text: string, shape: Shape, width: number) {
  const { type } = tokens;
  const longest = Math.max(...text.split(" ").map((word) => word.length)) + 2;
  const columns = Math.max(longest, text.length / type.codeLines[shape]);
  const fitted = Math.floor(width / (columns * type.codeAdvance));
  return Math.max(type.codeSizeMin, Math.min(type.codeSize[shape], fitted));
}
