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
import { cue } from "./motion";
import { ColdOpenScene } from "./scenes/ColdOpenScene";
import { DarkExportScene } from "./scenes/DarkExportScene";
import { EndCardScene } from "./scenes/EndCardScene";
import { ExploreScene } from "./scenes/ExploreScene";
import { MarchScene } from "./scenes/MarchScene";
import { PredictionsScene } from "./scenes/PredictionsScene";
import { SearchScene } from "./scenes/SearchScene";
import { TabletopScene } from "./scenes/TabletopScene";
import { TitleDropScene } from "./scenes/TitleDropScene";
import { BODY_FONT, HEADING_FONT, MONO_FONT, tc } from "./tokens";

const ready = delayRender("Load Agentic Calendar 2027 film fonts");
Promise.all([
  loadFont({ family: HEADING_FONT, url: staticFile("fonts/Bricolage500.ttf"), weight: "500" }),
  loadFont({ family: HEADING_FONT, url: staticFile("fonts/Bricolage600.ttf"), weight: "600" }),
  loadFont({ family: HEADING_FONT, url: staticFile("fonts/Bricolage700.ttf"), weight: "700" }),
  loadFont({ family: HEADING_FONT, url: staticFile("fonts/Bricolage800.ttf"), weight: "800" }),
  loadFont({ family: BODY_FONT, url: staticFile("fonts/Inter.ttf"), weight: "400 800" }),
  loadFont({ family: MONO_FONT, url: staticFile("fonts/IBMPlexMono.ttf"), weight: "400 700" }),
])
  .then(() => continueRender(ready))
  .catch(cancelRender);

export function Film() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill
      style={{
        fontFamily: BODY_FONT,
        backgroundColor: tc.paper,
        overflow: "hidden",
      }}
    >
      <AudioScore />

      {t <= cue.coldEnd + 0.15 && <ColdOpenScene t={t} />}
      {t >= cue.titleStart - 0.1 && t <= cue.titleEnd + 0.15 && <TitleDropScene t={t} />}
      {t >= cue.searchStart - 0.1 && t <= cue.searchEnd + 0.15 && <SearchScene t={t} />}
      {t >= cue.marchStart - 0.1 && t <= cue.marchEnd + 0.15 && <MarchScene t={t} />}
      {t >= cue.exploreStart - 0.1 && t <= cue.exploreEnd + 0.15 && <ExploreScene t={t} />}
      {t >= cue.predStart - 0.1 && t <= cue.predEnd + 0.15 && <PredictionsScene t={t} />}
      {t >= cue.tableStart - 0.1 && t <= cue.tableEnd + 0.15 && <TabletopScene t={t} />}
      {t >= cue.darkStart - 0.1 && t <= cue.darkEnd + 0.15 && <DarkExportScene t={t} />}
      {t >= cue.endStart - 0.1 && <EndCardScene t={t} />}
    </AbsoluteFill>
  );
}
