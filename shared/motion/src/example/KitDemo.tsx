import { Sequence } from "remotion";
import { LightWave } from "../components/effects/LightWave";
import { Stage } from "../components/layout/Stage";
import {
  TypedCommand,
  typedCommandTimeline,
} from "../components/product/TypedCommand";
import { EndCard } from "../components/text/EndCard";
import { HeroTitle } from "../components/text/HeroTitle";
import { LiftOut } from "../components/transitions/LiftOut";
import { ScaleBlurIn } from "../components/transitions/ScaleBlurIn";
import { Sfx } from "../kit/Sfx";

const typeAt = 110;
const waveAt = typedCommandTimeline({ start: 20 }).enterAt;
export const kitDemoFrames = typeAt + waveAt + 210;

/** Shows how catalog assets fit together: title, command, wave, end card. */
export function KitDemo() {
  return (
    <>
      <Sequence durationInFrames={typeAt}>
        <Stage>
          <LiftOut start={90}>
            <HeroTitle />
          </LiftOut>
        </Stage>
        <Sfx id="whoosh_soft_01" />
      </Sequence>
      <Sequence from={typeAt}>
        <LightWave
          start={waveAt}
          before={
            <Stage>
              <ScaleBlurIn>
                <TypedCommand start={20} volume={0.16} />
              </ScaleBlurIn>
            </Stage>
          }
          after={
            <Stage tone="light">
              <EndCard start={waveAt + 14} />
            </Stage>
          }
        />
        <Sfx id="magic_shimmer_01" at={waveAt} />
        <Sfx id="brand_signature_01" at={waveAt + 34} />
      </Sequence>
    </>
  );
}
