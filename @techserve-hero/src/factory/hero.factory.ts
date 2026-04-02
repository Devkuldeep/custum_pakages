import { HERO_VARIANTS } from "../enums/hero-variant.enum.js";
import type {
  HeroConfig,
  CarouselHeroConfig,
  VideoHeroConfig,
  GradientHeroConfig,
  ImageHeroConfig,
  SolidHeroConfig,
} from "../types/hero-config.types.js";
import type { IHeroVariant, IHeroFactory } from "../interfaces/hero.interface.js";

// ─── Private variant implementations ─────────────────────────────────────────
// These classes live inside the factory module — consumers receive the
// IHeroVariant interface and never depend on the concrete classes.

class CarouselHeroVariant implements IHeroVariant<CarouselHeroConfig> {
  constructor(public readonly config: CarouselHeroConfig) {}

  validate(): boolean {
    return Array.isArray(this.config.slides) && this.config.slides.length > 0;
  }

  toJSON(): CarouselHeroConfig {
    return { ...this.config };
  }
}

class VideoHeroVariant implements IHeroVariant<VideoHeroConfig> {
  constructor(public readonly config: VideoHeroConfig) {}

  validate(): boolean {
    return typeof this.config.videoUrl === "string" && this.config.videoUrl.length > 0;
  }

  toJSON(): VideoHeroConfig {
    return { ...this.config };
  }
}

class GradientHeroVariant implements IHeroVariant<GradientHeroConfig> {
  constructor(public readonly config: GradientHeroConfig) {}

  validate(): boolean {
    return (
      typeof this.config.gradient === "string" &&
      this.config.gradient.length > 0 &&
      typeof this.config.title === "string" &&
      this.config.title.length > 0
    );
  }

  toJSON(): GradientHeroConfig {
    return { ...this.config };
  }
}

class ImageHeroVariant implements IHeroVariant<ImageHeroConfig> {
  constructor(public readonly config: ImageHeroConfig) {}

  validate(): boolean {
    return typeof this.config.imageUrl === "string" && this.config.imageUrl.length > 0;
  }

  toJSON(): ImageHeroConfig {
    return { ...this.config };
  }
}

class SolidHeroVariant implements IHeroVariant<SolidHeroConfig> {
  constructor(public readonly config: SolidHeroConfig) {}

  validate(): boolean {
    return (
      typeof this.config.backgroundColor === "string" &&
      this.config.backgroundColor.length > 0 &&
      typeof this.config.title === "string" &&
      this.config.title.length > 0
    );
  }

  toJSON(): SolidHeroConfig {
    return { ...this.config };
  }
}

// ─── HeroFactory ──────────────────────────────────────────────────────────────

/**
 * Creates typed `IHeroVariant` instances from a validated `HeroConfig`.
 *
 * Follows the **Factory Pattern** and **Open/Closed Principle** — adding
 * a new variant only requires a new class + one new `case` in the switch.
 *
 * @example Static usage (most common)
 * ```ts
 * import { HeroFactory } from "@techserve/hero";
 *
 * const hero = HeroFactory.create({
 *   variant: "carousel",
 *   slides: [{ title: "Hello", image: "/img.png" }],
 * });
 *
 * console.log(hero.validate());  // true
 * console.log(hero.config);      // typed CarouselHeroConfig
 * ```
 *
 * @example Instance usage (for dependency injection)
 * ```ts
 * const factory = new HeroFactory();
 * const hero = factory.create(configFromDB);
 * ```
 */
export class HeroFactory implements IHeroFactory {
  /**
   * Creates an `IHeroVariant` for the given config.
   *
   * @param config - A validated `HeroConfig` (use `heroSchema.parse()` first).
   * @returns A typed `IHeroVariant` matching the variant.
   * @throws Error if the variant is not recognized.
   */
  create(config: HeroConfig): IHeroVariant {
    switch (config.variant) {
      case HERO_VARIANTS.CAROUSEL:
        return new CarouselHeroVariant(config);
      case HERO_VARIANTS.VIDEO:
        return new VideoHeroVariant(config);
      case HERO_VARIANTS.GRADIENT:
        return new GradientHeroVariant(config);
      case HERO_VARIANTS.IMAGE:
        return new ImageHeroVariant(config);
      case HERO_VARIANTS.SOLID:
        return new SolidHeroVariant(config);
      default: {
        // Exhaustiveness check — TypeScript will error if a variant is missing.
        const _exhaustive: never = config;
        throw new Error(
          `[HeroFactory] Unknown variant: ${(_exhaustive as HeroConfig).variant}`
        );
      }
    }
  }

  /**
   * Static convenience method — no need to instantiate the factory.
   *
   * @param config - A validated `HeroConfig`.
   * @returns A typed `IHeroVariant`.
   *
   * @example
   * ```ts
   * const hero = HeroFactory.create(configFromDB);
   * const json = hero.toJSON(); // serialize back for DB write
   * ```
   */
  static create(config: HeroConfig): IHeroVariant {
    return new HeroFactory().create(config);
  }
}
