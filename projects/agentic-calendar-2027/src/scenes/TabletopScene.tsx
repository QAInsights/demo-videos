import { IslandPill } from "../components/Chrome";
import { TabletopBrowserFrame } from "../components/TabletopView";
import { FlatPointer } from "../FlatPointer";
import { clickPress, cue, progress, track } from "../motion";
import { PaperCanvas } from "../PaperCanvas";
import { cal } from "../tokens";

export function TabletopScene({ t }: { t: number }) {
  const inP = progress(t, cue.tableStart, 0.36);
  const outP = progress(t, cue.tableEnd - 0.34, 0.34);
  const opacity = inP * (1 - outP);

  const flipP = progress(t, cue.tableFlipStart, cue.tableFlipEnd - cue.tableFlipStart);

  // Sticky note types out after flip reveals January 2027
  const fullNote = cal.tabletop.noteBody;
  const typedLen =
    t < cue.tableNoteTypeStart
      ? 0
      : Math.min(fullNote.length, Math.floor((t - cue.tableNoteTypeStart) / 0.085) + 1);
  const noteText = t < cue.tableNoteTypeStart ? "Jot something down..." : fullNote.slice(0, typedLen);
  const showCaret = t >= cue.tableNoteTypeStart && Math.floor(t * 2.4) % 2 === 0;

  // Gentle flat zoom (no 3D CSS transforms!) focusing toward calendar + sticky note
  const zoomP = progress(t, cue.tableFlipEnd + 0.15, 2.2);
  const camScale = 1 + 0.05 * zoomP;
  const camX = -14 * zoomP;
  const camY = 0;

  // Pointer lifts bottom-right corner to flip Cover -> January 2027
  const [px, py] = track(t, [
    [cue.tableFlipStart - 0.7, 1260, 740],
    [cue.tableFlipStart - 0.05, 1185, 650],
    [cue.tableFlipEnd - 0.1, 1080, 290],
    [cue.tableFlipEnd + 0.3, 1340, 420],
  ]);
  const pointerOp =
    progress(t, cue.tableFlipStart - 0.7, 0.25) *
    (1 - progress(t, cue.tableFlipEnd + 0.15, 0.25));
  const pressed = clickPress(t, cue.tableFlipStart, cue.tableFlipEnd - cue.tableFlipStart - 0.1);

  return (
    <div style={{ position: "absolute", inset: 0, opacity }}>
      <PaperCanvas wash="rgba(227, 193, 147, 0.34)">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            gap: 22,
            position: "relative",
          }}
        >
          <div style={{ opacity: progress(t, cue.tableStart + 0.08, 0.35) }}>
            <IslandPill text={cal.headlines.tabletopPill} />
          </div>

          <div
            style={{
              opacity: progress(t, cue.tableStart + 0.14, 0.42),
              transform: `translateY(${(1 - progress(t, cue.tableStart + 0.14, 0.42)) * 24}px)`,
              position: "relative",
            }}
          >
            <TabletopBrowserFrame
              flipProgress={flipP}
              noteText={noteText}
              showCaret={showCaret}
              cameraScale={camScale}
              cameraOffsetX={camX}
              cameraOffsetY={camY}
            />
          </div>

          <FlatPointer x={px} y={py} pressed={pressed} opacity={pointerOp} />
        </div>
      </PaperCanvas>
    </div>
  );
}
