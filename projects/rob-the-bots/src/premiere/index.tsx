import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Img,
  Sequence,
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  registerRoot,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { tokens } from "../../../../shared/motion/src/tokens";
import { SpeechBubble } from "../../../../shared/motion/src/components/explain/SpeechBubble";
import { robots as art } from "../../../../shared/motion/src/tokens/robots";
import { robTheBots as copy } from "../../../../shared/motion/content/product.json";
import edit from "../nightshot/timing.json";
import { Editor, FilmSchema, type FilmProps } from "./editor";

const fontReady = delayRender(art.font);
loadFont({ family: art.font, weight: "100 900", url: staticFile(art.fontFile) })
  .then(() => continueRender(fontReady))
  .catch(cancelRender);

const ease = (frame: number, length: number) =>
  interpolate(frame, [0, length], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

function SiteReveal() {
  const frame = useCurrentFrame();
  const logo = ease(frame, art.brandIn);
  const url = ease(frame - art.urlDelay, art.urlIn);
  return (
    <div
      style={{
        position: "absolute",
        left: art.titleLeft,
        top: art.titleTop,
        color: art.paper,
        letterSpacing: art.tracking,
        lineHeight: 1.12,
        fontFamily: art.font,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.32em",
          fontWeight: 690,
          fontSize: art.brandSize,
          letterSpacing: "-0.045em",
          opacity: logo,
          transform: "translateY(" + (1 - logo) * 22 + "px)",
        }}
      >
        <Img
          src={staticFile("brand.svg")}
          style={{ width: "1.46em", height: "1.1em" }}
        />
        {copy.name}
      </div>
      <div
        style={{
          fontSize: art.urlSize,
          fontWeight: 735,
          whiteSpace: "nowrap",
          color: art.mint,
          marginTop: 22,
          marginLeft: -4,
          letterSpacing: art.tracking,
          opacity: Math.min(1, url * 1.75),
          transform: "translateY(" + (1 - url) * 32 + "px)",
          textShadow:
            "0 0 38px rgba(42, 242, 213, " +
            (0.13 + 0.23 * Math.sin(Math.PI * url)) +
            ")",
        }}
      >
        {copy.site}
      </div>
    </div>
  );
}

const starts = {
  street: 0,
  stack: edit.climbAt,
  roof: edit.crownAt,
  vertigo: edit.length,
  lift: edit.lift,
  dive: edit.dive,
  home: edit.home,
};

function Photography({ shot }: { shot: keyof typeof starts }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stride = fps / edit.sourceFps;
  const plate = starts[shot] + stride * Math.floor(frame / stride);
  return (
    <Img
      src={staticFile(`takes/${shot}-${String(plate).padStart(3, "0")}.png`)}
      style={{ width: "100%", height: "100%" }}
    />
  );
}

function OpeningPicture() {
  return (
    <AbsoluteFill style={{ backgroundColor: art.night }}>
      <Sequence name="Manhattan march" durationInFrames={edit.climbAt}>
        <Photography shot="street" />
      </Sequence>
      <Sequence
        name="Springboards"
        from={edit.climbAt}
        durationInFrames={edit.crownAt - edit.climbAt}
      >
        <Photography shot="stack" />
      </Sequence>
      <Sequence name="Light the beacon" from={edit.crownAt}>
        <Photography shot="roof" />
      </Sequence>
      <Sequence from={edit.brand} name="Site reveal">
        <SiteReveal />
      </Sequence>
    </AbsoluteFill>
  );
}

function Opening() {
  return (
    <>
      <OpeningPicture />
      <Audio src={staticFile("score.wav")} />
    </>
  );
}

function OverTheEdge() {
  const frame = useCurrentFrame() + edit.length;
  const { studio } = art;
  const intoScreen = interpolate(
    frame,
    [edit.picker - studio.motion.iris, edit.picker - 1],
    [0, 1],
    { easing: Easing.in(Easing.cubic), extrapolateLeft: "clamp" },
  );
  return (
    <AbsoluteFill style={{ background: studio.sky, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          scale: 1 + intoScreen * 5,
          opacity: 1 - intoScreen * intoScreen,
        }}
      >
        <Photography shot="vertigo" />
      </AbsoluteFill>
    </AbsoluteFill>
  );
}

function Closing() {
  const frame = useCurrentFrame();
  const { closing } = art;
  const url = ease(frame - edit.site + edit.tagline, art.urlIn);
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        paddingTop: closing.top,
        background: closing.shade,
        letterSpacing: art.tracking,
        textShadow: closing.textShadow,
        opacity: ease(frame, closing.lineIn),
        lineHeight: 1.12,
      }}
    >
      <div
        style={{
          display: "flex",
          fontWeight: 650,
          fontSize: closing.size,
          gap: "0.21em",
        }}
      >
        {copy.tagline.map((line, index) => {
          const reveal = ease(
            frame - closing.linePause * index,
            closing.lineIn,
          );
          return (
            <span
              key={line}
              style={{
                opacity: reveal,
                translate: `0 ${(1 - reveal) * 0.4}em`,
              }}
            >
              {line}
            </span>
          );
        })}
      </div>
      <div
        style={{
          color: art.mint,
          fontSize: closing.urlSize,
          marginTop: closing.urlGap,
          fontWeight: 735,
          opacity: url,
          translate: `0 ${(1 - url) * 0.25}em`,
        }}
      >
        {copy.site}
      </div>
    </AbsoluteFill>
  );
}

