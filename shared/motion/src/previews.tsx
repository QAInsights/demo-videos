import type { ComponentType } from "react";
import { Composition } from "remotion";
import { z } from "zod";
import catalog from "../../../catalog.json";
import { Stage, StageSchema } from "./components/layout/Stage";
import {
  TypedCommand,
  TypedCommandSchema,
} from "./components/product/TypedCommand";
import { HeroTitle, HeroTitleSchema } from "./components/text/HeroTitle";
import { tokens } from "./tokens";

const layouts = {
  Wide: { width: 1920, height: 1080 },
  Square: { width: 1080, height: 1080 },
  Tall: { width: 1080, height: 1920 },
};

const previews: Record<
  string,
  { component: ComponentType; schema: z.ZodObject }
> = {
  Stage: {
    component: (props) => (
      <Stage {...props}>
        <HeroTitle start={-tokens.duration.slow * 2} />
      </Stage>
    ),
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
  },
};

export function Previews() {
  return Object.entries(previews).flatMap(([id, { component, schema }]) => {
    const entry = catalog.find((item) => item.id === id);
    if (!entry?.duration_frames)
      throw new Error(`${id} needs duration_frames in catalog.json`);
    const frames = entry.duration_frames;
    return Object.entries(layouts).map(([layout, size]) => (
      <Composition
        key={id + layout}
        id={`${id}-${layout}`}
        {...size}
        fps={tokens.fps}
        durationInFrames={frames}
        component={component}
        schema={schema}
        defaultProps={schema.parse({})}
      />
    ));
  });
}
