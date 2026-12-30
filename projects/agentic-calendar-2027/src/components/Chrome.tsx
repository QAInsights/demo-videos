import { BODY_FONT, cal, MONO_FONT, tc } from "../tokens";

export function IslandPill({ text }: { text: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "11px 26px",
        borderRadius: 999,
        backgroundColor: tc.ink,
        color: tc.paper,
        fontFamily: BODY_FONT,
        fontSize: 21,
        fontWeight: 700,
        letterSpacing: "-0.01em",
        border: `2px solid ${tc.ink}`,
        boxShadow: "0 10px 28px rgba(27, 26, 46, 0.22)",
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: 999,
          backgroundColor: tc.yellow,
          flexShrink: 0,
        }}
      />
      <span>{text}</span>
    </div>
  );
}

export function MonthStrip({
  activeKey,
  compact = false,
  reveal = 1,
}: {
  activeKey?: string;
  compact?: boolean;
  reveal?: number;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: compact ? 8 : 10,
        flexWrap: "nowrap",
      }}
    >
      {cal.months.map((m, idx) => {
        const active = m.key === activeKey;
        const p = Math.max(0, Math.min(1, (reveal - idx * 0.045) / 0.45));
        return (
          <div
            key={m.key}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: compact ? 6 : 8,
              padding: compact ? "6px 12px" : "8px 15px",
              borderRadius: 999,
              backgroundColor: active ? m.color : tc.surface,
              border: `2px solid ${tc.ink}`,
              boxShadow: active ? tc.shadowInk : tc.shadowInkSm,
              fontFamily: BODY_FONT,
              fontSize: compact ? 14 : 16,
              fontWeight: active ? 800 : 700,
              color: tc.ink,
              whiteSpace: "nowrap",
              opacity: p,
              transform: `translateY(${(1 - p) * 14}px)`,
            }}
          >
            <span
              style={{
                width: compact ? 8 : 10,
                height: compact ? 8 : 10,
                borderRadius: 999,
                backgroundColor: active ? tc.ink : m.color,
                border: active ? "none" : `1.5px solid ${tc.ink}`,
                flexShrink: 0,
              }}
            />
            <span>{m.short}</span>
          </div>
        );
      })}
    </div>
  );
}

export function AppChromeBar({ url = cal.url }: { url?: string }) {
  return (
    <div
      style={{
        height: 52,
        padding: "0 20px",
        backgroundColor: tc.surface,
        borderBottom: `2px solid ${tc.ink}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexShrink: 0,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
        {[tc.aprCoral, tc.augGold, tc.marAccent].map((dot) => (
          <span
            key={dot}
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              backgroundColor: dot,
              border: `1.5px solid ${tc.ink}`,
            }}
          />
        ))}
      </div>
      <div
        style={{
          padding: "5px 22px",
          borderRadius: 999,
          backgroundColor: tc.paper,
          border: `1.5px solid ${tc.line}`,
          fontFamily: MONO_FONT,
          fontSize: 14,
          fontWeight: 600,
          color: tc.muted,
        }}
      >
        {url}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            padding: "4px 12px",
            borderRadius: 999,
            backgroundColor: tc.yellow,
            border: `1.5px solid ${tc.ink}`,
            fontSize: 13,
            fontWeight: 800,
            color: tc.ink,
          }}
        >
          2027
        </span>
        <span style={{ fontSize: 13, fontWeight: 700, color: tc.ink }}>
          Subscribe
        </span>
      </div>
    </div>
  );
}
