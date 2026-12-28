import { fitText } from "@remotion/layout-utils";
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

/** Largest single-line headline size, up to max, that keeps text in width. */
export function fitHeadline(
  text: string,
  fontFamily: string,
  width: number,
  max: number,
) {
  const { fontSize } = fitText({
    text,
    withinWidth: width,
    fontFamily,
    letterSpacing: tokens.type.headlineTracking,
  });
  return Math.min(max, fontSize);
}

/** Code size that keeps every line on one row. */
export function fitRows(lines: string[], width: number, max: number) {
  const columns = Math.max(1, ...lines.map((line) => line.length));
  return Math.min(max, Math.floor(width / (columns * tokens.type.codeAdvance)));
}
