import { Img, staticFile } from "remotion";
import { BotBadge } from "../BotCrew";
import { BODY_FONT, cal, HEADING_FONT, MONO_FONT, tc } from "../tokens";

const JAN_DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
const SOLID_CREAM_DAYS = new Set([4, 5, 14, 15, 22, 23, 27, 29]);
const BLUE_DAYS = new Set([6, 7, 8, 9, 20, 21]);

function SpiralRings() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        width: 720,
        position: "relative",
        zIndex: 6,
        marginBottom: -22,
        paddingLeft: 18,
        paddingRight: 18,
      }}
    >
      {Array.from({ length: 14 }, (_, idx) => (
        <div
          key={idx}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Double-wire metallic ring */}
          <div style={{ display: "flex", gap: 3 }}>
            <div
              style={{
                width: 9,
                height: 46,
                borderRadius: 999,
                background:
                  "linear-gradient(90deg, #4B4F5A 0%, #FFFFFF 42%, #8C92A0 78%, #2E323B 100%)",
                border: "1.5px solid #15182B",
                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.25)",
              }}
            />
            <div
              style={{
                width: 7,
                height: 42,
                marginTop: 2,
                borderRadius: 999,
                background:
                  "linear-gradient(90deg, #5C616E 0%, #ECEEF2 48%, #777D8A 100%)",
                border: "1.2px solid #15182B",
              }}
            />
          </div>
          {/* Punched oval slot */}
          <div
            style={{
              width: 18,
              height: 10,
              marginTop: -6,
              borderRadius: 999,
              backgroundColor: "#15182B",
            }}
          />
        </div>
      ))}
    </div>
  );
}

function CoverPage() {
  const crewIndices = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 2, 5, 0];
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#FBF7EE",
        padding: "38px 42px 26px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top half: Title + 3x5 bot crew */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
              color: tc.ink,
            }}
          >
            <div>Agentic</div>
            <div>Calendar 2027</div>
          </div>
          <div
            style={{
              width: 106,
              height: 8,
              borderRadius: 999,
              backgroundColor: tc.yellow,
            }}
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 10,
            paddingTop: 4,
          }}
        >
          {crewIndices.map((idx, pos) => (
            <BotBadge key={pos} index={idx} size={42} />
          ))}
        </div>
      </div>

      {/* Bottom half: 4x3 12-month theme grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 10,
          marginTop: 18,
        }}
      >
        {cal.months.map((m) => (
          <div
            key={m.key}
            style={{
              borderRadius: 10,
              backgroundColor: tc.surface,
              border: `1.6px solid ${tc.ink}`,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ height: 6, backgroundColor: m.color }} />
            <div style={{ padding: "6px 9px 7px" }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: tc.ink, lineHeight: 1.15 }}>
                {m.name}
              </div>
              <div style={{ fontSize: 10.5, fontWeight: 600, color: tc.muted, lineHeight: 1.2, marginTop: 1 }}>
                {m.theme}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Corner curl cue */}
      <svg width="46" height="46" viewBox="0 0 46 46" style={{ position: "absolute", right: 0, bottom: 0 }}>
        <polygon points="46,0 46,46 0,46" fill="#E8DCC6" />
        <polygon points="46,0 14,32 0,46" fill="#FFFDF8" stroke="#C8B99D" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function JanuaryPage() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#FBF7EE",
        padding: "36px 44px 28px",
        display: "flex",
        alignItems: "stretch",
        justifyContent: "space-between",
        gap: 32,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Left column: Giant 1 / Friday / blue accent underline */}
      <div
        style={{
          width: 210,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 186,
            fontWeight: 800,
            lineHeight: 0.86,
            letterSpacing: "-0.05em",
            color: "#15182B",
          }}
        >
          {cal.tabletop.dateBig}
        </div>
        <div
          style={{
            fontFamily: HEADING_FONT,
            fontSize: 44,
            fontWeight: 800,
            color: "#15182B",
            letterSpacing: "-0.03em",
            marginTop: 8,
          }}
        >
          {cal.tabletop.dayName}
        </div>
        <div
          style={{
            width: 112,
            height: 8,
            borderRadius: 999,
            backgroundColor: tc.janBlue,
            marginTop: 18,
          }}
        />
      </div>

      {/* Right column: < January 2027 > + tactile rounded date tiles */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 18,
            paddingLeft: 8,
            paddingRight: 8,
          }}
        >
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              backgroundColor: tc.surface,
              border: `1.8px solid ${tc.line}`,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              color: tc.muted,
              fontWeight: 700,
            }}
          >
            ‹
          </span>
          <span
            style={{
              fontFamily: HEADING_FONT,
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#15182B",
            }}
          >
            {cal.tabletop.monthYear}
          </span>
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              backgroundColor: tc.surface,
              border: `1.8px solid ${tc.ink}`,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              color: tc.ink,
              fontWeight: 800,
            }}
          >
            ›
          </span>
        </div>

        {/* Day labels */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7, 1fr)",
            gap: 8,
            marginBottom: 10,
          }}
        >
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div
              key={d}
              style={{
                textAlign: "center",
                fontFamily: BODY_FONT,
                fontSize: 14,
                fontWeight: 700,
                color: tc.muted,
              }}
            >
              {d}
            </div>
          ))}
        </div>

        {/* Date tile grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8 }}>
          {[null, null, null, null, null, ...JAN_DAYS].map((day, idx) => {
            if (day === null) return <div key={`empty-${idx}`} />;
            const isToday = day === 1;
            const isBlue = BLUE_DAYS.has(day);
            const isSolidCream = SOLID_CREAM_DAYS.has(day);

            return (
              <div
                key={day}
                style={{
                  height: 46,
                  borderRadius: 12,
                  backgroundColor: isToday
                    ? "#15182B"
                    : isBlue
                      ? "#C6D9F5"
                      : isSolidCream
                        ? "#FFFFFF"
                        : "#F3EBD9",
                  color: isToday ? "#FFFFFF" : "#15182B",
                  border:
                    isToday || isBlue || isSolidCream
                      ? "2px solid #15182B"
                      : "1.5px dashed #D8CCB4",
                  boxShadow: isBlue || isSolidCream ? "0 2px 0 #15182B" : "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: BODY_FONT,
                  fontSize: 21,
                  fontWeight: isToday || isBlue || isSolidCream ? 800 : 600,
                }}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle corner curl cue bottom-right */}
      <svg width="44" height="44" viewBox="0 0 44 44" style={{ position: "absolute", right: 0, bottom: 0 }}>
        <polygon points="44,0 44,44 0,44" fill="#E8DCC6" />
        <polygon points="44,0 13,31 0,44" fill="#FFFDF8" stroke="#C8B99D" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

