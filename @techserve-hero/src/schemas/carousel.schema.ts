import { z } from "zod";
import { HERO_VARIANTS } from "../enums/hero-variant.enum.js";

/**
 * Zod schema for a CTA (call-to-action) button.
 *
 * @example
 * ```ts
 * import { ctaSchema } from "@techserve/hero";
 *
 * const result = ctaSchema.safeParse({
 *   text: "Sign Up",
 *   url: "https://example.com/signup",
 *   type: "primary",
 * });
 * // result.success === true
 * ```
 */
export const ctaSchema = z.object({
  text: z.string().min(1, "CTA text is required"),
  url: z.string().url("CTA url must be a valid URL"),
  type: z.enum(["primary", "secondary", "ghost"]).optional(),
});

/**
 * Zod schema for a single carousel slide.
 *
 * @example
 * ```ts
 * import { carouselSlideSchema } from "@techserve/hero";
 *
 * carouselSlideSchema.parse({
 *   title: "Welcome",
 *   image: "/slides/hero-1.png",
 * }); // ✅ valid
 * ```
 */
export const carouselSlideSchema = z.object({
  title: z.string().min(1, "Slide title is required"),
  subtitle: z.string().optional(),
  image: z.string().min(1, "Slide image path is required"),
  cta: ctaSchema.optional(),
});

/**
 * Zod schema for the **carousel** hero variant.
 *
 * Validates: `variant === "carousel"` + at least one slide.
 *
 * @example
 * ```ts
 * import { carouselHeroSchema } from "@techserve/hero";
 *
 * const data = carouselHeroSchema.parse({
 *   variant: "carousel",
 *   slides: [
 *     { title: "Invest Smart", image: "/hero1.png" },
 *   ],
 * });
 * ```
 */
export const carouselHeroSchema = z.object({
  variant: z.literal(HERO_VARIANTS.CAROUSEL),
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
  slides: z
    .array(carouselSlideSchema)
    .min(1, "At least one slide is required"),
});

/** Input type for carousel hero — use in form data before Zod validation. */
export type CarouselHeroInput = z.input<typeof carouselHeroSchema>;
/** Output type for carousel hero — the validated, parsed result. */
export type CarouselHeroOutput = z.output<typeof carouselHeroSchema>;
