import { createContext, useContext, useEffect, useState } from "react";
import { staticFile, useDelayRender } from "remotion";
import { loadFont } from "@remotion/fonts";
import { tokens } from ".";

const files: Record<string, string> = {
  [tokens.font.headline]: "CabinetGrotesk-Extrabold.woff2",
  [tokens.font.text]: "Switzer-Regular.woff2",
  [tokens.font.textMedium]: "Switzer-Medium.woff2",
  [tokens.font.code]: "CommitMono-Regular.otf",
};

export type FontSet = {
  headline: string;
  text: string;
  code: string;
  load: () => Promise<unknown>;
};

let pending: Promise<unknown> | undefined;

function loadKitFonts() {
  pending ??= Promise.all(
    Object.entries(files).map(([family, file]) =>
      loadFont({ family, url: staticFile("fonts/" + file) }),
    ),
  ).catch((cause) => {
    throw new Error(
      "Kit fonts are missing. Run python3 scripts/fonts.py in shared/motion and restart.",
      { cause },
    );
  });
  return pending;
}

export const kitFonts: FontSet = {
  headline: tokens.font.headline,
  text: tokens.font.text,
  code: tokens.font.code,
  load: loadKitFonts,
};
export const FontContext = createContext(kitFonts);

const loaded = new Set<FontSet>();

/** Holds the render until the fonts are measurable. Returns null until then. */
export function useFonts() {
  const fonts = useContext(FontContext);
  const { delayRender, continueRender, cancelRender } = useDelayRender();
  const [ready, setReady] = useState(() => loaded.has(fonts));
  const [handle] = useState(() =>
    ready ? null : delayRender("Loading kit fonts"),
  );
  useEffect(() => {
    if (handle === null) return;
    fonts.load().then(() => {
      loaded.add(fonts);
      setReady(true);
    }, cancelRender);
  }, [fonts, handle, cancelRender]);
  useEffect(() => {
    if (ready && handle !== null) continueRender(handle);
  }, [ready, handle, continueRender]);
  return ready ? fonts : null;
}
