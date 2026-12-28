import type { ReactNode } from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { Canvas, Safe, useDesign, useLocal } from "../design";
import {
  BigNumber,
  ChapterCard,
  GradientSweep,
  KineticSwap,
  LogoReveal,
} from "../brand";
import {
  ClickRipple,
  Cue,
  Cursor,
  Keycap,
  OutputStream,
  TerminalWindow,
} from "../terminal";
import { LightWave } from "../components/effects/LightWave";
import { EndCard } from "../components/text/EndCard";
import { LiftOut } from "../components/transitions/LiftOut";
import { RiseIn } from "../components/transitions/RiseIn";
import { ScaleBlurIn } from "../components/transitions/ScaleBlurIn";
import { HeroTitle } from "../components/text/HeroTitle";
import { TypedCommand } from "../components/product/TypedCommand";
import { BeforeAfter, Callout, FeatureGrid, FlowDiagram } from "../explain";
import {
  CircleWipe,
  FadeThroughBlack,
  Morph,
  WhipPan,
  ZoomThrough,
} from "../moves";
import { Aurora, DepthPop, ParticleAssemble, Shimmer } from "../magic";
import { Music } from "../Music";
import { feather, LandingSound } from "./Teaser";
import points from "./feather.json";
import timings from "../../../../projects/feather-wand/src/motion-studies/timings.json";

const peak = Math.max(...timings);
const count = timings.filter((ms) => ms > 200).length;
const command = "node report.mjs";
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
    <AbsoluteFill
      style={{
        background: light ? d.paper : d.night,
        color: light ? d.night : d.paper,
      }}
    >
      <Safe>{children}</Safe>
    </AbsoluteFill>
  );
}

function Swap() {
  return (
    <>
      <Aurora />
      <Safe>
        <KineticSwap
          prefix="Testing is"
          words={["slow.", "manual.", "done."]}
          hold={52}
        />
      </Safe>
    </>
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
  const d = useDesign();
  return (
    <Frame light>
      <ScaleBlurIn>
        <TerminalWindow title="Illustrative replay">
          <TypedCommand
            command={command}
            seed="gallery"
            size={d.codeSize}
            enter={false}
            volume={0.16}
          />
          <OutputStream start={85} resolveAt={114} lines={lines} focus={2} />
        </TerminalWindow>
      </ScaleBlurIn>
    </Frame>
  );
}
function Press() {
  const d = useDesign();
  const point = {
    x: d.width * 0.5 + 60,
    y: d.height * 0.5 - (d.portrait ? 90 : 57),
  };
  return (
    <>
      <LightWave
        start={82}
        before={
          <Frame>
            <Keycap at={82} />
            <Cursor
              from={{ x: d.width * 0.21, y: d.height * 0.68 }}
              to={point}
              at={82}
            />
            <ClickRipple at={82} point={point} />
          </Frame>
        }
        after={
          <Frame>
            <Shimmer start={94}>
              <div
                style={{
                  padding: "42px 76px",
                  background: "#1e1c2b",
                  textAlign: "center",
                }}
              >
                Peak time
                <BigNumber value={peak} unit=" ms" start={90} />
              </div>
            </Shimmer>
          </Frame>
        }
      />
      <Cue file={"mouse_soft_01"} at={82} />
    </>
  );
}
function Explain() {
  const d = useDesign();
  const point = { x: d.width / 2, y: d.height / 2 - (d.portrait ? 90 : 57) };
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
              point={{ x: point.x + 62, y: point.y - 48 }}
            />
            <Cursor
              from={{ x: d.width * 0.23, y: d.height * 0.68 }}
              to={point}
              at={76}
            />
          </Frame>
        }
        after={
          <Frame>
            <Sequence layout="none" from={76}>
              <FlowDiagram nodes={["Plan", "Test", "Report"]} />
            </Sequence>
          </Frame>
        }
      />
      <Cue file="ui_pop_01" at={76} />
      <Cue file="whoosh_short_01" at={76} />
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
            <FeatureGrid
              cards={["Build", "Debug", "Fix"]}
              selected={1}
              liftAt={36}
            />
          </Frame>
        }
        after={
          <Frame>
            <Sequence from={88} layout="none">
              <ChapterCard label="Debug" title="Find the delay." />
            </Sequence>
          </Frame>
        }
      />
      <Cue file="whoosh_hard_01" at={85} />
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
            <BigNumber value={count} unit=" slow" start={68} />
          </GradientSweep>
        }
      />
      <Cue file="magic_shimmer_01" at={64} />
    </Frame>
  );
}
function Push() {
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
              <div
                style={{
                  background: "#242132",
                  border: "2px solid #ffffff39",
                  padding: "32px 60px",
                  textAlign: "center",
                  borderRadius: 48,
                }}
              >
                Add to cart
                <BigNumber value={peak} unit=" ms" start={96} />
              </div>
            </DepthPop>
          </Frame>
        }
      />
      <Cue file="build_short_01" at={30} />
      <Cue file="impact_thud_01" at={66} />
    </>
  );
}
function Assemble() {
  return (
    <Frame>
      <LiftOut start={157}>
        <ParticleAssemble
          src={feather}
          points={points}
          text={command}
          start={26}
        />
      </LiftOut>
    </Frame>
  );
}
function SignOff() {
  const d = useDesign();
  const impactFrame = 79; // First chime in the feather landing recording.
  return (
    <Frame>
      <EndCard
        name="Feather Wand"
        command="curl -fsSL https://jmeter.ai/install.sh | sh"
        url="JMeter.AI"
        copyAt={88}
        sound={false}
      >
        <LogoReveal
          src={feather}
          size={d.compact ? 130 : 168}
          start={impactFrame - d.slow}
        />
      </EndCard>
      <LandingSound />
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
  const overlap = d.exit + d.normal;
  const cut = 9 * clip;
  return (
    <Canvas>
      <Sequence durationInFrames={cut - d.exit} layout="none">
        <Music />
      </Sequence>
      <Cue file="whoosh_soft_01" at={2 * clip} volume={0.24} />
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
        <TransitionSeries>
          <TransitionSeries.Sequence durationInFrames={clip + d.normal}>
            <Assemble />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            timing={linearTiming({ durationInFrames: overlap })}
            presentation={{ component: FadeThroughBlack, props: {} }}
          />
          <TransitionSeries.Sequence durationInFrames={clip + d.exit}>
            <SignOff />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </Sequence>
      <Label />
    </Canvas>
  );
}
