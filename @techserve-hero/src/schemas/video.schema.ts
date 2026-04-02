import { z } from "zod";
import { HERO_VARIANTS } from "../enums/hero-variant.enum.js";
import { ctaSchema } from "./carousel.schema.js";

/**
 * Zod schema for the video overlay text.
 */
export const videoOverlaySchema = z.object({
  title: z.string().min(1, "Overlay title is required"),
  subtitle: z.string().optional(),
});

/**
 * Zod schema for the **video** hero variant.
 *
 * Validates: `variant === "video"` + a valid `videoUrl`.
 *
 * @example
 * ```ts
 * import { videoHeroSchema } from "@techserve/hero";
 *
 * const data = videoHeroSchema.parse({
 *   variant: "video",
 *   videoUrl: "https://cdn.example.com/hero.mp4",
 *   overlay: { title: "Watch Our Story" },
 * });
 * ```
 */
export const videoHeroSchema = z.object({
  variant: z.literal(HERO_VARIANTS.VIDEO),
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
  videoUrl: z.string().url("videoUrl must be a valid URL"),
  overlay: videoOverlaySchema.optional(),
  cta: ctaSchema.optional(),
});

/** Input type for video hero — use in form data before Zod validation. */
export type VideoHeroInput = z.input<typeof videoHeroSchema>;
/** Output type for video hero — the validated, parsed result. */
export type VideoHeroOutput = z.output<typeof videoHeroSchema>;
