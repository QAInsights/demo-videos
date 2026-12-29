import { Composition, registerRoot } from "remotion";
import { SceneOneClick, SceneProfiles } from "./ChatShowcase";
import { Film } from "./Film";
import { cue, fps } from "./motion";
import { EndCardScene, PlatformsPrivacyScene } from "./Showcase";

const Root = () => (
  <>
    <Composition
      id="Prompticon"
      component={Film}
      width={1920}
      height={1080}
      fps={fps}
      durationInFrames={cue.durationFrames}
    />
    <Composition
      id="SceneOneClick"
      component={SceneOneClick}
      width={1920}
      height={1080}
      fps={fps}
      durationInFrames={cue.scenes.oneClick}
    />
    <Composition
      id="SceneProfiles"
      component={SceneProfiles}
      width={1920}
      height={1080}
      fps={fps}
      durationInFrames={cue.scenes.profiles}
    />
    <Composition
      id="Platforms"
      component={PlatformsPrivacyScene}
      width={1920}
      height={1080}
      fps={fps}
      durationInFrames={cue.scenes.platforms}
    />
    <Composition
      id="EndCard"
      component={EndCardScene}
      width={1920}
      height={1080}
      fps={fps}
      durationInFrames={cue.scenes.endCard}
    />
  </>
);

registerRoot(Root);
