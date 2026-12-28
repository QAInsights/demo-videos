import { z } from "zod";
import data from "../../content/product.json";

export const product = z
  .object({
    name: z.string(),
    tagline: z.string(),
    url: z.string(),
    logo: z.string(),
    commands: z.object({ install: z.string() }),
    numbers: z.record(
      z.string(),
      z.object({ value: z.number(), unit: z.string(), label: z.string() }),
    ),
  })
  .parse(data);
