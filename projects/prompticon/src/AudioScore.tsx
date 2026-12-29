import { Audio, Sequence, staticFile } from "remotion";
import { cue } from "./motion";

const { scenes: S, transitions: T, durationFrames: TOTAL } = cue;

// Compute exact global start frame of every TransitionSeries scene
const startCold = 0;
const startLaunch = startCold + S.coldOpen - T.t1;
const startP1 = startLaunch + S.launch - T.t2;
const startOneClick = startP1 + S.punch1 - T.t3;
const startP2 = startOneClick + S.oneClick - T.t4;
const startLongPress = startP2 + S.punch2 - T.t5;
const startP3 = startLongPress + S.longPress - T.t6;
const startProfiles = startP3 + S.punch3 - T.t7;
const startP4 = startProfiles + S.profiles - T.t8;
const startTemplates = startP4 + S.punch4 - T.t9;
const startP5 = startTemplates + S.templates - T.t10;
const startPalette = startP5 + S.punch5 - T.t11;
const startP6 = startPalette + S.palette - T.t12;
const startSmartQuiz = startP6 + S.punch6 - T.t13;
const startPlatforms = startSmartQuiz + S.smartQuiz - T.t14;
const startEndCard = startPlatforms + S.platforms - T.t15;

function Sfx({
  file,
  atFrame,
  volume = 0.55,
}: {
  file: string;
  atFrame: number;
  volume?: number;
}) {
  return (
    <Sequence from={Math.max(0, Math.round(atFrame))}>
      <Audio src={staticFile(`sfx/${file}`)} volume={volume} />
    </Sequence>
  );
}

/**
 * Full 50.33s vibrant V2 score driven by our custom 126 BPM electronic-pop
 * launch track (public/music_energetic.wav) + exact frame-synced UI foley
 * locked mathematically to TransitionSeries scene start offsets.
 */
