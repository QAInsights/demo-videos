import type { ComponentType } from "react";
import { Composition } from "remotion";
import { z } from "zod";
import catalog from "../../../catalog.json";
import { KineticSwap, KineticSwapSchema } from "./components/text/KineticSwap";
import {
  GradientSweep,
  GradientSweepSchema,
} from "./components/text/GradientSweep";
import { BigNumber, BigNumberSchema } from "./components/text/BigNumber";
import { LogoReveal, LogoRevealSchema } from "./components/text/LogoReveal";
import {
  TerminalWindow,
  TerminalWindowSchema,
} from "./components/product/TerminalWindow";
import {
  BrowserWindow,
  BrowserWindowSchema,
} from "./components/product/BrowserWindow";
import {
  OutputStream,
  OutputStreamSchema,
} from "./components/product/OutputStream";
import { FocusLine, FocusLineSchema } from "./components/product/FocusLine";
import { Cursor, CursorSchema } from "./components/product/Cursor";
import {
  FletchCursor,
  FletchCursorSchema,
} from "./components/product/FletchCursor";
import { Telly, TellySchema } from "./components/explain/Telly";
import {
  SpeechBubble,
  SpeechBubbleSchema,
} from "./components/explain/SpeechBubble";
import { LightPool, LightPoolSchema } from "./components/effects/LightPool";
import {
  BookmarkCard,
  BookmarkCardSchema,
} from "./components/product/BookmarkCard";
import {
  FeatureRoll,
  FeatureRollSchema,
} from "./components/explain/FeatureRoll";
import { SwatchTitle, SwatchTitleSchema } from "./components/text/SwatchTitle";
import { SoftWipe, SoftWipeSchema } from "./components/transitions/SoftWipe";
import {
  ClickRipple,
  ClickRippleSchema,
} from "./components/product/ClickRipple";
import { Keycap, KeycapSchema } from "./components/product/Keycap";
import {
  BeforeAfter,
  BeforeAfterSchema,
} from "./components/explain/BeforeAfter";
import {
  FlowDiagram,
  FlowDiagramSchema,
} from "./components/explain/FlowDiagram";
import { Callout, CalloutSchema } from "./components/explain/Callout";
import {
  FeatureGrid,
  FeatureGridSchema,
} from "./components/explain/FeatureGrid";
import {
  ChapterCard,
  ChapterCardSchema,
} from "./components/explain/ChapterCard";
import { Caption, CaptionSchema } from "./components/explain/Caption";
import {
  ZoomThrough,
  ZoomThroughSchema,
} from "./components/transitions/ZoomThrough";
import { WhipPan, WhipPanSchema } from "./components/transitions/WhipPan";
import { Morph, MorphSchema } from "./components/transitions/Morph";
import {
  CircleWipe,
  CircleWipeSchema,
} from "./components/transitions/CircleWipe";
import {
  FadeThroughBlack,
  FadeThroughBlackSchema,
} from "./components/transitions/FadeThroughBlack";
import {
  ShimmerReveal,
  ShimmerRevealSchema,
} from "./components/effects/ShimmerReveal";
import {
  ParticleAssemble,
  ParticleAssembleSchema,
} from "./components/effects/ParticleAssemble";
import { DepthPop, DepthPopSchema } from "./components/effects/DepthPop";
import {
  AuroraBackdrop,
  AuroraBackdropSchema,
} from "./components/effects/AuroraBackdrop";
import {
  SilkPaperBackdrop,
  SilkPaperBackdropSchema,
} from "./components/effects/SilkPaperBackdrop";
import {
  IslandBadge,
  IslandBadgeSchema,
} from "./components/explain/IslandBadge";
import {
  DualMarquee,
  DualMarqueeSchema,
} from "./components/explain/DualMarquee";
import {
  RotatingPillStrip,
  RotatingPillStripSchema,
} from "./components/product/RotatingPillStrip";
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
import { product } from "./kit/product";
import { tokens } from "./tokens";
import { parade } from "./tokens/parade";
import {
  RankCharacter,
  RankCharacterSchema,
} from "./components/explain/RankCharacter";
import {
  QuestionCharacter,
  QuestionCharacterSchema,
} from "./components/explain/QuestionCharacter";
import {
  CommentBubble,
  CommentBubbleSchema,
} from "./components/explain/CommentBubble";
import {
  PerformanceArt,
  PerformanceArtSchema,
} from "./components/explain/PerformanceArt";
import { MetricBars, MetricBarsSchema } from "./components/explain/MetricBars";
import { ScoreMeter, ScoreMeterSchema } from "./components/explain/ScoreMeter";
import {
  ParadeBackdrop,
  ParadeBackdropSchema,
} from "./components/effects/ParadeBackdrop";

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

