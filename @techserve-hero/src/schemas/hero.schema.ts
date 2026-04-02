import { z } from "zod";
import { carouselHeroSchema } from "./carousel.schema.js";
import { videoHeroSchema } from "./video.schema.js";
import { gradientHeroSchema } from "./gradient.schema.js";
import { imageHeroSchema } from "./image.schema.js";
import { solidHeroSchema } from "./solid.schema.js";

/**
 * Master discriminated-union Zod schema for **all** hero variants.
 *
 * Automatically picks the correct variant schema based on the `variant` field.
 * Use this as the single validation entry-point for any inbound hero config.
 *
 * @example Parsing an API request body
 * ```ts
 * import { heroSchema } from "@techserve/hero";
 *
 * // In your API route handler:
 * const config = heroSchema.parse(req.body);
 * // config is now typed as HeroSchemaOutput
 * ```
 *
 * @example Safe parsing (no throw)
 * ```ts
 * const result = heroSchema.safeParse(unknownData);
 * if (result.success) {
 *   console.log(result.data.variant); // narrowed type
 * } else {
 *   console.error(result.error.issues);
 * }
 * ```
 */
export const heroSchema = z.discriminatedUnion("variant", [
  carouselHeroSchema,
  videoHeroSchema,
  gradientHeroSchema,
  imageHeroSchema,
  solidHeroSchema,
]);

/** The raw input type accepted by `heroSchema.parse()`. */
export type HeroSchemaInput = z.input<typeof heroSchema>;
/** The validated output type returned by `heroSchema.parse()`. */
export type HeroSchemaOutput = z.output<typeof heroSchema>;

/**
 * Validates any unknown input against the hero schema without throwing.
 *
 * Returns a discriminated result object:
 * - `{ success: true, data: HeroSchemaOutput }`
 * - `{ success: false, error: ZodError }`
 *
 * @param input - Raw data from DB, API body, or form submission.
 * @returns A safe-parse result — check `.success` before accessing `.data`.
 *
 * @example In a Next.js API route
 * ```ts
 * import { validateHeroConfig } from "@techserve/hero";
 *
 * export async function POST(req: Request) {
 *   const body = await req.json();
 *   const result = validateHeroConfig(body);
 *
 *   if (!result.success) {
 *     return Response.json({ errors: result.error.issues }, { status: 400 });
 *   }
 *
 *   await db.heroes.create(result.data);
 *   return Response.json(result.data, { status: 201 });
 * }
 * ```
 */
export function validateHeroConfig(input: unknown) {
  return heroSchema.safeParse(input);
}

/** Return type of {@link validateHeroConfig}. */
export type HeroSafeParseResult = ReturnType<typeof validateHeroConfig>;

export {
  carouselHeroSchema,
  videoHeroSchema,
  gradientHeroSchema,
  imageHeroSchema,
  solidHeroSchema,
};
