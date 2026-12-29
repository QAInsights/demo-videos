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
import { FeatherLanding } from "../Feather";
import { progress, visible, useSeconds } from "../motion";
import {
  download,
  url,
  vscode,
} from "../../../../shared/motion/content/product.json";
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
import { featureFrames, Features } from "./Features";

const asset = (file: string) => staticFile("vscode/generated/" + file);

function Intro() {
  const f = useCurrentFrame();
  const enter = phase(f, 0, 44, settle);
  return (
    <>
      <Mark
        file={feather}
        x={947}
        y={207}
        size={244}
        style={{
          rotate: (1 - enter) * -53 + "deg",
          translate: (enter - 1) * 200 + "px " + (enter - 1) * 120 + "px",
          scale: 0.75 + 0.25 * enter,
        }}
      />
      <Lift from={2}>
        <Label x={960} y={372} size={66} center color={grape}>
          {vscode.intro}
        </Label>
      </Lift>
      <Lift from={10}>
        <Label x={960} y={510} size={135} center font={title}>
          {vscode.title}
        </Label>
      </Lift>
      <Lift from={23}>
        <Label x={960} y={684} size={56} center>
          A JMeter checkout test keeps failing.
        </Label>
      </Lift>
      <Lift from={33}>
        <Label x={960} y={813} size={79} color={grape} center font={title}>
          Why do both shoppers use cart 42?
        </Label>
      </Lift>
    </>
  );
}
function Downloads() {
  const f = useCurrentFrame();
  const count = Math.round(vscode.downloads * phase(f, 0, 42, settle));
  return (
    <>
      <Label
        x={960}
        y={418}
        size={364}
        font={title}
        center
        style={{ fontVariantNumeric: "tabular-nums" }}
      >
        <span className="ink">{count}</span>
      </Label>
      <Lift from={10}>
        <Label x={960} y={669} size={78} center font={title}>
          {vscode.downloadLabel}
        </Label>
      </Lift>
      <Lift from={21}>
        <Label
          x={960}
          y={810}
          size={42}
          center
          style={{ display: "flex", alignItems: "center", gap: 18 }}
        >
          <Img
            src={staticFile("demo/marks/github.svg")}
            style={{ width: 52 }}
          />
          {vscode.downloadSource}
        </Label>
      </Lift>
    </>
  );
}

function Landing() {
  const t = useSeconds();
  return (
    <FeatherLanding
      t={t}
      brand={vscode.title}
      website={url}
      tilt={visible(t, 0, 2.25)}
      reveal={progress(t, 2.25, 0.54)}
      site={progress(t, 2.32, 0.58)}
    >
      <Lift from={153}>
        <Label x={960} y={831} size={48} center>
          {vscode.install}
        </Label>
        <Label x={960} y={910} size={39} color="#454659" center>
          {download}
        </Label>
      </Lift>
    </FeatherLanding>
  );
}

const overview = 2700 + featureFrames;
const downloads = overview + 840;
const landing = downloads + 180;
export const checkoutFrames = landing + 315;

const shots = [
  { from: 0, view: <Intro />, name: "Cart 42" },
  { from: 180, view: <Marketplace />, name: "Marketplace", grid: true },
  { from: 540, view: <Plans />, name: "Create checkout.jmx", grid: true },
  { from: 750, view: <RecordCheckout />, name: "Record checkout", grid: true },
  { from: 1470, view: <Routes />, name: "Failed requests" },
  { from: 1650, view: <Diagnose />, name: "Chat and Agent" },
  { from: 2310, view: <Run />, name: "Smoke test" },
  { from: 2490, view: <Routes fixed />, name: "Independent carts" },
  { from: 2700, view: <Features />, name: "Feature scroll" },
  { from: overview, view: <Integrations />, name: "Providers and connectors" },
  {
    from: overview + 540,
    view: <Grafana />,
    name: "Grafana setup",
    grid: true,
  },
  { from: downloads, view: <Downloads />, name: "Plugin downloads" },
  { from: landing, view: <Landing />, name: "JMeter.AI" },
];

export function VSCodeCheckout() {
  const frame = useCurrentFrame();
  useEffect(() => {
    for (const [family, file] of [
      [title, "CabinetGrotesk-Extrabold.woff2"],
      ["CartBody", "Switzer-Medium.woff2"],
      [mono, "CommitMono-Regular.otf"],
    ]) {
      void loadFont({ family, url: asset(file) });
    }
  }, []);
  const fade =
    phase(frame, 155, 195) * (1 - phase(frame, downloads - 24, downloads + 34));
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
