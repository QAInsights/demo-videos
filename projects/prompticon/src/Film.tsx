import { loadFont } from "@remotion/fonts";
import {
  linearTiming,
  springTiming,
  TransitionSeries,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { flip } from "@remotion/transitions/flip";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import {
  AbsoluteFill,
  cancelRender,
  continueRender,
  delayRender,
  staticFile,
} from "remotion";
import { AudioScore } from "./AudioScore";
import {
  SceneLongPress,
  SceneOneClick,
  ScenePalette,
  SceneProfiles,
  SceneSmartQuiz,
  SceneTemplates,
} from "./ChatShowcase";
import { ColdOpen } from "./ColdOpen";
import { Launch } from "./Launch";
import { copy, cue, fonts, pt } from "./motion";
import { PunchCard } from "./PunchCard";
import { EndCardScene, PlatformsPrivacyScene } from "./Showcase";

const ready = delayRender("Load Prompticon studio fonts");
Promise.all([
  loadFont({
    family: fonts.headline,
    url: staticFile("fonts/CabinetGrotesk-Extrabold.woff2"),
  }),
  loadFont({
    family: fonts.text,
    url: staticFile("fonts/Switzer-Regular.woff2"),
  }),
  loadFont({
    family: fonts.textMedium,
    url: staticFile("fonts/Switzer-Medium.woff2"),
  }),
  loadFont({
    family: fonts.code,
    url: staticFile("fonts/CommitMono-Regular.otf"),
  }),
])
  .then(() => continueRender(ready))
  .catch(cancelRender);

const { scenes: S, transitions: T } = cue;

export function Film() {
  return (
    <AbsoluteFill
      style={{
        fontFamily: fonts.text,
        background: pt.obsidian,
        overflow: "hidden",
      }}
    >
      <AudioScore />

      <TransitionSeries>
        {/* 1. Cold Open */}
        <TransitionSeries.Sequence durationInFrames={S.coldOpen}>
          <ColdOpen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: T.t1 })}
        />

        {/* 2. Title Drop */}
        <TransitionSeries.Sequence durationInFrames={S.launch}>
          <Launch />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ durationInFrames: T.t2, config: { damping: 200 } })}
        />

        {/* 3. Punch Card + One-Click Reply */}
        <TransitionSeries.Sequence durationInFrames={S.punch1}>
          <PunchCard
            index="01"
            eyebrow="Instant Reply"
            text={copy.punchCards[0]}
            variant="lime"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: T.t3 })}
        />
        <TransitionSeries.Sequence durationInFrames={S.oneClick}>
          <SceneOneClick />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ durationInFrames: T.t4, config: { damping: 200 } })}
        />

        {/* 4. Punch Card + Long-Press 450ms */}
        <TransitionSeries.Sequence durationInFrames={S.punch2}>
          <PunchCard
            index="02"
            eyebrow="Long-Press"
            text={copy.punchCards[1]}
            variant="dark"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T.t5 })}
        />
        <TransitionSeries.Sequence durationInFrames={S.longPress}>
          <SceneLongPress />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({ durationInFrames: T.t6, config: { damping: 200 } })}
        />

        {/* 5. Punch Card + Profiles Feature (NEW!) */}
        <TransitionSeries.Sequence durationInFrames={S.punch3}>
          <PunchCard
            index="03"
            eyebrow="Curated Packs"
            text={copy.punchCards[2]}
            variant="lime"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: T.t7 })}
        />
        <TransitionSeries.Sequence durationInFrames={S.profiles}>
          <SceneProfiles />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={springTiming({ durationInFrames: T.t8, config: { damping: 200 } })}
        />

        {/* 6. Punch Card + Template Variables */}
        <TransitionSeries.Sequence durationInFrames={S.punch4}>
          <PunchCard
            index="04"
            eyebrow="Templates"
            text={copy.punchCards[3]}
            variant="dark"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: T.t9 })}
        />
        <TransitionSeries.Sequence durationInFrames={S.templates}>
          <SceneTemplates />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ durationInFrames: T.t10, config: { damping: 200 } })}
        />

        {/* 7. Punch Card + Keyboard Palette */}
        <TransitionSeries.Sequence durationInFrames={S.punch5}>
          <PunchCard
            index="05"
            eyebrow="Command Palette"
            text={copy.punchCards[4]}
            variant="lime"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={flip({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: T.t11 })}
        />
        <TransitionSeries.Sequence durationInFrames={S.palette}>
          <ScenePalette />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({ durationInFrames: T.t12, config: { damping: 200 } })}
        />

        {/* 8. Punch Card + Smart Detection Quiz */}
        <TransitionSeries.Sequence durationInFrames={S.punch6}>
          <PunchCard
            index="06"
            eyebrow="Smart Detection"
            text={copy.punchCards[5]}
            variant="dark"
          />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: T.t13 })}
        />
        <TransitionSeries.Sequence durationInFrames={S.smartQuiz}>
          <SceneSmartQuiz />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ durationInFrames: T.t14, config: { damping: 200 } })}
        />

        {/* 9. Dual-Row Rolling AI Provider SVG Marquee + Privacy Strip */}
        <TransitionSeries.Sequence durationInFrames={S.platforms}>
          <PlatformsPrivacyScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: T.t15 })}
        />

        {/* 10. End Card (Add to Chrome + Add to Firefox) */}
        <TransitionSeries.Sequence durationInFrames={S.endCard}>
          <EndCardScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
}
