import { z } from "zod";
import { HERO_VARIANTS } from "../enums/hero-variant.enum.js";
import { ctaSchema } from "./carousel.schema.js";

/**
 * Zod schema for the **gradient** hero variant.
 *
 * Validates: `variant === "gradient"` + a CSS gradient string + title.
 *
 * @example
 * ```ts
 * import { gradientHeroSchema } from "@techserve/hero";
 *
 * const data = gradientHeroSchema.parse({
 *   variant: "gradient",
 *   gradient: "linear-gradient(135deg, #667eea, #764ba2)",
 *   title: "Build Something Amazing",
 * });
 * ```
 */
export const gradientHeroSchema = z.object({
  variant: z.literal(HERO_VARIANTS.GRADIENT),
  id: z.string().optional(),
  page: z.string().optional(),
  isActive: z.boolean().optional(),
  alignment: z.enum(["left", "center", "right"]).optional(),
  animation: z.enum(["fade", "slide", "stagger", "zoom"]).optional(),
  seo: z.record(z.string(), z.unknown()).optional(),
  abTestGroup: z.string().optional(),
  schedule: z
    .object({ start: z.string().optional(), end: z.string().optional() })
    .optional(),
  gradient: z.string().min(1, "Gradient CSS value is required"),
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional(),
  cta: ctaSchema.optional(),
});

/** Input type for gradient hero — use in form data before Zod validation. */
export type GradientHeroInput = z.input<typeof gradientHeroSchema>;
/** Output type for gradient hero — the validated, parsed result. */
export type GradientHeroOutput = z.output<typeof gradientHeroSchema>;
