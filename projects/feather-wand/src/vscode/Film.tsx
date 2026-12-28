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
import { Marketplace, Plans, Providers, Connectors } from "./Setup";
import { RecordCheckout } from "./RecordCheckout";
import { Diagnose, Routes, Run } from "./Checkout";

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
      <Lift from={32}>
        <Label x={960} y={616} size={56} center>
          A JMeter checkout test keeps failing.
        </Label>
      </Lift>
      <Lift from={65}>
        <Label x={960} y={779} size={79} color={grape} center font={title}>
          Why do both shoppers use cart 42?
        </Label>
      </Lift>
    </>
  );
}
function Downloads() {
  const f = useCurrentFrame();
  const count = Math.round(23000 * phase(f, 0, 68, settle));
  return (
    <>
      <Mark file="demo/marks/github.svg" x={960} y={213} size={108} />
      <Label
        x={960}
        y={500}
        size={305}
        font={title}
        center
        color={grape}
        style={{
          fontVariantNumeric: "tabular-nums",
          scale: 1 + 0.04 * Math.sin(Math.PI * phase(f, 60, 91)),
        }}
      >
        {count.toLocaleString("en-US")}+
      </Label>
      <Lift from={17}>
        <Label x={960} y={749} size={69} center>
          Feather Wand plugin downloads
        </Label>
        <Label x={960} y={851} size={48} center>
          GitHub Releases
        </Label>
      </Lift>
    </>
  );
}
function Landing() {
  const f = useCurrentFrame();
  return (
    <>
      <Mark
        file={feather}
        x={944}
        y={215}
        size={279}
        style={{ transformOrigin: "53% 48%", transform: drift(f / 60) }}
      />
      <Lift from={16}>
        <Label x={960} y={424} size={55} center>
          Feather Wand for VS Code
        </Label>
      </Lift>
      <Lift from={39}>
        <Label x={960} y={588} size={190} center font={title}>
          JMeter.AI
        </Label>
      </Lift>
      <Lift from={62}>
        <Label x={960} y={786} size={55} color={grape} center>
          Install from the VS Code Marketplace
        </Label>
        <Label x={960} y={874} size={47} center>
          Also download from JMeter Plugins Manager
        </Label>
      </Lift>
    </>
  );
}

const shots = [
  { from: 0, view: <Intro />, name: "Cart 42" },
  { from: 240, view: <Marketplace />, name: "Marketplace", grid: true },
  { from: 660, view: <Plans />, name: "Create checkout.jmx", grid: true },
  { from: 870, view: <Providers />, name: "AI providers", grid: true },
  { from: 1080, view: <Connectors />, name: "Grafana", grid: true },
  { from: 1440, view: <RecordCheckout />, name: "Record checkout", grid: true },
  { from: 1890, view: <Routes />, name: "Failed requests" },
  { from: 2070, view: <Diagnose />, name: "Chat and Agent" },
  { from: 2730, view: <Run />, name: "Smoke test" },
  { from: 2910, view: <Routes fixed />, name: "Independent carts" },
  { from: 3120, view: <Downloads />, name: "Downloads" },
  { from: 3300, view: <Landing />, name: "Feather landing" },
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
  const fade = phase(frame, 215, 255) * (1 - phase(frame, 3096, 3154));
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
        const duration = (shots[i + 1]?.from ?? 3600) - from;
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
