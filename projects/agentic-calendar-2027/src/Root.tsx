import { Composition } from "remotion";
import { MockupStills } from "./MockupStills";

export function RemotionRoot() {
  return (
    <Composition
      id="AgenticCalendarStills"
      component={MockupStills}
      durationInFrames={9}
      fps={60}
      width={1920}
      height={1080}
    />
  );
}
