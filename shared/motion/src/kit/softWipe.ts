import { tokens } from "../tokens";

/** The feather sits fully outside the frame at each endpoint. */
export function softWipeMask(mix: number) {
  const { angle, feather } = tokens.wipe;
  const edge = (100 + feather) * mix - feather;
  return `linear-gradient(${angle}deg,black ${edge}%,transparent ${edge + feather}%)`;
}
