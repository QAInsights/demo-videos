import type { ReactNode } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";

export type CameraState = {
  zoom: number;
  focusX: number;
  focusY: number;
  tiltX?: number;
  tiltY?: number;
};

/**
 * Virtual 2D/3D camera built on Remotion frame-driven coordinates.
 * Smoothly zooms into any exact (focusX, focusY) point inside the 1920x1080
 * stage (keeping that focal point locked dead-center) and zooms back out.
 */
export function Camera({
  state,
  children,
}: {
  state: CameraState;
  children: ReactNode;
}) {
  const { width, height } = useVideoConfig();
  const { zoom, focusX, focusY, tiltX = 0, tiltY = 0 } = state;

  // Compute translation so (focusX, focusY) moves cleanly to viewport center
  const cx = width / 2;
  const cy = height / 2;
  const tx = cx - focusX * zoom;
  const ty = cy - focusY * zoom;

  return (
    <AbsoluteFill
      style={{
        perspective: 2200,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width,
          height,
          transformOrigin: "0 0",
          transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${zoom.toFixed(4)}) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`,
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </AbsoluteFill>
  );
}
