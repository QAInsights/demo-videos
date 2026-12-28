import type { ComponentType } from "react";
import { Composition } from "remotion";
import { z } from "zod";
import catalog from "../../../catalog.json";
import { Stage, StageSchema } from "./components/layout/Stage";
import {
  TypedCommand,
  TypedCommandSchema,
  typedCommandTimeline,
} from "./components/product/TypedCommand";
import { LightWave, LightWaveSchema } from "./components/effects/LightWave";
import { EndCard, EndCardSchema } from "./components/text/EndCard";
import { LiftOut, LiftOutSchema } from "./components/transitions/LiftOut";
import { RiseIn, RiseInSchema } from "./components/transitions/RiseIn";
import {
  ScaleBlurIn,
  ScaleBlurInSchema,
} from "./components/transitions/ScaleBlurIn";
import { HeroTitle, HeroTitleSchema } from "./components/text/HeroTitle";
import { tokens } from "./tokens";

const layouts = {
  Wide: { width: 1920, height: 1080 },
  Square: { width: 1080, height: 1080 },
  Tall: { width: 1080, height: 1920 },
};

function framesOf(id: string) {
  const entry = catalog.find((item) => item.id === id);
  if (!entry?.duration_frames)
    throw new Error(`${id} needs duration_frames in catalog.json`);
  return entry.duration_frames;
}

const settled = <HeroTitle start={-tokens.duration.slow * 2} />;

const previews: Record<
  string,
  {
    component: ComponentType;
    schema: z.ZodObject;
    minFrames?: (props: Record<string, unknown>) => number;
  }
> = {
  Stage: {
    component: (props) => <Stage {...props}>{settled}</Stage>,
    schema: StageSchema,
  },
  HeroTitle: {
    component: (props) => (
      <Stage>
        <HeroTitle {...props} />
      </Stage>
    ),
    schema: HeroTitleSchema,
  },
  TypedCommand: {
    component: (props) => (
      <Stage>
        <TypedCommand {...props} />
      </Stage>
    ),
    schema: TypedCommandSchema,
    minFrames: (props) =>
      typedCommandTimeline(props).enterAt + tokens.duration.slow,
  },
  EndCard: {
    component: (props) => (
      <Stage>
        <EndCard {...props} />
      </Stage>
    ),
    schema: EndCardSchema,
    minFrames: (props) => {
      const { start, copyAt } = EndCardSchema.parse(props);
      return start + copyAt + framesOf("ui_copy_01");
    },
  },
  RiseIn: {
    component: (props) => (
      <Stage>
        <RiseIn {...props}>{settled}</RiseIn>
      </Stage>
    ),
    schema: RiseInSchema,
  },
  LiftOut: {
    component: (props) => (
      <Stage>
        <LiftOut {...props}>{settled}</LiftOut>
      </Stage>
    ),
    schema: LiftOutSchema,
  },
  ScaleBlurIn: {
    component: (props) => (
      <Stage>
        <ScaleBlurIn {...props}>{settled}</ScaleBlurIn>
      </Stage>
    ),
    schema: ScaleBlurInSchema,
  },
  LightWave: {
    component: (props) => (
      <LightWave
        {...props}
        before={<Stage tone="light">{settled}</Stage>}
        after={
          <Stage>
            <EndCard start={-tokens.duration.slow * 2} sound={false} />
          </Stage>
        }
      />
    ),
    schema: LightWaveSchema,
  },
};

const timing = z.object({
  start: z.number().default(0),
  duration: z.number().optional(),
});
const end = (props: Record<string, unknown>, frames: number) => {
  const { start, duration = frames } = timing.parse(props);
  return start + duration;
};

export function Previews() {
  return Object.entries(previews).flatMap(
    ([id, { component, schema, minFrames }]) => {
      const frames = framesOf(id);
      return Object.entries(layouts).map(([layout, size]) => (
        <Composition
          key={id + layout}
          id={`${id}-${layout}`}
          {...size}
          fps={tokens.fps}
          durationInFrames={frames}
          component={component}
          schema={schema}
          calculateMetadata={({ props }) => ({
            durationInFrames: Math.max(
              frames,
              end(props, frames),
              minFrames?.(props) ?? 0,
            ),
          })}
          defaultProps={schema.parse({})}
        />
      ));
    },
  );
}
