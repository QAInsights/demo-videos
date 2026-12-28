import { useEffect, useState } from "react";
import { staticFile, useDelayRender } from "remotion";
import { loadFont } from "@remotion/fonts";
import { tokens } from ".";

const files: Record<string, string> = {
  [tokens.font.headline]: "CabinetGrotesk-Extrabold.woff2",
  [tokens.font.text]: "Switzer-Regular.woff2",
  [tokens.font.textMedium]: "Switzer-Medium.woff2",
  [tokens.font.code]: "CommitMono-Regular.otf",
};

let loaded = false;
let pending: Promise<void> | undefined;

function loadFonts() {
  pending ??= Promise.all(
    Object.entries(files).map(([family, file]) =>
      loadFont({ family, url: staticFile("fonts/" + file) }),
    ),
  ).then(
    () => {
      loaded = true;
    },
    (cause) => {
      throw new Error(
        "Kit fonts are missing. Run python3 scripts/fonts.py in shared/motion and restart.",
        { cause },
      );
    },
  );
  return pending;
}

/** Holds the render until the fonts are measurable. Returns false until then. */
export function useFonts() {
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [ready, setReady] = useState(loaded);
  const [handle] = useState(() =>
    loaded ? null : delayRender("Loading kit fonts"),
  );
  useEffect(() => {
    if (handle !== null) loadFonts().then(() => setReady(true), cancelRender);
  }, [handle, cancelRender]);
  useEffect(() => {
    if (ready && handle !== null) continueRender(handle);
  }, [ready, handle, continueRender]);
  return ready;
}
