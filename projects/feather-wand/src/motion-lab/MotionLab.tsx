import { AbsoluteFill, Composition, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { SendStudy } from "./SendStudy";
import { FileFan, Orbit, Cascade, Flip } from "./Objects";
import "../motion-studies/motion-studies.css";

const shots = [
  { name: "Glide", scene: <SendStudy index={0} /> },
  { name: "Snap", scene: <SendStudy index={1} /> },
  { name: "Follow", scene: <SendStudy index={2} /> },
  { name: "Fan", scene: <FileFan /> },
  { name: "Orbit", scene: <Orbit /> },
  { name: "Cascade", scene: <Cascade /> },
  { name: "Flip", scene: <Flip /> },
];

const framesPerShot = 240;

const MotionLab = () => (
  <AbsoluteFill className="motion-studies">
    {shots.map(({ name, scene }, index) => (
      <Sequence
        key={name}
        name={name}
        from={index * framesPerShot}
        durationInFrames={framesPerShot}
      >
        <AbsoluteFill className="light">{scene}</AbsoluteFill>
      </Sequence>
    ))}
    <Audio
      src={staticFile("motion-lab/soundtrack.flac")}
      name="Music and effects"
    />
  </AbsoluteFill>
);

export const MotionLabComposition = () => (
  <Composition
    id="MotionLab"
    component={MotionLab}
    width={1920}
    height={1080}
    fps={60}
    durationInFrames={shots.length * framesPerShot}
  />
);
