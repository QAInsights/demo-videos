import { z } from "zod";
import data from "../../content/product.json";

export const product = z
  .object({
    name: z.string(),
    tagline: z.string(),
    url: z.string(),
    logo: z.string(),
    commands: z.object({ install: z.string(), report: z.string() }),
    swap: z.object({ prefix: z.string(), words: z.array(z.string()) }),
    steps: z.array(z.string()),
    features: z.array(z.object({ title: z.string(), text: z.string() })),
    output: z.array(z.string()),
    chapter: z.object({ label: z.string(), title: z.string() }),
    caption: z.array(
      z.object({ text: z.string(), startMs: z.number(), endMs: z.number() }),
    ),
    numbers: z.record(
      z.string(),
      z.object({ value: z.number(), unit: z.string(), label: z.string() }),
    ),
    marquee: z.object({
      row1: z.array(z.object({ title: z.string(), subtitle: z.string() })),
      row2: z.array(z.object({ title: z.string(), subtitle: z.string() })),
    }),
    prompticon: z.object({
      endStripChips: z.array(
        z.object({ emoji: z.string(), label: z.string() }),
      ),
    }),
  })
  .parse(data);
