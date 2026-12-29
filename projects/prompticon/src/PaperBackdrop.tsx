import { AbsoluteFill, Img, staticFile } from "remotion";

/**
 * Shared silky pastel paper backdrop inspired by Feather Wand's paper.jpg.
 * Layered cleanly over pure alabaster white with subtle luminous drift.
 */
export function PaperBackdrop({
  opacity = 0.72,
  scale = 1.02,
}: {
  opacity?: number;
  scale?: number;
}) {
  return (
    <AbsoluteFill style={{ background: "#ffffff", overflow: "hidden" }}>
      <Img
        src={staticFile("paper.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity,
          transform: `scale(${scale})`,
        }}
      />
    </AbsoluteFill>
  );
}
