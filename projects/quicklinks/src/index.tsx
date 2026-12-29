import { Composition, registerRoot } from "remotion";
import { Film } from "./Film";
import clock from "./timeline.json";
import { tokens } from "../../../shared/motion/src/tokens";

const Root = () => (
  <Composition
    id="QuickLinks"
    component={Film}
    width={1920}
    height={1080}
    fps={tokens.fps}
    durationInFrames={tokens.fps * clock.duration}
  />
);
registerRoot(Root);
