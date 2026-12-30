import { AppChromeBar, IslandPill } from "../components/Chrome";
import { TimelinePanel, TopicsPanel } from "../components/ExploreView";
import { FlatPointer } from "../FlatPointer";
import { clickPress, cue, progress, track } from "../motion";
import { PaperCanvas } from "../PaperCanvas";
import { cal, HEADING_FONT, MONO_FONT, tc } from "../tokens";

export function ExploreScene({ t }: { t: number }) {
  const inP = progress(t, cue.exploreStart, 0.34);
  const outP = progress(t, cue.exploreEnd - 0.34, 0.34);
  const opacity = inP * (1 - outP);

  const tabSwitch = progress(t, cue.exploreTopicsClick, 0.38);
  const isTopics = t >= cue.exploreTopicsClick;

  // Scrubber glides smoothly across 2018..2027 during Timeline half
  const scrubP = progress(t, cue.exploreStart + 0.35, 2.3);
  const calloutOp = progress(t, cue.exploreStart + 1.85, 0.38);

  // Topics stacked bars grow upward smoothly after clicking Topics
  const barsP = progress(t, cue.exploreTopicsClick + 0.14, 1.45);

  const [px, py] = track(t, [
    [cue.exploreStart + 1.6, 1180, 420],
    [cue.exploreTopicsClick - 0.05, 480, 96],
    [cue.exploreTopicsClick + 0.4, 480, 96],
    [cue.exploreTopicsClick + 1.0, 900, 400],
  ]);
  const pointerOp =
    progress(t, cue.exploreStart + 1.6, 0.25) *
    (1 - progress(t, cue.exploreTopicsClick + 0.75, 0.25));
  const pointerPressed = clickPress(t, cue.exploreTopicsClick, 0.14);

  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      <PaperCanvas wash="rgba(245, 200, 66, 0.25)">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            gap: 22,
          }}
        >
          <IslandPill text={cal.headlines.explorePill} />

          <div
            style={{
              width: 1620,
              height: 830,
              borderRadius: 26,
              backgroundColor: tc.paper,
              border: `3px solid ${tc.ink}`,
              boxShadow: tc.shadowCard,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              position: "relative",
            }}
          >
            <AppChromeBar />

            <div
              style={{
                flex: 1,
                padding: "20px 28px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              {/* Explore header + tabs (Map removed) */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <span style={{ fontFamily: HEADING_FONT, fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em" }}>
                    Explore 2027
                  </span>
                  <div style={{ display: "flex", gap: 8 }}>
                    {cal.explore.tabs.map((tab) => {
                      const active = isTopics ? tab === "Topics" : tab === "Timeline";
                      return (
                        <span
                          key={tab}
                          style={{
                            padding: "7px 18px",
                            borderRadius: 999,
                            backgroundColor: active ? tc.ink : tc.surface,
                            color: active ? tc.paper : tc.ink,
                            border: `2px solid ${tc.ink}`,
                            fontSize: 15,
                            fontWeight: 700,
                          }}
                        >
                          {tab}
                        </span>
                      );
                    })}
                  </div>
                </div>
                <span style={{ fontFamily: MONO_FONT, fontSize: 14, fontWeight: 700, color: tc.muted }}>
                  {cal.stats.entries} entries · 6 labs · 12 months
                </span>
              </div>

              {/* Crossfading full-height Timeline vs Topics view */}
              <div style={{ flex: 1, position: "relative", display: "flex" }}>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    opacity: 1 - tabSwitch,
                    transform: `translateY(${-tabSwitch * 16}px)`,
                  }}
                >
                  <TimelinePanel scrubberProgress={scrubP} highlightOpacity={calloutOp} />
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    opacity: tabSwitch,
                    transform: `translateY(${(1 - tabSwitch) * 18}px)`,
                  }}
                >
                  <TopicsPanel barProgress={barsP} />
                </div>
              </div>
            </div>

            <FlatPointer x={px} y={py} pressed={pointerPressed} opacity={pointerOp} />
          </div>
        </div>
      </PaperCanvas>
    </div>
  );
}
