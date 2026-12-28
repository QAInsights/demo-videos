import { Composition } from "remotion";
import { EnhancedUI, StageScene } from "./Composition";
import { DemoInstall } from "./Milestone";
import { FeatherOutro } from "./Feather";
import { FullDemo } from "./FullDemo";
import { ChatLaunch } from "./ChatLaunch";

export const RemotionRoot = () => (
  <>
    <Composition
      id="ChatLaunch"
      component={ChatLaunch}
      width={1920}
      height={1080}
      fps={60}
      durationInFrames={2115}
    />
    <Composition
      id="EnhancedUI"
      component={EnhancedUI}
      width={1920}
      height={1080}
      fps={60}
      durationInFrames={1905}
    />
    <Composition
      id="FullDemo"
      component={FullDemo}
      width={1920}
      height={1080}
      fps={60}
      durationInFrames={6165}
    />
    <Composition
      id="JMeterWorkspace"
      component={StageScene}
      width={1920}
      height={1080}
      fps={60}
      durationInFrames={1350}
    />
    <Composition
      id="FeatherOutro"
      component={FeatherOutro}
      width={1920}
      height={1080}
      fps={60}
      durationInFrames={315}
      defaultProps={{ brand: "Feather Wand", website: "JMeter.AI" }}
    />
    <Composition
      id="DemoInstall"
      component={DemoInstall}
      width={1920}
      height={1080}
      fps={60}
      durationInFrames={210}
      defaultProps={{ downloads: "23,000" }}
    />
  </>
);
