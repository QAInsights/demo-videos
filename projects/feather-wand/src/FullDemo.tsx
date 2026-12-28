import { Audio } from "@remotion/media";
import { useLayoutEffect, useRef } from "react";
import {
  IFrame,
  Sequence,
  staticFile,
  Track,
  useCurrentFrame,
  useDelayRender,
  useVideoConfig,
} from "remotion";
import { DemoInstall } from "./Milestone";

type Feature = { label: string; icon: string; progress: number };
type SceneWindow = Window & {
  frame: (seconds: number, feature?: Feature) => void;
};

// The original launch film uses two independent HTML documents. Keep their
// CSS and element IDs isolated and drive their animation clocks from Studio.
export const Storyboard = ({
  page,
  sourceFrame,
  feature,
}: {
  page: "opening" | "checkout";
  sourceFrame: number;
  feature?: Feature;
}) => {
  const iframe = useRef<HTMLIFrameElement>(null);
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const { delayRender, continueRender, cancelRender } = useDelayRender();

  useLayoutEffect(() => {
    const element = iframe.current!;
    const handle = delayRender("Drawing " + page);
    let pending = true;
    const finish = () => {
      if (pending) continueRender(handle);
      pending = false;
    };
    const draw = async () => {
      const scene = element.contentWindow as SceneWindow;
      const doc = scene.document;
      await Promise.all(Array.from(doc.fonts, (font) => font.load()));
      if (!pending) return;
      scene.frame((sourceFrame + frame) / fps, feature);
      await Promise.all(Array.from(doc.images, (image) => image.decode()));
      finish();
    };
    const onLoad = () => {
      draw().catch((error) => {
        if (pending) cancelRender(error);
      });
    };
    if (
      element.contentDocument?.readyState === "complete" &&
      element.contentDocument.URL !== "about:blank"
    ) {
      onLoad();
    } else {
      element.addEventListener("load", onLoad, { once: true });
    }
    return () => {
      element.removeEventListener("load", onLoad);
      finish();
    };
  }, [
    frame,
    fps,
    page,
    sourceFrame,
    feature,
    delayRender,
    continueRender,
    cancelRender,
  ]);

  return (
    <IFrame
      ref={iframe}
      title={page}
      width={width}
      height={height}
      src={staticFile("demo/" + page + ".html")}
      style={{ border: 0, pointerEvents: "none" }}
    />
  );
};

// The checkout animation's original clock starts 18 seconds into the film.
export const FullDemo = () => (
  <>
    <Track name="Launch scenes">
      <Sequence name="JMX, Chat and Agent" durationInFrames={2330}>
        <Storyboard page="opening" sourceFrame={0} />
      </Sequence>
      <Sequence name="Recording to Grafana" from={2330} durationInFrames={2410}>
        <Storyboard page="checkout" sourceFrame={1250} />
      </Sequence>
      <DemoInstall
        name="Downloads and installation"
        downloads="23,000"
        from={4740}
        durationInFrames={210}
      />
      <Sequence
        name="Providers, features and landing"
        from={4950}
        durationInFrames={1215}
      >
        <Storyboard page="checkout" sourceFrame={3870} />
      </Sequence>
    </Track>
    <Audio name="Touch · Full demo" src={staticFile("TouchFull.wav")} />
  </>
);