const scenes = {
  before: <Stage tone="light">{settled}</Stage>,
  after: (
    <Stage>
      <EndCard start={-tokens.duration.slow * 2} sound={false} />
    </Stage>
  ),
};

const previews: Record<
  string,
  {
    component: ComponentType;
    schema: z.ZodObject;
    defaults?: Record<string, unknown>;
    minFrames?: (props: Record<string, unknown>) => number;
    exactFrames?: (props: Record<string, unknown>) => number;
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
    component: (props) => <LightWave {...props} {...scenes} />,
    schema: LightWaveSchema,
  },
  KineticSwap: {
    component: (props) => (
      <Stage>
        <KineticSwap {...props} />
      </Stage>
    ),
    schema: KineticSwapSchema,
    minFrames: (props) => {
      const { start, words, hold } = KineticSwapSchema.parse(props);
      return start + words.length * hold;
    },
  },
  GradientSweep: {
    component: (props) => (
      <Stage>
        <GradientSweep {...props} />
      </Stage>
    ),
    schema: GradientSweepSchema,
  },
  BigNumber: {
    component: (props) => (
      <Stage>
        <BigNumber {...props} />
      </Stage>
    ),
    schema: BigNumberSchema,
  },
  LogoReveal: {
    component: (props) => (
      <Stage>
        <LogoReveal {...props} />
      </Stage>
    ),
    schema: LogoRevealSchema,
  },
  OutputStream: {
    component: (props) => (
      <Stage>
        <OutputStream {...props} />
      </Stage>
    ),
    schema: OutputStreamSchema,
  },
  FocusLine: {
    component: (props) => (
      <Stage>
        <FocusLine {...props} />
      </Stage>
    ),
    schema: FocusLineSchema,
  },
  FlowDiagram: {
    component: (props) => (
      <Stage>
        <FlowDiagram {...props} />
      </Stage>
    ),
    schema: FlowDiagramSchema,
    minFrames: (props) => {
      const { start, nodes, step } = FlowDiagramSchema.parse(props);
      return start + nodes.length * step + tokens.duration.slow;
    },
  },
  RankCharacter: {
    component: (props) => (
      <Stage tone="light">
        <RankCharacter {...props} />
      </Stage>
    ),
    schema: RankCharacterSchema,
  },
  QuestionCharacter: {
    component: (props) => (
      <Stage tone="light">
        <QuestionCharacter {...props} />
      </Stage>
    ),
    schema: QuestionCharacterSchema,
  },
  CommentBubble: {
    component: (props) => (
      <Stage tone="light">
        <CommentBubble {...props} />
      </Stage>
    ),
    schema: CommentBubbleSchema,
    minFrames: (props) => CommentBubbleSchema.parse(props).winkAt + 12,
  },
  PerformanceArt: {
    component: (props) => (
      <Stage tone="light">
        <PerformanceArt {...props} />
      </Stage>
    ),
    schema: PerformanceArtSchema,
  },
  MetricBars: {
    component: (props) => (
      <Stage tone="light">
        <MetricBars {...props} />
      </Stage>
    ),
    schema: MetricBarsSchema,
    minFrames: (props) => {
      const { data, stagger } = MetricBarsSchema.parse(props);
      return (Object.keys(data).length - 1) * stagger + parade.traffic.barEnter;
    },
  },
  ScoreMeter: {
    component: (props) => (
      <Stage tone="light">
        <ScoreMeter {...props} />
      </Stage>
    ),
    schema: ScoreMeterSchema,
  },
  ParadeBackdrop: {
    component: (props) => (
      <Stage tone="light">
        <ParadeBackdrop {...props} />
      </Stage>
    ),
    schema: ParadeBackdropSchema,
  },
  BookmarkCard: {
    component: (props) => (
      <Stage>
        <BookmarkCard {...props} />
      </Stage>
    ),
    schema: BookmarkCardSchema,
  },
  FeatureRoll: {
    component: FeatureRoll,
    schema: FeatureRollSchema,
    exactFrames: (props) => {
      const { start, duration, extraHold } = FeatureRollSchema.parse(props);
      return Math.max(1, start + duration + extraHold);
    },
  },
  SwatchTitle: {
    component: (props) => (
      <Stage>
        <AuroraBackdrop />
        <SwatchTitle {...props} />
      </Stage>
    ),
    schema: SwatchTitleSchema,
  },
  SoftWipe: {
    component: (props) => (
      <SoftWipe
        {...props}
        before={scenes.before}
        after={<Stage>{settled}</Stage>}
      />
    ),
    schema: SoftWipeSchema,
  },
  FeatureGrid: {
    component: (props) => (
      <Stage>
        <FeatureGrid {...props} />
      </Stage>
    ),
    schema: FeatureGridSchema,
  },
  ChapterCard: {
    component: (props) => (
      <Stage>
        <ChapterCard {...props} />
      </Stage>
    ),
    schema: ChapterCardSchema,
  },
  ParticleAssemble: {
    component: (props) => (
      <Stage>
        <ParticleAssemble {...props} />
      </Stage>
    ),
    schema: ParticleAssembleSchema,
  },
  Keycap: {
    component: (props) => (
      <Stage>
        <Keycap {...props} />
      </Stage>
    ),
    schema: KeycapSchema,
  },
  TerminalWindow: {
    component: (props) => (
      <Stage>
        <TerminalWindow {...props}>
          <TypedCommand
            command={product.commands.report}
            sound={false}
            start={-tokens.fps * 2}
          />
          <OutputStream resolveAt={tokens.duration.normal} />
        </TerminalWindow>
      </Stage>
    ),
    schema: TerminalWindowSchema,
  },
  BrowserWindow: {
    component: (props) => (
      <Stage>
        <BrowserWindow {...props}>
          <HeroTitle text={product.name} start={-tokens.duration.slow * 2} />
        </BrowserWindow>
      </Stage>
    ),
    schema: BrowserWindowSchema,
  },
  FletchCursor: {
    component: (props) => (
      <Stage>
        <Keycap at={FletchCursorSchema.parse(props).at} sound={false} />
        <FletchCursor {...props} />
      </Stage>
    ),
    schema: FletchCursorSchema,
    defaults: {
      height: 178,
      from: { x: 0.2, y: 0.68 },
      to: { x: 0.605, y: 0.55 },
    },
  },
  Telly: {
    component: (props) => (
      <Stage>
        <LightPool />
        <Telly {...props} />
      </Stage>
    ),
    schema: TellySchema,
  },
  SpeechBubble: {
    component: (props) => (
      <Stage>
        <LightPool />
        <Telly pose="original" />
        <SpeechBubble {...props} />
      </Stage>
    ),
    schema: SpeechBubbleSchema,
    exactFrames: (props) => SpeechBubbleSchema.parse(props).duration,
  },
  LightPool: {
    component: LightPool,
    schema: LightPoolSchema,
  },
  Cursor: {
    component: (props) => (
      <Stage>
        <Keycap at={60} sound={false} />
        <Cursor {...props} />
      </Stage>
    ),
    schema: CursorSchema,
    defaults: { plane: "cobalt", trail: true },
  },
  ClickRipple: {
    component: (props) => (
      <Stage>
        <ClickRipple {...props} />
      </Stage>
    ),
    schema: ClickRippleSchema,
  },
  Callout: {
    component: (props) => (
      <Stage>
        <BigNumber label="" start={-tokens.duration.slow * 2} />
        <Callout {...props} />
      </Stage>
    ),
    schema: CalloutSchema,
    defaults: { point: { x: 0.5, y: 0.38 } },
  },
  Caption: {
    component: (props) => (
      <Stage>
        <BigNumber start={-tokens.duration.slow * 2} />
        <Caption {...props} />
      </Stage>
    ),
    schema: CaptionSchema,
    minFrames: (props) =>
      Math.ceil(
        ((CaptionSchema.parse(props).words.at(-1)?.endMs ?? 0) * tokens.fps) /
          1000,
      ),
  },
  BeforeAfter: {
    component: (props) => <BeforeAfter {...props} {...scenes} />,
    schema: BeforeAfterSchema,
  },
  ZoomThrough: {
    component: (props) => <ZoomThrough {...props} {...scenes} />,
    schema: ZoomThroughSchema,
  },
  WhipPan: {
    component: (props) => <WhipPan {...props} {...scenes} />,
    schema: WhipPanSchema,
  },
  CircleWipe: {
    component: (props) => <CircleWipe {...props} {...scenes} />,
    schema: CircleWipeSchema,
  },
  FadeThroughBlack: {
    component: (props) => <FadeThroughBlack {...props} {...scenes} />,
    schema: FadeThroughBlackSchema,
  },
  Morph: {
    component: (props) => (
      <Stage>
        <Morph
          {...props}
          before={
            <TypedCommand
              command={product.commands.report}
              sound={false}
              start={-tokens.fps * 2}
            />
          }
          after={
            <BigNumber label="" size={300} start={-tokens.duration.slow * 2} />
          }
        />
      </Stage>
    ),
    schema: MorphSchema,
  },
  ShimmerReveal: {
    component: (props) => (
      <Stage>
        <ShimmerReveal {...props}>
          <BigNumber size={300} start={-tokens.duration.slow * 2} />
        </ShimmerReveal>
      </Stage>
    ),
    schema: ShimmerRevealSchema,
  },
  DepthPop: {
    component: (props) => (
      <Stage>
        <DepthPop
          {...props}
          background={
            <TerminalWindow start={-tokens.duration.slow * 2}>
              <OutputStream start={-tokens.fps * 2} />
            </TerminalWindow>
          }
        >
          <BigNumber size={240} start={-tokens.duration.slow * 2} />
        </DepthPop>
      </Stage>
    ),
    schema: DepthPopSchema,
  },
  AuroraBackdrop: {
    component: (props) => (
      <Stage>
        <AuroraBackdrop {...props} />
        {settled}
      </Stage>
    ),
    schema: AuroraBackdropSchema,
  },
  SilkPaperBackdrop: {
    component: (props) => (
      <Stage tone="light">
        <SilkPaperBackdrop {...props} />
        {settled}
      </Stage>
    ),
    schema: SilkPaperBackdropSchema,
  },
  IslandBadge: {
    component: (props) => (
      <Stage tone="light">
        <SilkPaperBackdrop />
        <IslandBadge {...props} />
      </Stage>
    ),
    schema: IslandBadgeSchema,
  },
  DualMarquee: {
    component: (props) => (
      <Stage tone="light">
        <SilkPaperBackdrop />
        <DualMarquee {...props} />
      </Stage>
    ),
    schema: DualMarqueeSchema,
  },
  RotatingPillStrip: {
    component: (props) => (
      <Stage tone="light">
        <SilkPaperBackdrop />
        <RotatingPillStrip {...props} />
      </Stage>
    ),
    schema: RotatingPillStripSchema,
  },
};

const timings = ["start", "duration", "at", "copyAt", "resolveAt", "liftAt"];

/** Frames that custom timings add to the defaults. */
function added(schema: z.ZodObject, props: Record<string, unknown>) {
  const defaults: Record<string, unknown> = schema.parse({});
  return timings.reduce(
    (sum, key) =>
      sum + Math.max(0, Number(props[key] ?? 0) - Number(defaults[key] ?? 0)),
    0,
  );
}

export function Previews() {
  return Object.entries(previews).flatMap(
    ([id, { component, schema, defaults, minFrames, exactFrames }]) => {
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
            durationInFrames:
              exactFrames?.(props) ??
              Math.max(frames + added(schema, props), minFrames?.(props) ?? 0),
          })}
          defaultProps={schema.parse(defaults ?? {})}
        />
      ));
    },
  );
}
