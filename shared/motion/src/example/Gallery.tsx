import type { ReactNode } from "react";
import { AbsoluteFill, Sequence } from "remotion";
import product from "../../content/product.json";
import { Canvas, Safe, useDesign, useLocal } from "../design";
import { BigNumber } from "../components/text/BigNumber";
import { GradientSweep } from "../components/text/GradientSweep";
import { KineticSwap } from "../components/text/KineticSwap";
import { LogoReveal } from "../components/text/LogoReveal";
import { ClickRipple } from "../components/product/ClickRipple";
import { Cursor } from "../components/product/Cursor";
import { Keycap } from "../components/product/Keycap";
import { OutputStream } from "../components/product/OutputStream";
import { TerminalWindow } from "../components/product/TerminalWindow";
import { BeforeAfter } from "../components/explain/BeforeAfter";
import { Callout } from "../components/explain/Callout";
import { ChapterCard } from "../components/explain/ChapterCard";
import { FeatureGrid } from "../components/explain/FeatureGrid";
import { FlowDiagram } from "../components/explain/FlowDiagram";
import { CircleWipe } from "../components/transitions/CircleWipe";
import { FadeThroughBlack } from "../components/transitions/FadeThroughBlack";
import { Morph } from "../components/transitions/Morph";
import { WhipPan } from "../components/transitions/WhipPan";
import { ZoomThrough } from "../components/transitions/ZoomThrough";
import { AuroraBackdrop } from "../components/effects/AuroraBackdrop";
import { DepthPop } from "../components/effects/DepthPop";
import { ParticleAssemble } from "../components/effects/ParticleAssemble";
import { ShimmerReveal } from "../components/effects/ShimmerReveal";
import { LightWave } from "../components/effects/LightWave";
import { EndCard } from "../components/text/EndCard";
import { LiftOut } from "../components/transitions/LiftOut";
import { RiseIn } from "../components/transitions/RiseIn";
import { ScaleBlurIn } from "../components/transitions/ScaleBlurIn";
import { HeroTitle } from "../components/text/HeroTitle";
import { TypedCommand } from "../components/product/TypedCommand";
import { Music } from "../kit/Music";
import { ToneContext } from "../kit/layout";
import { Sfx } from "../kit/Sfx";
import { LandingSound } from "./Teaser";
import timings from "../../../../projects/feather-wand/src/motion-studies/timings.json";

const peak = Math.max(...timings);
const count = timings.filter((ms) => ms > 200).length;
const command = product.commands.report;
const lines = [
  timings.length + " requests",
  "Max " + peak + " ms",
  count + " over 200 ms",
];
const clip = 180;

