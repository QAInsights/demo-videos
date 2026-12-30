import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { cue, fps } from "./motion";
import { cal } from "./tokens";

const f = (sec: number) => Math.max(0, Math.round(sec * fps));

function Sfx({
  file,
  atSec,
  volume = 0.45,
}: {
  file: string;
  atSec: number;
  volume?: number;
}) {
  return (
    <Sequence from={f(atSec)}>
      <Audio src={staticFile(`sfx/${file}`)} volume={volume} />
    </Sequence>
  );
}

const PIANO_KEYS = [
  "piano_key_01.wav",
  "piano_key_02.wav",
  "piano_key_03.wav",
  "piano_key_04.wav",
  "piano_key_05.wav",
  "piano_key_06.wav",
];

export function AudioScore() {
  const TOTAL = cue.durationFrames;
  const searchLen = cal.searchQuery.length;
  const noteLen = cal.tabletop.noteBody.length;

  return (
    <>
      <Audio
        src={staticFile("music_editorial.wav")}
        volume={(frame) =>
          interpolate(
            frame,
            [0, 14, f(cue.endStart - 0.8), f(cue.endLand + 0.5), TOTAL - 84, TOTAL],
            [0, 0.56, 0.56, 0.54, 0.54, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />

      {/* Cold Open: gentle milestone chip pops + suction lead-in */}
      {[1.0, 1.16, 1.32, 1.52, 1.68].map((at, idx) => (
        <Sfx key={`co-${idx}`} file="ui_pop_01.wav" atSec={at} volume={0.22 + idx * 0.02} />
      ))}
      <Sfx file="build_suction_01.wav" atSec={cue.titleStart - 0.55} volume={0.34} />

      {/* Title Drop */}
      <Sfx file="whoosh_wide_01.wav" atSec={cue.titleStart} volume={0.36} />
      <Sfx file="impact_hit_01.wav" atSec={cue.titleStart + 0.05} volume={0.36} />
      <Sfx file="theme_swatches_01.wav" atSec={cue.titleStart + 0.9} volume={0.24} />

      {/* Search & Live Countdowns (felt-piano typing!) */}
      <Sfx file="whoosh_soft_01.wav" atSec={cue.searchStart} volume={0.26} />
      <Sfx file="piano_enter_01.wav" atSec={cue.searchKeyPress} volume={0.38} />
      <Sfx file="ui_peek_01.wav" atSec={cue.searchKeyPress + 0.08} volume={0.28} />
      {Array.from({ length: searchLen }, (_, i) => (
        <Sfx
          key={`sp-${i}`}
          file={PIANO_KEYS[i % PIANO_KEYS.length]}
          atSec={cue.searchTypeStart + i * 0.13}
          volume={0.22}
        />
      ))}
      <Sfx file="ui_slide_01.wav" atSec={cue.searchHoverRow - 0.1} volume={0.24} />

      {/* March Fiddlehead Fern Colorway */}
      <Sfx file="whoosh_short_01.wav" atSec={cue.marchStart} volume={0.24} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.marchClick} volume={0.60} />
      <Sfx file="magic_shimmer_01.wav" atSec={cue.marchClick + 0.12} volume={0.28} />

      {/* Explore 2027: Timeline & Topics */}
      <Sfx file="whoosh_short_01.wav" atSec={cue.exploreStart} volume={0.24} />
      <Sfx file="plot_points_01.wav" atSec={cue.exploreStart + 0.4} volume={0.28} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.exploreTopicsClick} volume={0.60} />
      <Sfx file="ui_slide_01.wav" atSec={cue.exploreTopicsClick + 0.16} volume={0.26} />

      {/* Predictions & Source Verification */}
      <Sfx file="whoosh_short_01.wav" atSec={cue.predStart} volume={0.24} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.predVoteClick} volume={0.60} />
      <Sfx file="success_chime_01.wav" atSec={cue.predVoteClick + 0.08} volume={0.32} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.predSourceClick} volume={0.58} />
      <Sfx file="ui_peek_01.wav" atSec={cue.predSourceClick + 0.06} volume={0.28} />

      {/* Table Top Desk Experience */}
      <Sfx file="whoosh_soft_01.wav" atSec={cue.tableStart} volume={0.28} />
      <Sfx file="paper_feed_01.wav" atSec={cue.tableFlipStart} volume={0.50} />
      {Array.from({ length: Math.min(noteLen, 14) }, (_, i) => (
        <Sfx
          key={`tn-${i}`}
          file={PIANO_KEYS[(i + 2) % PIANO_KEYS.length]}
          atSec={cue.tableNoteTypeStart + i * 0.17}
          volume={0.16}
        />
      ))}

      {/* Dark Mode & Export Grid */}
      <Sfx file="whoosh_wide_01.wav" atSec={cue.darkStart} volume={0.34} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Sfx
          key={`dk-${i}`}
          file="ui_pop_01.wav"
          atSec={cue.darkStart + 0.28 + i * 0.11}
          volume={0.18}
        />
      ))}

      {/* End Card Resolution */}
      <Sfx file="brand_signature_01.wav" atSec={cue.endStart} volume={0.44} />
    </>
  );
}
