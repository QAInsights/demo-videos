import { Img, staticFile } from "remotion";
import { cue, gate, progress } from "./motion";

// Capture positions use the extension's 1680 × 940 viewport at compact density.
// Only the changed regions need a second image while a control is active.
function capture(name: string, opacity = 1, left = 0, top = 0, width = 1680) {
  if (opacity <= 0) return null;
  return (
    <Img
      src={staticFile("workspace/" + name + ".png")}
      style={{ position: "absolute", left, top, width, opacity }}
    />
  );
}

export function Workspace({
  t,
  hovering,
  overMenu,
}: {
  t: number;
  hovering: boolean;
  overMenu: boolean;
}) {
  const menu = gate(t, cue.menu + 0.06, cue.dismissMenu, 0.15);
  const settings = gate(t, cue.settings + 0.06, cue.closeSettings + 0.25, 0.23);
  const toggle = progress(t, cue.domains + 0.06, 0.17);
  const compact = t >= cue.closeSettings;
  return (
    <>
      {capture(compact ? "compact" : "board")}
      {capture(
        overMenu || menu ? "more" : "hover",
        hovering ? 1 : menu,
        302,
        151,
        295,
      )}
      {capture("open", menu, 378, 194, 240)}
      {capture("move", gate(t, 50.47, cue.dismissMenu, 0.12), 406, 263, 168)}
      {capture("settings", settings)}
      {capture("toggled", settings * toggle, 1300, 738, 52)}
    </>
  );
}