function Frame({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  const d = useDesign();
  return (
    <ToneContext.Provider value={light ? "light" : "dark"}>
      <AbsoluteFill
        style={{
          background: light ? d.paper : d.night,
          color: light ? d.night : d.paper,
        }}
      >
        <Safe>{children}</Safe>
      </AbsoluteFill>
    </ToneContext.Provider>
  );
}

function Swap() {
  return (
    <AbsoluteFill style={{ isolation: "isolate" }}>
      <AuroraBackdrop />
      <Safe>
        <KineticSwap
          prefix={product.swap.prefix}
          words={product.swap.words}
          hold={52}
        />
      </Safe>
    </AbsoluteFill>
  );
}
function Change() {
  const d = useDesign();
  return (
    <BeforeAfter
      start={92}
      before={
        <Frame light>
          <FlowDiagram nodes={["Export", "Filter", "Count"]} />
        </Frame>
      }
      after={
        <Frame>
          <RiseIn>
            <div style={{ fontSize: d.codeSize, fontFamily: d.mono }}>
              $ {command}
            </div>
          </RiseIn>
        </Frame>
      }
    />
  );
}
function Terminal() {
  return (
    <Frame light>
      <ScaleBlurIn>
        <TerminalWindow title="Illustrative replay">
          <TypedCommand
            command={command}
            seed="gallery"
            enter={false}
            volume={0.16}
          />
          <OutputStream start={85} resolveAt={29} lines={lines} focus={2} />
        </TerminalWindow>
      </ScaleBlurIn>
    </Frame>
  );
}
function Press() {
  const d = useDesign();
  const point = {
    x: 0.5 + 60 / d.width,
    y: 0.5 - (d.portrait ? 90 : 57) / d.height,
  };
  return (
    <>
      <LightWave
        start={82}
        before={
          <Frame>
            <Keycap at={82} sound={false} />
            <Cursor
              from={{ x: 0.21, y: 0.68 }}
              to={point}
              at={82}
              sound={false}
            />
            <ClickRipple at={82} point={point} />
          </Frame>
        }
        after={
          <Frame>
            <ShimmerReveal start={94}>
              <BigNumber
                value={peak}
                unit="ms"
                label="Peak time"
                start={90}
                size={d.titleSize * 1.65}
              />
            </ShimmerReveal>
          </Frame>
        }
      />
      <Sfx id="mouse_soft_01" at={82} />
    </>
  );
}
function Explain() {
  const d = useDesign();
  const point = { x: 0.5, y: 0.5 - (d.portrait ? 90 : 57) / d.height };
  return (
    <>
      <CircleWipe
        start={76}
        origin={point}
        before={
          <Frame>
            <div
              style={{
                fontFamily: d.mono,
                fontSize: d.codeSize,
                background: "#201e31",
                padding: 54,
                borderRadius: 42,
              }}
            >
              Run test
            </div>
            <Callout
              offset={{ x: d.compact ? 58 : 100, y: -125 }}
              label="Start"
              point={{
                x: point.x + 62 / d.width,
                y: point.y - 48 / d.height,
              }}
            />
            <Cursor
              from={{ x: 0.23, y: 0.68 }}
              to={point}
              at={76}
              sound={false}
            />
          </Frame>
        }
        after={
          <Frame>
            <Sequence layout="none" from={76}>
              <FlowDiagram nodes={product.steps} />
            </Sequence>
          </Frame>
        }
      />
      <Sfx id="ui_pop_01" at={76} />
      <Sfx id="whoosh_short_01" at={76} />
    </>
  );
}
function Montage() {
  return (
    <>
      <WhipPan
        start={90}
        before={
          <Frame>
            <FeatureGrid items={product.features} selected={1} liftAt={36} />
          </Frame>
        }
        after={
          <Frame>
            <Sequence from={88} layout="none">
              <ChapterCard {...product.chapter} />
            </Sequence>
          </Frame>
        }
      />
      <Sfx id="whoosh_hard_01" at={85} />
    </>
  );
}
function Transform() {
  const d = useDesign();
  return (
    <Frame>
      <Morph
        start={64}
        before={
          <div style={{ fontFamily: d.mono, fontSize: d.codeSize }}>
            $ {command}
          </div>
        }
        after={
          <GradientSweep start={82}>
            <BigNumber
              value={count}
              unit="slow"
              label=""
              start={68}
              size={d.titleSize * 1.65}
            />
          </GradientSweep>
        }
      />
      <Sfx id="magic_shimmer_01" at={64} />
    </Frame>
  );
}
function Push() {
  const d = useDesign();
  return (
    <>
      <ZoomThrough
        start={51}
        before={
          <Frame>
            <HeroTitle text="Which step?" />
          </Frame>
        }
        after={
          <Frame>
            <DepthPop
              start={100}
              background={
                <TerminalWindow title="Checkout report">
                  <div>$ {command}</div>
                  {lines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </TerminalWindow>
              }
            >
              <BigNumber
                value={peak}
                unit="ms"
                label="Add to cart"
                start={96}
                size={d.titleSize * 1.65}
              />
            </DepthPop>
          </Frame>
        }
      />
      <Sfx id="build_short_01" at={30} />
      <Sfx id="impact_thud_01" at={66} />
    </>
  );
}
function Assemble() {
  return (
    <Frame>
      <LiftOut start={157}>
        <ParticleAssemble text={command} start={26} size={430} />
      </LiftOut>
    </Frame>
  );
}
function SignOff() {
  const d = useDesign();
  const impactFrame = 79; // First chime in the feather landing recording.
  return (
    <Frame>
      <EndCard copyAt={88} sound={false}>
        <LogoReveal size={d.compact ? 130 : 168} start={impactFrame - d.slow} />
      </EndCard>
    </Frame>
  );
}
const shots = [
  ["Kinetic swap · Aurora", Swap],
  ["Before / after", Change],
  ["Typing · Focus line", Terminal],
  ["Click · Wave · Shimmer", Press],
  ["Circle wipe · Flow", Explain],
  ["Feature grid · Whip pan", Montage],
  ["Morph · Light sweep", Transform],
  ["Zoom through · Depth pop", Push],
  ["Particle assembly", Assemble],
  ["Logo · Copy", SignOff],
] as const;
export const galleryFrames = shots.length * clip;

function Label() {
  const { d, f } = useLocal();
  const [label] = shots[Math.floor(f / clip)];
  return (
    <div
      style={{
        position: "absolute",
        bottom: d.height * d.safe,
        left: d.width * d.safe,
        fontSize: 38,
        padding: "10px 24px",
        borderRadius: 20,
        background: "#13131e",
        color: d.paper,
      }}
    >
      {label}
    </div>
  );
}
export function Gallery() {
  const d = useDesign();
  const cut = 9 * clip;
  return (
    <Canvas>
      <Sequence durationInFrames={cut - d.exit} layout="none">
        <Music />
      </Sequence>
      <Sfx id="whoosh_soft_01" at={2 * clip} volume={0.24} />
      {shots.slice(0, -2).map(([name, Shot], i) => (
        <Sequence
          key={name}
          name={name}
          from={i * clip}
          durationInFrames={clip}
        >
          <Shot />
        </Sequence>
      ))}
      <Sequence from={8 * clip} name="Brand">
        <FadeThroughBlack
          start={clip - d.exit}
          before={<Assemble />}
          after={
            <Sequence from={clip - d.exit} layout="none">
              <SignOff />
            </Sequence>
          }
        />
      </Sequence>
      {/* Outside the fade, which mounts SignOff too late for the opening swish. */}
      <Sequence from={cut - d.exit} layout="none">
        <LandingSound />
      </Sequence>
      <Label />
    </Canvas>
  );
}
