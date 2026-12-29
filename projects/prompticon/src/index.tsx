import { Composition, registerRoot } from "remotion";
import { Film } from "./Film";
import { cue, fps } from "./motion";

const Root = () => (
  <Composition
    id="Prompticon"
    component={Film}
    width={1920}
    height={1080}
    fps={fps}
    durationInFrames={cue.durationFrames}
  />
);

registerRoot(Root);
