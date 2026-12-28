import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  staticFile,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import product from "../../content/product.json";
import { drift } from "./drift";
import { Music } from "../kit/Music";
import {
  Canvas,
  defaultPair,
  hasCabinet,
  phase,
  Safe,
  useLocal,
  type Pair,
} from "../design";
import { tokens } from "../tokens";
import { BigNumber } from "../components/text/BigNumber";
import { HeroTitle } from "../components/text/HeroTitle";
import { TypedCommand } from "../components/product/TypedCommand";
import { Sfx } from "../kit/Sfx";
import { AuroraBackdrop } from "../components/effects/AuroraBackdrop";
import { ShimmerReveal } from "../components/effects/ShimmerReveal";
import { Caption } from "../components/explain/Caption";
import { FocusLine } from "../components/product/FocusLine";
import { TerminalWindow } from "../components/product/TerminalWindow";
import { LiftOut } from "../components/transitions/LiftOut";
import { RiseIn } from "../components/transitions/RiseIn";
import { ScaleBlurIn } from "../components/transitions/ScaleBlurIn";
import events from "./session.json";
import samples from "../../../../projects/feather-wand/src/motion-studies/timings.json";
import script from "./captions.json";

const peak = Math.max(...samples);
if (
  events[0].line !== samples.length + " requests" ||
  events[1].line !== "Max " + peak + " ms" ||
  events[2].line !== samples.filter((ms) => ms > 200).length + " over 200 ms"
)
  throw Error("Refresh the report capture");
export const feather = staticFile("generated/logo.png");

function RecordedReport() {
  const { f, d } = useLocal();
  const start = 98;
  const lines = events.map(({ line, time }) =>
    f - start >= time * d.fps ? line : "",
  );
  return (
    <ScaleBlurIn>
      <TerminalWindow title="Checkout report" tilt={2}>
        <TypedCommand
          command={product.commands.report}
          start={8}
          enter={false}
          sound={false}
        />
        <FocusLine
          lines={lines}
          index={2}
          start={start + Math.ceil(events[2].time * d.fps) + 6}
        />
      </TerminalWindow>
    </ScaleBlurIn>
  );
}

function Question({ headline }: { headline: string }) {
  const { f, d } = useLocal();
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          display: "flex",
          gap: 18,
          alignItems: "center",
          justifyContent: "center",
          height: d.portrait ? 380 : 200,
          marginBottom: 60,
        }}
      >
        {samples.slice(0, d.compact ? 23 : 35).map((ms, i) => {
          const t = phase(f, Math.abs(i - (d.compact ? 11 : 17)) * 2, d.slow);
          return (
            <div
              key={i}
              style={{
                width: d.compact ? 16 : 20,
                height: (0.12 + (0.87 * ms) / Math.max(...samples)) * 100 + "%",
                background: d.cyan,
                borderRadius: 22,
                opacity: t * (0.55 + 0.43 * Math.cos(f / 22 + i * 0.4)),
                scale: "1 " + t,
              }}
            />
          );
        })}
      </div>
      <HeroTitle text={headline} start={6} size={d.titleSize} />
    </div>
  );
}

function Result() {
  const { d, f } = useLocal();
  return (
    <div style={{ width: d.safeWidth, textAlign: "center" }}>
      <RiseIn>
        <div style={{ fontSize: 58 }}>Add to cart</div>
      </RiseIn>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <ShimmerReveal card={false}>
          <BigNumber
            value={peak}
            unit="ms"
            label=""
            size={d.titleSize * 1.65}
          />
        </ShimmerReveal>
      </div>
      <div style={{ color: "#c8c7d9", fontSize: 44 }}>Peak response time</div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(" + (d.compact ? 30 : 60) + ", 1fr)",
          gap: d.compact ? 9 : 10,
          margin: "48px auto 0",
          width: "91%",
        }}
      >
        {samples.map((ms, i) => (
          <div
            key={i}
            style={{
              borderRadius: 24,
              aspectRatio: "1",
              background: ms > 200 ? d.violet : "#353542",
              scale: phase(f, i / 9, d.fast),
            }}
          />
        ))}
      </div>
    </div>
  );
}

for (const family of ["syne", "manrope"]) {
  void loadFont({
    family,
    url: staticFile("legacy-fonts/" + family + ".woff2"),
  });
}

export function LandingSound() {
  return <Audio src={staticFile("feather-landing.flac")} volume={0.48} />;
}