interface TabletopBrowserFrameProps {
  /** 0 = Cover page, 1 = January 2027 page. Smooth flat vertical wipe in between. */
  flipProgress?: number;
  noteText?: string;
  showCaret?: boolean;
  cameraScale?: number;
  cameraOffsetX?: number;
  cameraOffsetY?: number;
}

/**
 * Photorealistic sunlit oak desk Table Top scene matching the live site,
 * with 100% flat live UI text (zero CSS 3D perspective/rotateX/rotateY).
 */
export function TabletopBrowserFrame({
  flipProgress = 1,
  noteText = cal.tabletop.noteBody,
  showCaret = false,
  cameraScale = 1,
  cameraOffsetX = 0,
  cameraOffsetY = 0,
}: TabletopBrowserFrameProps) {
  const clampedFlip = Math.max(0, Math.min(1, flipProgress));
  const coverClipBottom = clampedFlip * 100;

  return (
    <div
      style={{
        width: 1640,
        height: 826,
        borderRadius: 28,
        border: `3px solid ${tc.ink}`,
        boxShadow: tc.shadowCard,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        backgroundColor: tc.paper,
      }}
    >
      {/* Authentic Cream Top Navigation Bar */}
      <div
        style={{
          height: 64,
          padding: "0 24px",
          backgroundColor: "#FAF3E4",
          borderBottom: `2px solid ${tc.line}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontFamily: HEADING_FONT, fontSize: 20, fontWeight: 800, color: tc.ink }}>
            {cal.brand}
          </span>
          <span style={{ width: 1.5, height: 22, backgroundColor: tc.line }} />
          <span style={{ fontSize: 16, fontWeight: 600, color: tc.ink }}>
            {cal.name}
          </span>
        </div>

        {/* Center view pill group */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            padding: "4px 6px",
            borderRadius: 999,
            backgroundColor: tc.surface,
            border: `2px solid ${tc.line}`,
          }}
        >
          {["Day", "Week", "Month", "Year", "Schedule", "Table top"].map((tab) => {
            const active = tab === "Table top";
            return (
              <span
                key={tab}
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: active ? tc.yellow : "transparent",
                  border: active ? `2px solid ${tc.ink}` : "2px solid transparent",
                  fontSize: 14,
                  fontWeight: active ? 800 : 700,
                  color: tc.ink,
                }}
              >
                {tab}
              </span>
            );
          })}
        </div>

        {/* Right controls */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {cal.tabletop.topControls.map((ctrl, idx) => (
            <span
              key={ctrl}
              style={{
                padding: "7px 15px",
                borderRadius: 999,
                backgroundColor: idx === 2 ? tc.yellow : tc.surface,
                border: `1.8px solid ${idx === 2 ? tc.ink : tc.line}`,
                fontSize: 14,
                fontWeight: 700,
                color: tc.ink,
              }}
            >
              {ctrl}
            </span>
          ))}
        </div>
      </div>

      {/* Sunlit Photorealistic Oak Desk Viewport */}
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `translate(${cameraOffsetX}px, ${cameraOffsetY}px) scale(${cameraScale})`,
            transformOrigin: "50% 48%",
          }}
        >
          <Img
            src={staticFile("tabletop-desk.jpg")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />

          {/* Subtle warm lighting vignette for crisp legibility */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(255,250,240,0.06) 0%, rgba(25,18,10,0.08) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Left / Right subtle page arrows */}
          <div
            style={{
              position: "absolute",
              left: 34,
              top: "44%",
              width: 48,
              height: 48,
              borderRadius: 999,
              backgroundColor: "rgba(255, 255, 255, 0.86)",
              border: "1.5px solid rgba(27,26,46,0.14)",
              boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              color: tc.ink,
            }}
          >
            ‹
          </div>
          <div
            style={{
              position: "absolute",
              right: 468,
              top: "44%",
              width: 48,
              height: 48,
              borderRadius: 999,
              backgroundColor: "rgba(255, 255, 255, 0.86)",
              border: "1.5px solid rgba(27,26,46,0.14)",
              boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              color: tc.ink,
            }}
          >
            ›
          </div>

          {/* Centerpiece: Flat Spiral Easel Calendar Stand (shifted slightly left to balance sticky note) */}
          <div
            style={{
              position: "absolute",
              left: 268,
              top: 66,
              width: 816,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Soft multi-layer realistic desk cast shadow */}
            <div
              style={{
                position: "absolute",
                left: 28,
                right: -38,
                bottom: -24,
                height: 62,
                borderRadius: "50%",
                background:
                  "radial-gradient(ellipse at center, rgba(24,18,12,0.44) 0%, rgba(24,18,12,0.18) 52%, transparent 78%)",
                filter: "blur(6px)",
              }}
            />

            {/* Right-side 2D navy easel A-frame wedge (gives physical stand depth while keeping text 100% flat) */}
            <svg
              width="58"
              height="488"
              viewBox="0 0 58 488"
              style={{ position: "absolute", right: -44, top: 26, zIndex: 1 }}
            >
              <polygon points="0,0 56,468 0,486" fill="#0F1222" />
              <polygon points="0,0 14,478 0,486" fill="#232844" />
            </svg>

            <SpiralRings />

            {/* Navy easel face & bottom lip */}
            <div
              style={{
                width: 816,
                backgroundColor: "#15182B",
                borderRadius: "14px 14px 16px 16px",
                padding: "0 0 42px 0",
                boxShadow: "0 22px 44px rgba(15, 18, 34, 0.34)",
                position: "relative",
                zIndex: 3,
                overflow: "hidden",
              }}
            >
              {/* Flat page viewport */}
              <div
                style={{
                  width: "100%",
                  height: 446,
                  position: "relative",
                  overflow: "hidden",
                  borderBottom: "2px solid #0B0D18",
                }}
              >
                {/* Underneath: January 2027 */}
                <JanuaryPage />

                {/* Top flipping Cover sheet using crisp flat vertical clip-path wipe */}
                {clampedFlip < 0.999 && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      clipPath: `inset(0 0 ${coverClipBottom}% 0)`,
                    }}
                  >
                    <CoverPage />
                  </div>
                )}

                {/* Soft moving page-curl shadow band during flip */}
                {clampedFlip > 0.01 && clampedFlip < 0.99 && (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: `${100 - coverClipBottom}%`,
                      height: 36,
                      transform: "translateY(-50%)",
                      background:
                        "linear-gradient(180deg, rgba(255,252,244,0.92) 0%, rgba(21,24,43,0.22) 60%, transparent 100%)",
                      pointerEvents: "none",
                    }}
                  />
                )}
              </div>

              {/* Navy easel bottom lip brand stamp */}
              <div
                style={{
                  position: "absolute",
                  bottom: 9,
                  left: 0,
                  right: 0,
                  textAlign: "center",
                  fontFamily: MONO_FONT,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: "#F6EFE0",
                }}
              >
                {cal.brand}
              </div>
            </div>
          </div>

          {/* Right: Taped Yellow Sticky Note (flat 0deg for razor-sharp text) */}
          <div
            style={{
              position: "absolute",
              right: 158,
              top: 196,
              width: 280,
              minHeight: 276,
              backgroundColor: "#FFF39A",
              backgroundImage:
                "repeating-linear-gradient(180deg, transparent 0px, transparent 36px, rgba(27,26,46,0.08) 37px)",
              boxShadow: "0 18px 34px rgba(27, 26, 46, 0.24), 0 3px 8px rgba(27, 26, 46, 0.14)",
              padding: "32px 24px 28px",
              borderRadius: 4,
              border: "1px solid rgba(27, 26, 46, 0.14)",
            }}
          >
            {/* Translucent masking tape strip */}
            <div
              style={{
                position: "absolute",
                top: -15,
                left: "50%",
                transform: "translateX(-50%)",
                width: 96,
                height: 28,
                backgroundColor: "rgba(255, 255, 255, 0.56)",
                border: "1px solid rgba(255, 255, 255, 0.72)",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.08)",
              }}
            />
            <div
              style={{
                fontFamily: HEADING_FONT,
                fontSize: 20,
                fontWeight: 800,
                color: "#15182B",
              }}
            >
              ✎ Notes &amp; to-dos
            </div>
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: 13,
                fontWeight: 600,
                color: "#5C5840",
                marginTop: 4,
                paddingBottom: 14,
              }}
            >
              Jan 1, 2027
            </div>
            <div
              style={{
                fontFamily: HEADING_FONT,
                fontSize: 26,
                fontWeight: 700,
                lineHeight: 1.4,
                color: "#1B1A2E",
                marginTop: 4,
              }}
            >
              {noteText}
              {showCaret && (
                <span
                  style={{
                    display: "inline-block",
                    width: 2.5,
                    height: 24,
                    backgroundColor: "#1B1A2E",
                    marginLeft: 3,
                    verticalAlign: "middle",
                  }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Bottom floating pill + hint */}
          <div
            style={{
              position: "absolute",
              bottom: 24,
              left: 348,
              width: 660,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "9px 14px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.96)",
                boxShadow: "0 14px 32px rgba(27, 26, 46, 0.22)",
                border: "1.5px solid rgba(27, 26, 46, 0.12)",
              }}
            >
              {cal.tabletop.bottomControls.map((ctrl, idx) => (
                <span
                  key={ctrl}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 999,
                    backgroundColor: idx === 0 ? "#F3EDE0" : "transparent",
                    borderRight: idx < 3 ? "1px solid #E5DAC4" : "none",
                    fontSize: 15,
                    fontWeight: 700,
                    color: tc.ink,
                    whiteSpace: "nowrap",
                  }}
                >
                  {ctrl}
                </span>
              ))}
            </div>
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 14,
                fontWeight: 700,
                color: "#2E251A",
                backgroundColor: "rgba(251, 244, 230, 0.86)",
                padding: "4px 16px",
                borderRadius: 999,
              }}
            >
              {cal.tabletop.hint}
            </div>
          </div>
      </div>
    </div>
  );
}
