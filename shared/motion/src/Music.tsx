import { Audio, staticFile, useVideoConfig } from "remotion";
import { phase } from "./design";

export function Music({
  dips,
  bed = staticFile("generated/bed.m4a"),
  voice,
}: {
  dips?: [number, number][];
  voice?: string;
  bed?: string;
}) {
  const { durationInFrames } = useVideoConfig();
  const ranges = dips ?? (voice ? [[0, durationInFrames]] : []);
  return (
    <>
      <Audio
        src={bed}
        loop
        loopVolumeCurveBehavior="extend"
        volume={(frame) => {
          const gain = ranges.reduce(
            (level, [start, end]) =>
              Math.min(
                level,
                1 -
                  0.67 *
                    phase(frame, start - 12, 12) *
                    (1 - phase(frame, end, 24)),
              ),
            1,
          );
          return 0.52 * gain * (1 - phase(frame, durationInFrames - 54, 53));
        }}
      />
      {voice && <Audio src={voice} />}
    </>
  );
}