export function AudioScore() {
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
      {/* Continuous 126 BPM vibrant energetic launch track */}
      <Audio
        src={staticFile("music_energetic.wav")}
        volume={(f) => {
          const fadeIn = Math.min(1, f / 12);
          const fadeOut = Math.min(1, Math.max(0, (TOTAL - f) / 60));
          // Gently duck under the final logo landing chime
          const duckEnd = f >= startEndCard - 6 && f <= startEndCard + 135 ? 0.58 : 1.0;
          return 0.54 * fadeIn * fadeOut * duckEnd;
        }}
      />

      {/* Cold Open (typing loop -> suction riser -> beat drop) */}
      <Sfx file="ui_pop_01.wav" atFrame={18} volume={0.38} />
      <Sfx file="ui_pop_01.wav" atFrame={38} volume={0.4} />
      <Sfx file="typing_burst_01.wav" atFrame={52} volume={0.28} />
      <Sfx file="ui_pop_01.wav" atFrame={58} volume={0.42} />
      <Sfx file="ui_pop_01.wav" atFrame={78} volume={0.44} />
      <Sfx file="ui_pop_01.wav" atFrame={98} volume={0.5} />
      <Sfx file="build_suction_01.wav" atFrame={startLaunch - 46} volume={0.58} />

      {/* Title Drop */}
      <Sfx file="whoosh_wide_01.wav" atFrame={startLaunch - 6} volume={0.5} />
      <Sfx file="impact_hit_01.wav" atFrame={startLaunch + 2} volume={0.62} />
      <Sfx file="magic_shimmer_01.wav" atFrame={startLaunch + 32} volume={0.38} />

      {/* Punch 1 + Scene 1: One-Click Reply */}
      <Sfx file="impact_thud_01.wav" atFrame={startP1} volume={0.48} />
      <Sfx file="whoosh_short_01.wav" atFrame={startOneClick + 48} volume={0.36} />
      <Sfx file="whoosh_flight_01.wav" atFrame={startOneClick + 86} volume={0.38} />
      <Sfx file="mouse_crisp_01.wav" atFrame={startOneClick + 142} volume={0.82} />
      <Sfx file="ui_response_01.wav" atFrame={startOneClick + 196} volume={0.52} />

      {/* Punch 2 + Scene 2: Long-Press 450 ms */}
      <Sfx file="impact_thud_01.wav" atFrame={startP2} volume={0.48} />
      <Sfx file="whoosh_short_01.wav" atFrame={startLongPress + 38} volume={0.34} />
      <Sfx file="build_short_01.wav" atFrame={startLongPress + 104} volume={0.52} />
      <Sfx file="magic_sparkle_01.wav" atFrame={startLongPress + 134} volume={0.58} />
      <Sfx file="ui_pop_01.wav" atFrame={startLongPress + 242} volume={0.38} />
      <Sfx file="ui_pop_01.wav" atFrame={startLongPress + 258} volume={0.38} />
      <Sfx file="ui_pop_01.wav" atFrame={startLongPress + 274} volume={0.38} />

      {/* Punch 3 + Scene 3: NEW Profiles Live Switcher */}
      <Sfx file="impact_thud_01.wav" atFrame={startP3} volume={0.5} />
      <Sfx file="whoosh_short_01.wav" atFrame={startProfiles + 40} volume={0.34} />
      <Sfx file="ui_slide_01.wav" atFrame={startProfiles + 84} volume={0.52} />
      <Sfx file="ui_pop_01.wav" atFrame={startProfiles + 84} volume={0.46} />
      <Sfx file="ui_slide_01.wav" atFrame={startProfiles + 152} volume={0.52} />
      <Sfx file="ui_pop_01.wav" atFrame={startProfiles + 152} volume={0.46} />
      <Sfx file="ui_slide_01.wav" atFrame={startProfiles + 218} volume={0.52} />
      <Sfx file="magic_shimmer_01.wav" atFrame={startProfiles + 266} volume={0.42} />

      {/* Punch 4 + Scene 4: Template Variables */}
      <Sfx file="impact_thud_01.wav" atFrame={startP4} volume={0.48} />
      <Sfx file="mouse_crisp_01.wav" atFrame={startTemplates + 46} volume={0.7} />
      <Sfx file="ui_slide_01.wav" atFrame={startTemplates + 58} volume={0.46} />
      {[88, 100, 114, 126, 138, 164, 178, 192, 206].map((off, i) => (
        <Sfx
          key={`tmpl-${off}`}
          file={i % 3 === 0 ? "key_marimba_01.wav" : softKeys[i % softKeys.length]}
          atFrame={startTemplates + off}
          volume={i % 3 === 0 ? 0.24 : 0.28}
        />
      ))}
      <Sfx file="key_enter_01.wav" atFrame={startTemplates + 248} volume={0.62} />
      <Sfx file="magic_shimmer_01.wav" atFrame={startTemplates + 284} volume={0.38} />

      {/* Punch 5 + Scene 5: Alt + P Palette */}
      <Sfx file="impact_thud_01.wav" atFrame={startP5} volume={0.48} />
      <Sfx file="key_enter_01.wav" atFrame={startPalette + 46} volume={0.6} />
      <Sfx file="ui_peek_01.wav" atFrame={startPalette + 60} volume={0.52} />
      <Sfx file="key_soft_01.wav" atFrame={startPalette + 92} volume={0.36} />
      <Sfx file="key_soft_02.wav" atFrame={startPalette + 108} volume={0.36} />
      <Sfx file="key_soft_03.wav" atFrame={startPalette + 124} volume={0.36} />
      <Sfx file="key_soft_04.wav" atFrame={startPalette + 140} volume={0.36} />
      <Sfx file="key_enter_01.wav" atFrame={startPalette + 210} volume={0.64} />

      {/* Punch 6 + Scene 6: Smart Detection Quiz */}
      <Sfx file="impact_thud_01.wav" atFrame={startP6} volume={0.48} />
      <Sfx file="magic_shimmer_01.wav" atFrame={startSmartQuiz + 42} volume={0.48} />
      <Sfx file="whoosh_flight_01.wav" atFrame={startSmartQuiz + 96} volume={0.42} />
      <Sfx file="mouse_crisp_01.wav" atFrame={startSmartQuiz + 154} volume={0.82} />
      <Sfx file="success_chime_01.wav" atFrame={startSmartQuiz + 208} volume={0.68} />

      {/* Dual-row AI SVG Marquee */}
      <Sfx file="whoosh_wide_01.wav" atFrame={startPlatforms - 6} volume={0.5} />
      <Sfx file="theme_swatches_01.wav" atFrame={startPlatforms + 14} volume={0.42} />

      {/* End Card */}
      <Sfx file="whoosh_wide_01.wav" atFrame={startEndCard - 8} volume={0.48} />
      <Sfx file="logo_landing_01.wav" atFrame={startEndCard + 10} volume={0.72} />
      <Sfx file="brand_signature_01.wav" atFrame={startEndCard + 52} volume={0.46} />
    </>
  );
}
