import type { HeroConfig } from "../types/hero-config.types.js";
import type { IHeroFactory, IHeroVariant } from "../interfaces/hero.interface.js";
import { validateHeroConfig } from "../schemas/hero.schema.js";
import { HeroFactory } from "../factory/hero.factory.js";

/**
 * Facade layer that orchestrates **validation → factory creation**.
 *
 * Accepts raw unknown data (from DB, API body, etc.), validates it with Zod,
 * and returns a typed `IHeroVariant` instance.
 *
 * Supports **Dependency Injection** — pass a custom `IHeroFactory` to swap in
 * test doubles, A/B testing logic, or a plugin-based factory.
 *
 * @example Basic usage (Next.js API route)
 * ```ts
 * import { HeroService } from "@techserve/hero";
 *
 * const service = new HeroService();
 *
 * export async function GET(req: Request) {
 *   const config = await db.heroes.findOne({ page: "home" });
 *   const hero = service.getHero(config);
 *   return Response.json(hero.toJSON());
 * }
 * ```
 *
 * @example Dependency Injection (testing)
 * ```ts
 * const mockFactory: IHeroFactory = {
 *   create: (config) => ({ config, validate: () => true, toJSON: () => config }),
 * };
 * const service = new HeroService(mockFactory);
 * ```
 *
 * @example Safe parsing (no throw)
 * ```ts
 * const hero = service.tryGetHero(untrustedData);
 * if (hero) {
 *   // render hero
 * } else {
 *   // show fallback
 * }
 * ```
 */
export class HeroService {
  private factory: IHeroFactory;

  /**
   * @param factory - Custom factory implementing `IHeroFactory`.
   *                  Defaults to the built-in `HeroFactory`.
   */
  constructor(factory: IHeroFactory = new HeroFactory()) {
    this.factory = factory;
  }

  /**
   * Validates raw input and returns a typed `IHeroVariant`.
   *
   * @param rawConfig - Untyped data (e.g. `req.body`, DB document).
   * @returns A fully typed `IHeroVariant` instance.
   * @throws `ZodError` if validation fails.
   *
   * @example
   * ```ts
   * const hero = service.getHero({ variant: "video", videoUrl: "https://..." });
   * console.log(hero.config.variant); // "video"
   * ```
   */
  getHero(rawConfig: unknown): IHeroVariant {
    const result = validateHeroConfig(rawConfig);
    if (!result.success) {
      throw result.error;
    }
    return this.factory.create(result.data as HeroConfig);
  }

  /**
   * Safe version of {@link getHero} — returns `null` instead of throwing.
   *
   * @param rawConfig - Untyped data to validate and convert.
   * @returns An `IHeroVariant` if valid, or `null` if validation fails.
   *
   * @example
   * ```ts
   * const hero = service.tryGetHero(maybeConfig);
   * if (hero) {
   *   // safe to render
   * }
   * ```
   */
  tryGetHero(rawConfig: unknown): IHeroVariant | null {
    try {
      return this.getHero(rawConfig);
    } catch {
      return null;
    }
  }
}
