import { z } from "zod";
import { HERO_VARIANTS } from "../enums/hero-variant.enum.js";
import { ctaSchema } from "./carousel.schema.js";

/**
 * Zod schema for the **solid** (flat color background) hero variant.
 *
 * Validates: `variant === "solid"` + a `backgroundColor` + `title`.
 *
 * @example
 * ```ts
 * import { solidHeroSchema } from "@techserve/hero";
 *
 * const data = solidHeroSchema.parse({
 *   variant: "solid",
 *   backgroundColor: "#1a1a2e",
 *   title: "Clean Design",
 * });
 * ```
 */
export const solidHeroSchema = z.object({
  variant: z.literal(HERO_VARIANTS.SOLID),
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
  backgroundColor: z.string().min(1, "Background color is required"),
  title: z.string().min(1, "Title is required"),
  subtitle: z.string().optional(),
  cta: ctaSchema.optional(),
});

/** Input type for solid hero — use in form data before Zod validation. */
export type SolidHeroInput = z.input<typeof solidHeroSchema>;
/** Output type for solid hero — the validated, parsed result. */
export type SolidHeroOutput = z.output<typeof solidHeroSchema>;
