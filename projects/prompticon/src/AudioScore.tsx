import { Audio, Sequence, staticFile } from "remotion";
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
 * V3 Audio Score locked directly to unified cue.* timestamps in timeline.json.
 * Silky 124 BPM Apple-event music bed + restrained, tactile UI foley.
 */
export function AudioScore() {
  const TOTAL = cue.durationFrames;
  const softKeys = [
    "key_soft_01.wav",
    "key_soft_02.wav",
    "key_soft_03.wav",
    "key_soft_04.wav",
    "key_soft_05.wav",
    "key_soft_06.wav",
  ];

  return (
    <>
      <Audio
        src={staticFile("music_energetic.wav")}
        volume={(frame) => {
          const fadeIn = Math.min(1, frame / 14);
          const fadeOut = Math.min(1, Math.max(0, (TOTAL - frame) / 72));
          const endDuck =
            frame >= f(cue.endStart) && frame <= f(cue.endLand + 2.2) ? 0.62 : 1.0;
          return 0.56 * fadeIn * fadeOut * endDuck;
        }}
      />

      {/* Cold Open typing + pills + gentle riser into 3.60s drop */}
      <Sfx file="ui_pop_01.wav" atSec={0.45} volume={0.28} />
      <Sfx file="ui_pop_01.wav" atSec={0.72} volume={0.3} />
      <Sfx file="ui_pop_01.wav" atSec={0.96} volume={0.32} />
      <Sfx file="ui_pop_01.wav" atSec={1.2} volume={0.34} />
      <Sfx file="typing_burst_01.wav" atSec={1.0} volume={0.24} />
      <Sfx file="build_suction_01.wav" atSec={cue.launchStart - 0.55} volume={0.44} />

      {/* Title Drop */}
      <Sfx file="whoosh_wide_01.wav" atSec={cue.launchStart} volume={0.42} />
      <Sfx file="impact_hit_01.wav" atSec={3.6} volume={0.48} />
      <Sfx file="magic_shimmer_01.wav" atSec={4.2} volume={0.3} />

      {/* Workspace entry */}
      <Sfx file="whoosh_wide_01.wav" atSec={cue.workStart} volume={0.34} />

      {/* Beat 1: One-Click Continue */}
      <Sfx file="whoosh_short_01.wav" atSec={cue.b1Approach} volume={0.26} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b1Click} volume={0.72} />
      <Sfx file="ui_response_01.wav" atSec={cue.b1StreamStart + 0.1} volume={0.42} />

      {/* Beat 2: 450 ms Long-Press Yes */}
      <Sfx file="whoosh_short_01.wav" atSec={cue.b2Approach} volume={0.26} />
      <Sfx file="build_short_01.wav" atSec={cue.b2HoldStart} volume={0.38} />
      <Sfx file="magic_sparkle_01.wav" atSec={cue.b2HoldDone} volume={0.44} />
      <Sfx file="ui_response_01.wav" atSec={cue.b2Reply + 0.1} volume={0.38} />

      {/* Beat 3: Profiles via Extension Popup */}
      <Sfx file="whoosh_short_01.wav" atSec={cue.b3Approach} volume={0.26} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b3IconClick} volume={0.68} />
      <Sfx file="ui_slide_01.wav" atSec={cue.b3PopupOpen} volume={0.36} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b3DropClick} volume={0.62} />
      <Sfx file="ui_pop_01.wav" atSec={cue.b3HoverWriter} volume={0.28} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b3SelectStudent} volume={0.72} />
      <Sfx file="magic_shimmer_01.wav" atSec={cue.b3SelectStudent + 0.08} volume={0.3} />

      {/* Beat 4: Template Variables Modal */}
      <Sfx file="whoosh_short_01.wav" atSec={cue.b4Approach} volume={0.24} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b4Click} volume={0.68} />
      <Sfx file="ui_slide_01.wav" atSec={cue.b4ModalOpen} volume={0.34} />
      {[0, 0.14, 0.28, 0.42, 0.56, 0.7, 1.05, 1.22, 1.38, 1.54, 1.7].map((off, i) => (
        <Sfx
          key={`b4k-${off}`}
          file={softKeys[i % softKeys.length]}
          atSec={cue.b4TypeTopicStart + off}
          volume={0.24}
        />
      ))}
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b4SendClick} volume={0.74} />
      <Sfx file="ui_response_01.wav" atSec={cue.b4ModalClose + 0.2} volume={0.38} />

      {/* Beat 5: Alt + P Palette */}
      <Sfx file="key_enter_01.wav" atSec={cue.b5KeyPress} volume={0.5} />
      <Sfx file="ui_peek_01.wav" atSec={cue.b5PaletteOpen} volume={0.38} />
      {[0, 0.16, 0.32, 0.48].map((off, i) => (
        <Sfx
          key={`b5k-${off}`}
          file={softKeys[i % softKeys.length]}
          atSec={cue.b5TypeStart + off}
          volume={0.28}
        />
      ))}
      <Sfx file="key_enter_01.wav" atSec={cue.b5Enter} volume={0.54} />

      {/* Beat 6: Smart Detection Quiz */}
      <Sfx file="magic_shimmer_01.wav" atSec={cue.b5SmartMorph} volume={0.4} />
      <Sfx file="whoosh_short_01.wav" atSec={cue.b6Approach} volume={0.24} />
      <Sfx file="mouse_crisp_01.wav" atSec={cue.b6Click} volume={0.74} />
      <Sfx file="success_chime_01.wav" atSec={cue.b6Confirm + 0.08} volume={0.56} />

      {/* Act IV: Rolling AI Platforms */}
      <Sfx file="whoosh_wide_01.wav" atSec={cue.platformsStart} volume={0.4} />
      <Sfx file="theme_swatches_01.wav" atSec={cue.platformsStart + 0.25} volume={0.34} />

      {/* Act V: End Card */}
      <Sfx file="whoosh_wide_01.wav" atSec={cue.endStart} volume={0.38} />
      <Sfx file="logo_landing_01.wav" atSec={cue.endLand} volume={0.62} />
      <Sfx file="brand_signature_01.wav" atSec={cue.endLand + 0.7} volume={0.4} />
    </>
  );
}
