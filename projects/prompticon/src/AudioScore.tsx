import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { cue, fps } from "./motion";

const f = (sec: number) => Math.max(0, Math.round(sec * fps));

function Sfx({
  file,
  atSec,
  volume = 0.5,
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

/**
 * V4 Audio Score:
 *  - Seamless 124 BPM soundtrack bridge across Platforms -> End Card with smooth
 *    interpolated gain envelope (zero abrupt step ducking!)
 *  - Delicate felt-piano keystroke notes (piano_key_01..06 & piano_enter_01)
 *    replacing every harsh mechanical typing sound!
 */
export function AudioScore() {
  const TOTAL = cue.durationFrames;
  const pianoKeys = [
    "piano_key_01.wav",
    "piano_key_02.wav",
    "piano_key_03.wav",
    "piano_key_04.wav",
    "piano_key_05.wav",
    "piano_key_06.wav",
  ];

  return (
    <>
      <Audio
        src={staticFile("music_energetic.wav")}
        volume={(frame) =>
          interpolate(
            frame,
            [0, 14, f(cue.endStart - 0.8), f(cue.endLand + 0.5), TOTAL - 84, TOTAL],
            [0, 0.56, 0.56, 0.52, 0.52, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />

      {/* Cold Open: gentle pill pops + delicate felt-piano keystrokes for "Continue" */}
      <Sfx file="ui_pop_01.wav" atSec={0.45} volume={0.24} />
      <Sfx file="ui_pop_01.wav" atSec={0.72} volume={0.26} />
      <Sfx file="ui_pop_01.wav" atSec={0.96} volume={0.28} />
      <Sfx file="ui_pop_01.wav" atSec={1.2} volume={0.3} />
      {[0.96, 1.14, 1.32, 1.5, 1.68, 1.86, 2.04, 2.22].map((at, i) => (
        <Sfx
          key={`co-p-${at}`}
          file={pianoKeys[i % pianoKeys.length]}
          atSec={at}
          volume={0.24}
        />
      ))}
      <Sfx file="build_suction_01.wav" atSec={cue.launchStart - 0.55} volume={0.36} />

      {/* Title Reveal */}
      <Sfx file="whoosh_wide_01.wav" atSec={cue.launchStart} volume={0.38} />
      <Sfx file="impact_hit_01.wav" atSec={3.6} volume={0.4} />
      <Sfx file="magic_shimmer_01.wav" atSec={4.2} volume={0.28} />

      {/* Workspace entry */}
      <Sfx file="whoosh_wide_01.wav" atSec={cue.workStart} volume={0.3} />

      {/* Beat 1: One-Click Continue */}
      <Sfx file="whoosh_short_01.wav" atSec={cue.b1Approach} volume={0.24} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b1Click} volume={0.68} />
      <Sfx file="ui_response_01.wav" atSec={cue.b1StreamStart + 0.1} volume={0.38} />

      {/* Beat 2: Bubble-Growing Yes Long-Press */}
      <Sfx file="whoosh_short_01.wav" atSec={cue.b2Approach} volume={0.24} />
      <Sfx file="build_short_01.wav" atSec={cue.b2HoldStart} volume={0.32} />
      <Sfx file="magic_sparkle_01.wav" atSec={cue.b2HoldDone} volume={0.42} />
      <Sfx file="ui_response_01.wav" atSec={cue.b2Reply + 0.1} volume={0.36} />

      {/* Beat 3: In-Strip Profile Switcher */}
      <Sfx file="whoosh_short_01.wav" atSec={cue.b3Approach} volume={0.24} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b3BtnClick} volume={0.66} />
      <Sfx file="ui_slide_01.wav" atSec={cue.b3MenuOpen} volume={0.34} />
      <Sfx file="piano_key_03.wav" atSec={cue.b3HoverWriter} volume={0.26} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b3SelectStudent} volume={0.68} />
      <Sfx file="magic_shimmer_01.wav" atSec={cue.b3SelectStudent + 0.08} volume={0.3} />

      {/* Beat 4: Template Modal with gentle felt-piano typing notes */}
      <Sfx file="whoosh_short_01.wav" atSec={cue.b4Approach} volume={0.24} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b4Click} volume={0.64} />
      <Sfx file="ui_slide_01.wav" atSec={cue.b4ModalOpen} volume={0.32} />
      {[0, 0.15, 0.3, 0.45, 0.6, 0.75, 1.06, 1.22, 1.38, 1.54, 1.7].map((off, i) => (
        <Sfx
          key={`b4-p-${off}`}
          file={pianoKeys[i % pianoKeys.length]}
          atSec={cue.b4TypeTopicStart + off}
          volume={0.2}
        />
      ))}
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b4SendClick} volume={0.68} />
      <Sfx file="ui_response_01.wav" atSec={cue.b4ModalClose + 0.2} volume={0.36} />

      {/* Beat 5: Alt + P Palette with subtle felt-piano keystrokes & chord */}
      <Sfx file="piano_enter_01.wav" atSec={cue.b5KeyPress} volume={0.42} />
      <Sfx file="ui_peek_01.wav" atSec={cue.b5PaletteOpen} volume={0.34} />
      {[0, 0.17, 0.34, 0.51].map((off, i) => (
        <Sfx
          key={`b5-p-${off}`}
          file={pianoKeys[i % pianoKeys.length]}
          atSec={cue.b5TypeStart + off}
          volume={0.24}
        />
      ))}
      <Sfx file="piano_enter_01.wav" atSec={cue.b5Enter} volume={0.44} />

      {/* Beat 6: Smart Detection Quiz */}
      <Sfx file="magic_shimmer_01.wav" atSec={cue.b5SmartMorph} volume={0.38} />
      <Sfx file="whoosh_short_01.wav" atSec={cue.b6Approach} volume={0.24} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b6Click} volume={0.68} />
      <Sfx file="success_chime_01.wav" atSec={cue.b6Confirm + 0.08} volume={0.52} />

      {/* Act IV: Rolling AI Platforms */}
      <Sfx file="whoosh_wide_01.wav" atSec={cue.platformsStart} volume={0.34} />
      <Sfx file="theme_swatches_01.wav" atSec={cue.platformsStart + 0.22} volume={0.3} />

      {/* Act V: Seamless End Card (gentle chime, no jarring slam!) */}
      <Sfx file="logo_landing_01.wav" atSec={cue.endLand} volume={0.5} />
    </>
  );
}
