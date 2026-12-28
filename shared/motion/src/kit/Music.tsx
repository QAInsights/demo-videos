import { Audio, staticFile, useVideoConfig } from "remotion";
import { progress } from "./motion";

/** Loops a catalog music bed, dips it under a voice and fades it out. */
export function Music({
  id = "music_drop_01",
  volume = 0.52,
  dips,
  voice,
}: {
  id?: string;
  volume?: number;
  /** Frame ranges to dip under. A voice with no ranges dips the whole bed. */
  dips?: [number, number][];
  voice?: string;
}) {
  const { durationInFrames } = useVideoConfig();
  const ranges = dips ?? (voice ? [[0, durationInFrames]] : []);
  return (
    <>
      <Audio
        src={staticFile("sfx/" + id + ".wav")}
        loop
        loopVolumeCurveBehavior="extend"
        volume={(frame) => {
          const dip = ranges.reduce(
            (level, [start, end]) =>
              Math.max(
                level,
                progress(frame - start + 12, 12) *
                  (1 - progress(frame - end, 24)),
              ),
            0,
          );
          const fade = 1 - progress(frame - durationInFrames + 54, 53);
          return volume * (1 - 0.67 * dip) * fade;
        }}
      />
      {voice && <Audio src={voice} />}
    </>
  );
}
