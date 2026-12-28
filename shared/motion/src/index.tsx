import { Composition, registerRoot } from "remotion";
import { EndCardStudy, HeroLoop, Teaser } from "./example/Teaser";
import tokens from "./tokens.json";
import { Gallery, galleryFrames } from "./example/Gallery";
const layouts = [
  { name: "Wide", width: 1920, height: 1080 },
  { name: "Square", width: 1080, height: 1080 },
  { name: "Tall", width: 1080, height: 1920 },
];
function Root() {
  return (
    <>
      <Composition
        id="EndCardStudy"
        width={1920}
        height={1080}
        fps={tokens.fps}
        component={EndCardStudy}
        durationInFrames={225}
      />
      {layouts.map(({ name, width, height }) => (
        <Composition
          key={"gallery" + name}
          id={"Gallery-" + name}
          width={width}
          height={height}
          fps={tokens.fps}
          component={Gallery}
          durationInFrames={galleryFrames}
        />
      ))}
      {layouts.map(({ name, width, height }) => (
        <Composition
          key={name}
          id={"Teaser-" + name}
          width={width}
          height={height}
          fps={tokens.fps}
          component={Teaser}
          durationInFrames={900}
          defaultProps={{ headline: "All green?", pair: "funnel" as const }}
        />
      ))}
      <Composition
        id="HeroLoop"
        width={1920}
        height={1080}
        fps={tokens.fps}
        component={HeroLoop}
        durationInFrames={360}
      />
    </>
  );
}
registerRoot(Root);
