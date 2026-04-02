/**
 * All supported hero section variant identifiers.
 *
 * Use these constants when creating hero configs, comparing variants,
 * or building admin UI dropdowns.
 *
 * @example Accessing a variant key
 * ```ts
 * import { HERO_VARIANTS } from "@techserve/hero";
 *
 * const variant = HERO_VARIANTS.CAROUSEL; // "carousel"
 * ```
 *
 * @example Building an admin dropdown
 * ```ts
 * const options = Object.entries(HERO_VARIANTS).map(([label, value]) => ({
 *   label,  // "CAROUSEL"
 *   value,  // "carousel"
 * }));
 * ```
 *
 * @remarks
 * Uses `as const` instead of `enum` so values are plain strings in DB/JSON,
 * tree-shakeable, and compatible with Zod `z.literal()`.
 */
export const HERO_VARIANTS = {
  CAROUSEL: "carousel",
  VIDEO: "video",
  IMAGE: "image",
  GRADIENT: "gradient",
  SOLID: "solid",
} as const;

/**
 * Union of all hero variant string literals.
 *
 * Resolves to: `"carousel" | "video" | "image" | "gradient" | "solid"`
 *
 * @example Type-safe variant check
 * ```ts
 * import type { HeroVariantType } from "@techserve/hero";
 *
 * function isVideo(variant: HeroVariantType) {
 *   return variant === "video";
 * }
 * ```
 */
export type HeroVariantType =
  (typeof HERO_VARIANTS)[keyof typeof HERO_VARIANTS];