function ShortLanding() {
  const { d, f } = useLocal();
  const times = [0, 0.3, 0.68, 1.09, 1.52, 1.95, 2.25, 2.37, 2.66];
  const move = (values: number[]) =>
    interpolate((f * 1.7) / d.fps, times, values, {
      extrapolateRight: "clamp",
      easing: (t) => t * t * (3 - 2 * t),
    });
  return (
    <>
      <LandingSound />
      <Img
        src={feather}
        style={{
          width: d.compact ? 244 : 280,
          translate:
            move([124, -39, -204, -15, 163, 59, 0, -3, 0]) +
            "px " +
            move([-555, -348, -256, -218, -132, -61, 0, -4, 0]) +
            "px",
          rotate: move([6, 19, 47, 75, 41, 6, 0, 2, 0]) + "deg",
        }}
      />
    </>
  );
}

type DriftProps = { music: boolean };

function Landing({
  typeStudy = false,
  driftMix,
}: {
  typeStudy?: boolean;
  driftMix?: DriftProps;
}) {
  const { d, f } = useLocal();
  const display = typeStudy ? "syne" : d.display;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        fontFamily: typeStudy ? "manrope" : d.body,
      }}
    >
      {driftMix ? (
        <>
          <Audio
            src={staticFile(
              driftMix.music ? "drift-production.flac" : "drift.flac",
            )}
            volume={driftMix.music ? 1 : 0.48}
          />
          <Img
            src={feather}
            style={{
              width: 280,
              transformOrigin: "53% 48%",
              transform: drift(f / d.fps),
            }}
          />
        </>
      ) : (
        <ShortLanding />
      )}
      <RiseIn start={driftMix ? 120 : 48}>
        <div
          style={{
            fontSize: typeStudy ? 44 : 54,
            letterSpacing: typeStudy ? ".035em" : undefined,
          }}
        >
          {product.name}
        </div>
        <div
          style={{
            fontSize: typeStudy ? 164 : d.titleSize,
            fontFamily: driftMix ? "CabinetGrotesk-Extrabold" : display,
            letterSpacing: driftMix
              ? "-.025em"
              : typeStudy
                ? "-.045em"
                : "-.035em",
            marginBlock: 14,
          }}
        >
          JMeter
          <span style={{ marginRight: driftMix ? ".055em" : ".035em" }}>.</span>
          AI
        </div>
        <div style={{ fontSize: 46, color: "#cfceda", textWrap: "balance" }}>
          {product.download}
        </div>
      </RiseIn>
    </div>
  );
}

export function EndCardStudy({ driftMix }: { driftMix?: DriftProps }) {
  if (driftMix && !hasCabinet) {
    throw new Error(
      "Run python3 scripts/fonts.py in shared/motion and restart Studio for Cabinet Grotesk.",
    );
  }
  return (
    <Canvas>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <Landing typeStudy driftMix={driftMix} />
      </AbsoluteFill>
    </Canvas>
  );
}

export function HeroLoop() {
  return (
    <Canvas>
      <AuroraBackdrop period={360} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <Img src={feather} style={{ width: 280 }} />
        <HeroTitle text={product.name} start={-90} size={156} />
        <div style={{ marginTop: 36 }}>{product.tagline}</div>
      </AbsoluteFill>
    </Canvas>
  );
}

export function Teaser({
  pair = defaultPair,
  headline = "All green?",
}: {
  pair?: Pair;
  headline?: string;
}) {
  return (
    <Canvas pair={pair}>
      <Sequence durationInFrames={675} layout="none">
        <Music />
      </Sequence>
      <Sfx id="key_enter_01" at={278} volume={0.25} />
      <Sfx id="ui_response_01" at={480} />
      <Sequence name="Question" durationInFrames={180}>
        <AuroraBackdrop />
        <Safe>
          <LiftOut start={163}>
            <Question headline={headline} />
          </LiftOut>
        </Safe>
      </Sequence>
      <Sequence name="Recorded report" from={180} durationInFrames={300}>
        <AbsoluteFill style={{ background: tokens.color.paper }} />
        <Safe>
          <div style={{ width: "100%" }}>
            <LiftOut start={283}>
              <RecordedReport />
            </LiftOut>
          </div>
        </Safe>
      </Sequence>
      <Sequence name="Measured result" from={480} durationInFrames={195}>
        <Safe>
          <LiftOut start={178}>
            <Result />
          </LiftOut>
        </Safe>
      </Sequence>
      <Sequence name="Install" from={675}>
        <Safe>
          <Landing />
        </Safe>
      </Sequence>
      {script.map((words, i) => (
        <Caption key={i} words={words} />
      ))}
    </Canvas>
  );
}
