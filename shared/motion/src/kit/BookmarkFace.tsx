import { tokens } from "../tokens";

const truncate = {
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

export function BookmarkFace({
  title,
  url,
  color,
  saved = 1,
  fontFamily,
  fit = false,
}: {
  title: string;
  url: string;
  color: string;
  saved?: number;
  fontFamily: string;
  fit?: boolean;
}) {
  const style = tokens.bookmark;
  const ellipsis = fit ? truncate : undefined;
  const pop = Math.sin(Math.PI * saved);
  return (
    <div
      style={{
        width: style.width,
        color: style.ink,
        height: style.height,
        borderRadius: style.radius,
        background: style.background,
        boxShadow: style.shadow,
        display: "flex",
        alignItems: "center",
        gap: style.gap,
        paddingLeft: style.pad,
        fontFamily,
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: style.iconWidth,
          height: 94,
          scale: 1 + pop * 0.21,
          filter: "drop-shadow(0 6px 7px " + color + "42)",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 14,
            background: style.sheen + "," + color,
            clipPath: "polygon(0 0,100% 0,100% 100%,50% 75%,0 100%)",
            opacity: 0.18 + 0.82 * saved,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 22,
            top: 24,
            width: 32,
            height: 18,
            borderLeft: "7px solid white",
            borderBottom: "7px solid white",
            rotate: "-45deg",
            opacity: saved,
          }}
        />
      </div>
      <div style={fit ? { minWidth: 0, paddingRight: style.gap } : undefined}>
        <div
          style={{
            ...ellipsis,
            fontWeight: 680,
            fontSize: style.titleSize,
            letterSpacing: -1.8,
          }}
        >
          {title}
        </div>
        <div
          style={{
            ...ellipsis,
            fontWeight: 450,
            fontSize: style.urlSize,
            color: style.muted,
            marginTop: 5,
          }}
        >
          {url}
        </div>
      </div>
    </div>
  );
}
