import { useEffect, useState } from "react";
import { useDelayRender } from "remotion";
import type { Point } from "./point";

/** Samples the opaque parts of an image on a grid. Points run from 0 to 1. */
export function useMask(src: string, grid: number) {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [points, setPoints] = useState<Point[] | null>(null);
  const [handle] = useState(() => delayRender("Sampling " + src));
  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = grid;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return cancelRender(new Error("No 2D canvas"));
      const fit = grid / Math.max(image.width, image.height);
      const width = image.width * fit;
      const height = image.height * fit;
      context.drawImage(
        image,
        (grid - width) / 2,
        (grid - height) / 2,
        width,
        height,
      );
      const { data } = context.getImageData(0, 0, grid, grid);
      setPoints(
        Array.from({ length: grid * grid }, (_, i) => i)
          .filter((i) => data[i * 4 + 3] > 127)
          .map((i) => ({
            x: ((i % grid) + 0.5) / grid,
            y: (Math.floor(i / grid) + 0.5) / grid,
          })),
      );
    };
    image.onerror = () => cancelRender(new Error("Cannot load " + src));
    image.src = src;
  }, [src, grid, cancelRender]);
  useEffect(() => {
    if (points) continueRender(handle);
  }, [points, handle, continueRender]);
  return points;
}
