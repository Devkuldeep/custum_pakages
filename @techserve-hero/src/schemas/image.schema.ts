import { z } from "zod";
import { HERO_VARIANTS } from "../enums/hero-variant.enum.js";
import { ctaSchema } from "./carousel.schema.js";

/**
 * Zod schema for the image overlay text.
 */
export const imageOverlaySchema = z.object({
  title: z.string().min(1, "Overlay title is required"),
  subtitle: z.string().optional(),
});

/**
 * Zod schema for the **image** hero variant.
 *
 * Validates: `variant === "image"` + an `imageUrl` string.
 *
 * @example
 * ```ts
 * import { imageHeroSchema } from "@techserve/hero";
 *
 * const data = imageHeroSchema.parse({
 *   variant: "image",
 *   imageUrl: "/hero/background.jpg",
 *   overlay: { title: "Discover More" },
 * });
 * ```
 */
export const imageHeroSchema = z.object({
  variant: z.literal(HERO_VARIANTS.IMAGE),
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
  imageUrl: z.string().min(1, "Image URL or path is required"),
  overlay: imageOverlaySchema.optional(),
  cta: ctaSchema.optional(),
});

/** Input type for image hero — use in form data before Zod validation. */
export type ImageHeroInput = z.input<typeof imageHeroSchema>;
/** Output type for image hero — the validated, parsed result. */
export type ImageHeroOutput = z.output<typeof imageHeroSchema>;
