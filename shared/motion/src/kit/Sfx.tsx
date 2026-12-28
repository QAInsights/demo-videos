import { Audio, Sequence, staticFile } from "remotion";

/** Plays a catalog sound by id, starting on a local frame. */
export function Sfx({
  id,
  at = 0,
  volume = 0.35,
}: {
  id: string;
  at?: number;
  volume?: number;
}) {
  return (
    <Sequence from={at} layout="none" name={id}>
      <Audio src={staticFile("sfx/" + id + ".wav")} volume={volume} />
    </Sequence>
  );
}