function Film({ cursor }: FilmProps) {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: art.night,
        fontFamily: art.font,
        color: art.paper,
      }}
    >
      <Sequence name="The big leap" durationInFrames={edit.length}>
        <OpeningPicture />
      </Sequence>
      <Sequence
        name="Over the edge"
        from={edit.length}
        durationInFrames={edit.picker - edit.length}
      >
        <OverTheEdge />
      </Sequence>
      <Sequence
        name="Telly asks for help"
        from={edit.question}
        durationInFrames={art.bubble.questionLength}
      >
        <SpeechBubble
          text={copy.question}
          fontFamily={art.font}
          duration={art.bubble.questionLength}
        />
      </Sequence>
      <Sequence
        name="Design and download"
        from={edit.picker}
        durationInFrames={edit.lift - edit.picker}
      >
        <Editor cursor={cursor} />
      </Sequence>
      <Sequence
        name="Hover ignition"
        from={edit.lift}
        durationInFrames={edit.dive - edit.lift}
      >
        <Photography shot="lift" />
      </Sequence>
      <Sequence
        name="Telly discovers Hover"
        from={edit.wonder}
        durationInFrames={art.bubble.discoveryLength}
      >
        <SpeechBubble
          text={copy.discovery}
          fontFamily={art.font}
          duration={art.bubble.discoveryLength}
          aside
        />
      </Sequence>
      <Sequence
        name="Bank past the stack"
        from={edit.dive}
        durationInFrames={edit.home - edit.dive}
      >
        <Photography shot="dive" />
      </Sequence>
      <Sequence name="Rejoin the march" from={edit.home}>
        <Photography shot="home" />
      </Sequence>
      <Sequence name="Rob the Bots" from={edit.tagline}>
        <Closing />
      </Sequence>
      <Audio src={staticFile("film.wav")} />
    </AbsoluteFill>
  );
}

const Root = () => (
  <>
    <Composition
      id="BigLeap"
      component={Opening}
      width={1920}
      height={1080}
      durationInFrames={edit.length}
      fps={tokens.fps}
    />
    <Composition
      id="TellysBigLeap"
      component={Film}
      schema={FilmSchema}
      defaultProps={FilmSchema.parse({})}
      width={1920}
      height={1080}
      durationInFrames={edit.end}
      fps={tokens.fps}
    />
  </>
);

registerRoot(Root);
