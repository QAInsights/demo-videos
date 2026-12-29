import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { CameraMotionBlur } from "@remotion/motion-blur";
import { TransitionSeries } from "@remotion/transitions";
import {
  AbsoluteFill,
  Composition,
  registerRoot,
  staticFile,
  useCurrentFrame,
  delayRender,
  continueRender,
  cancelRender,
} from "remotion";
import { z } from "zod";
import { tokens } from "../../../shared/motion/src/tokens";
import { parade as c } from "../../../shared/motion/src/tokens/parade";
import {
  Intro,
  Opening,
  Traffic,
  Title,
  Rank,
  Honor,
  Close,
  Comments,
} from "./top-plugins-2026/Cards";
import { copy, ramp } from "./top-plugins-2026/scene";
import { colors } from "../../../shared/motion/src/kit/parade";
import beats from "./top-plugins-2026/beats.json";

const loaded = delayRender("DM Sans");
loadFont({
  family: c.family,
  weight: "100 1000",
  url: staticFile("DMSans.ttf"),
})
  .then(() => continueRender(loaded))
  .catch(cancelRender);
const score = staticFile("parade.wav");
const schema = z.object({
  tempo: z.number().min(85).max(150).default(beats.bpm),
  volume: z.number().min(0).max(1).default(1),
});
type Props = z.output<typeof schema>;
const onBeat = (beat: number, tempo: number) =>
  Math.round((beat * tokens.fps * 60) / tempo);

function Ribbons({ duration }: { duration: number }) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {colors.map((color, i) => {
        const p = ramp(frame, i * 0.7, duration - 3.5);
        return (
          <div
            key={color}
            style={{
              background: color,
              position: "absolute",
              top: -130,
              left: -360,
              height: 1340,
              width: 2600,
              borderRadius: 700,
              transform: `rotate(-13deg) translateX(${(p - 0.5) * 5100}px)`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
}

const shots = [
  { beat: 0, name: copy.question.join(" "), Card: Intro },
  {
    beat: beats.plugins,
    name: `${copy.catalogCount} ${copy.catalogLabel}`,
    Card: Opening,
  },
  { beat: beats.visits, name: copy.traffic.source, Card: Traffic },
  { beat: beats.title, name: copy.subject, Card: Title },
  ...copy.ranking.map((_, i) => ({
    beat: beats.countdown + i * beats.perRank,
    name: copy.ranking[copy.ranking.length - 1 - i].name.replace("\n", " "),
    Card: Rank,
    rank: copy.ranking.length - i,
  })),
  { beat: beats.honor, name: copy.honor, Card: Honor },
  { beat: beats.close, name: copy.cta, Card: Close },
  { beat: beats.comments, name: copy.comments, Card: Comments },
];

function Film({ tempo, volume }: Props) {
  const rate = tempo / beats.bpm;
  const frame = useCurrentFrame();
  const data = useAudioData(score);
  const spectrum =
    data &&
    visualizeAudio({
      audioData: data,
      fps: tokens.fps,
      frame: Math.round(frame * rate),
      numberOfSamples: 128,
    });
  const level = spectrum ? Math.min(1, spectrum[1] * 3) : 0;
  return (
    <AbsoluteFill
      style={{ background: c.paper, color: c.ink, fontFamily: c.family }}
    >
      <Audio src={score} playbackRate={rate} volume={volume} />
      <TransitionSeries>
        {shots.flatMap(({ beat, name, Card, ...rest }, i) => {
          const start = onBeat(beat, tempo);
          const duration =
            onBeat(shots[i + 1]?.beat ?? beats.end, tempo) - start;
          const wipe = Math.round(c.wipe / rate);
          const card = (
            <TransitionSeries.Sequence
              key={name}
              name={name}
              durationInFrames={duration}
            >
              <Card
                rank={"rank" in rest ? rest.rank : 0}
                frame={(frame - start) * rate}
                level={level}
              />
            </TransitionSeries.Sequence>
          );
          if (
            ![beats.title, beats.countdown, beats.honor, beats.close].includes(
              beat,
            )
          )
            return [card];
          return [
            <TransitionSeries.Overlay
              key={"sweep" + beat}
              durationInFrames={wipe}
            >
              <CameraMotionBlur samples={5} shutterAngle={110}>
                <Ribbons duration={wipe} />
              </CameraMotionBlur>
            </TransitionSeries.Overlay>,
            card,
          ];
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
}

const Root = () => (
  <Composition
    id="PluginParade2026"
    component={Film}
    width={1920}
    height={1080}
    fps={tokens.fps}
    schema={schema}
    defaultProps={schema.parse({})}
    durationInFrames={onBeat(beats.end, beats.bpm)}
    calculateMetadata={({ props }) => ({
      durationInFrames: onBeat(beats.end, props.tempo),
    })}
  />
);
registerRoot(Root);
