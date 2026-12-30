import { Composition } from "remotion";
import { Film } from "./Film";
import { MockupStills } from "./MockupStills";
import { cue } from "./motion";

export function RemotionRoot() {
  return (
    <>
      <Composition
        id="AgenticCalendarFilm"
        component={Film}
        durationInFrames={cue.durationFrames}
        fps={cue.fps}
        width={1920}
        height={1080}
      />
      <Composition
        id="AgenticCalendarStills"
        component={MockupStills}
        durationInFrames={9}
        fps={60}
        width={1920}
        height={1080}
      />
    </>
  );
}
