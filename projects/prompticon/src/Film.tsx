import { loadFont } from "@remotion/fonts";
import {
  AbsoluteFill,
  cancelRender,
  continueRender,
  delayRender,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AudioScore } from "./AudioScore";
import { ColdOpen } from "./ColdOpen";
import { Launch } from "./Launch";
import { cue, fonts, pt } from "./motion";
import { EndCardScene, PlatformsPrivacyScene } from "./Showcase";
import { WorkspaceStage } from "./WorkspaceStage";

const ready = delayRender("Load Prompticon studio fonts");
Promise.all([
  loadFont({
    family: fonts.headline,
    url: staticFile("fonts/CabinetGrotesk-Extrabold.woff2"),
  }),
  loadFont({
    family: fonts.text,
    url: staticFile("fonts/Switzer-Regular.woff2"),
  }),
  loadFont({
    family: fonts.textMedium,
    url: staticFile("fonts/Switzer-Medium.woff2"),
  }),
  loadFont({
    family: fonts.code,
    url: staticFile("fonts/CommitMono-Regular.otf"),
  }),
])
  .then(() => continueRender(ready))
  .catch(cancelRender);

/**
 * V3 Unified single-timeline 50.0s (3000 frames @ 60 fps) film.
 * Smooth cross-dissolves replace jarring flips, wipes, and PunchCard cuts.
 */
export function Film() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill
      style={{
        fontFamily: fonts.text,
        background: pt.studioLight,
        overflow: "hidden",
      }}
    >
      <AudioScore />

      {t <= cue.coldEnd + 0.25 && <ColdOpen t={t} />}
      {t >= cue.launchStart - 0.05 && t <= cue.launchEnd + 0.2 && <Launch t={t} />}
      {t >= cue.workStart - 0.05 && t <= cue.workEnd + 0.25 && (
        <WorkspaceStage t={t} />
      )}
      {t >= cue.platformsStart - 0.05 && t <= cue.platformsEnd + 0.25 && (
        <PlatformsPrivacyScene t={t} />
      )}
      {t >= cue.endStart - 0.05 && <EndCardScene t={t} />}
    </AbsoluteFill>
  );
}
