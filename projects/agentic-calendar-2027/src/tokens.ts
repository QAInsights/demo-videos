import content from "../../../shared/motion/content/product.json";
import { tokens } from "../../../shared/motion/src/tokens";

export const cal = content.agenticCalendar;
export const tc = tokens.agenticCalendar;

export const HEADING_FONT = "Bricolage";
export const BODY_FONT = "Inter";
export const MONO_FONT = "IBMPlexMono";

export const monthColorByShort: Record<string, string> = Object.fromEntries(
  cal.months.map((m) => [m.short.toUpperCase(), m.color]),
);
