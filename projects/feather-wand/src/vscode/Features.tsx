import { useCurrentFrame } from "remotion";
import { vscode } from "../../../../shared/motion/content/product.json";
import { tokens } from "../../../../shared/motion/src/tokens";
import { Storyboard } from "../FullDemo";

const step = tokens.duration.normal;
const features = vscode.features;
export const featureFrames = features.length * step;

export function Features() {
  const frame = useCurrentFrame();
  const feature = features[Math.floor(frame / step)];
  return (
    <Storyboard
      page="checkout"
      sourceFrame={0}
      feature={{ ...feature, progress: (frame % step) / step }}
    />
  );
}
