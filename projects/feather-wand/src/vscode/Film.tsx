import { useEffect } from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import { drift } from "../../../../shared/motion/src/example/drift";
import { phase, settle } from "../motion-lab/motion";
import {
  feather,
  grape,
  ink,
  Label,
  Lift,
  Mark,
  mono,
  Stage,
  title,
} from "./Stage";
import { Marketplace, Plans, Integrations, Grafana } from "./Setup";
import { RecordCheckout } from "./RecordCheckout";
import { Diagnose, Routes, Run } from "./Checkout";
import { chapters, Features } from "./Features";

const asset = (file: string) => staticFile("vscode/generated/" + file);

function Intro() {
  const f = useCurrentFrame();
  const enter = phase(f, 0, 44, settle);
  return (
    <>
      <Mark
        file={feather}
        x={947}
        y={236}
        size={279}
        style={{
          rotate: (1 - enter) * -53 + "deg",
          translate: (enter - 1) * 200 + "px " + (enter - 1) * 120 + "px",
          scale: 0.75 + 0.25 * enter,
        }}
      />
      <Lift from={3}>
        <Label x={960} y={459} size={135} center font={title}>
          Feather Wand for VS Code
        </Label>
      </Lift>
      <Lift from={14}>
        <Label x={960} y={616} size={56} center>
          A JMeter checkout test keeps failing.
        </Label>
      </Lift>
      <Lift from={33}>
        <Label x={960} y={779} size={79} color={grape} center font={title}>
          Why do both shoppers use cart 42?
        </Label>
      </Lift>
    </>
  );
}
function Landing() {
  const f = useCurrentFrame();
  const count = Math.round(23000 * phase(f, 0, 58, settle));
  return (
    <>
      <Mark file="demo/marks/github.svg" x={450} y={275} size={98} />
      <Label
        x={450}
        y={470}
        size={193}
        font={title}
        center
        color={grape}
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        {count.toLocaleString("en-US")}+
      </Label>
      <Lift from={15}>
        <Label x={450} y={645} size={54} center>
          Feather Wand plugin downloads
        </Label>
        <Label x={450} y={732} size={44} center>
          GitHub Releases
        </Label>
      </Lift>
      <div
        style={{
          position: "absolute",
          left: 900,
          top: 230,
          height: 620,
          width: 2,
          background: "#48348d36",
        }}
      />
      <Mark
        file={feather}
        x={1400}
        y={239}
        size={260}
        style={{ transformOrigin: "53% 48%", transform: drift(f / 60) }}
      />
      <Lift from={12}>
        <Label x={1410} y={445} size={54} center>
          Feather Wand for VS Code
        </Label>
      </Lift>
      <Lift from={26}>
        <Label x={1410} y={586} size={158} center font={title}>
          JMeter.AI
        </Label>
      </Lift>
      <Lift from={44}>
        <Label x={1410} y={756} size={47} color={grape} center>
          Install from the VS Code Marketplace
        </Label>
        <Label x={1410} y={836} size={40} center>
          Also download from JMeter Plugins Manager
        </Label>
      </Lift>
    </>
  );
}

const overview = 2700 + chapters.length * 390;
const landing = overview + 840;
export const checkoutFrames = landing + 300;

const shots = [
  { from: 0, view: <Intro />, name: "Cart 42" },
  { from: 180, view: <Marketplace />, name: "Marketplace", grid: true },
  { from: 540, view: <Plans />, name: "Create checkout.jmx", grid: true },
  { from: 750, view: <RecordCheckout />, name: "Record checkout", grid: true },
  { from: 1470, view: <Routes />, name: "Failed requests" },
  { from: 1650, view: <Diagnose />, name: "Chat and Agent" },
  { from: 2310, view: <Run />, name: "Smoke test" },
  { from: 2490, view: <Routes fixed />, name: "Independent carts" },
  ...chapters.map((chapter, index) => ({
    from: 2700 + index * 390,
    view: <Features chapter={chapter} />,
    name: chapter.lead + " " + chapter.focus,
    grid: false,
  })),
  { from: overview, view: <Integrations />, name: "Providers and connectors" },
  {
    from: overview + 540,
    view: <Grafana />,
    name: "Grafana setup",
    grid: true,
  },
  { from: landing, view: <Landing />, name: "Downloads and installation" },
];

export function VSCodeCheckout() {
  const frame = useCurrentFrame();
  useEffect(() => {
    for (const [family, file] of [
      [title, "CabinetGrotesk-Extrabold.woff2"],
      ["CartBody", "Switzer-Medium.woff2"],
      [mono, "CommitMono.otf"],
    ]) {
      void loadFont({ family, url: asset(file) });
    }
  }, []);
  const fade =
    phase(frame, 155, 195) * (1 - phase(frame, landing - 24, landing + 34));
  return (
    <AbsoluteFill
      style={{
        background: "#f6f7fb",
        color: ink,
        fontFamily: "CartBody",
        overflow: "hidden",
      }}
    >
      <Img
        src={staticFile("paper.jpg")}
        style={{
          width: "100%",
          scale: 1.06 + Math.sin(frame / 357) * 0.05,
          opacity: 0.63 - 0.31 * fade,
        }}
      />
      {shots.map(({ from, name, view, grid }, i) => {
        const duration = (shots[i + 1]?.from ?? checkoutFrames) - from;
        return (
          <Sequence
            key={name}
            name={name}
            from={from}
            durationInFrames={duration}
          >
            <Stage
              frames={duration + (i === shots.length - 1 ? 15 : 0)}
              grid={grid}
            >
              {view}
            </Stage>
          </Sequence>
        );
      })}
      <Audio src={asset("mix.wav")} name="Cart 42 score" />
    </AbsoluteFill>
  );
}
