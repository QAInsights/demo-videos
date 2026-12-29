export function ease(value: number) {
  const p = Math.max(0, Math.min(1, value));
  return p * p * p * (10 + p * (6 * p - 15));
}
export const smoothProgress = (time: number, start: number, length: number) =>
  ease((time - start) / length);
