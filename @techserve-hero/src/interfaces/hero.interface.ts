import type { HeroConfig } from "../types/hero-config.types.js";

/**
 * Contract that every hero variant implementation must satisfy.
 *
 * The core package is **framework-agnostic** — React, Vue, or any renderer
 * consumes `IHeroVariant` and reads `.config` for rendering data.
 *
 * @typeParam T - The specific variant config type (auto-narrowed by factory).
 *
 * @example Reading config in a React component
 * ```tsx
 * function renderHero(hero: IHeroVariant) {
 *   if (!hero.validate()) return <FallbackHero />;
 *   const { config } = hero;
 *   // config is fully typed based on variant
 * }
 * ```
 *
 * @example Serializing back to JSON (e.g. for DB write)
 * ```ts
 * const json = hero.toJSON();
 * await db.collection("heroes").insertOne(json);
 * ```
 */
export interface IHeroVariant<T extends HeroConfig = HeroConfig> {
  /** The fully-typed hero configuration object. */
  readonly config: T;
  /**
   * Runtime guard — returns `false` when required fields are missing.
   *
   * @returns `true` if the config is valid for rendering.
   */
  validate(): boolean;
  /**
   * Serialise back to the plain config object (e.g. for DB writes).
   *
   * @returns A shallow copy of the config.
   */
  toJSON(): T;
}

/**
 * Contract for the hero factory that creates `IHeroVariant` instances.
 *
 * Implement this interface to provide a custom factory (e.g. for A/B testing,
 * plugin-based variants, or test doubles).
 *
 * @example Custom factory with logging
 * ```ts
 * class LoggingHeroFactory implements IHeroFactory {
 *   create(config: HeroConfig): IHeroVariant {
 *     console.log("Creating hero:", config.variant);
 *     return new HeroFactory().create(config);
 *   }
 * }
 * ```
 */
export interface IHeroFactory {
  /**
   * Creates a typed `IHeroVariant` from the given config.
   * @param config - A validated `HeroConfig` object.
   */
  create(config: HeroConfig): IHeroVariant;
}

/**
 * Strategy interface for hero entrance animations.
 *
 * Each animation type (fade, slide, stagger, zoom) implements this.
 * Use `resolveAnimation()` to get the right strategy at runtime.
 *
 * @example Using in a component
 * ```ts
 * import { resolveAnimation } from "@techserve/hero";
 *
 * const strategy = resolveAnimation("slide");
 * const className = strategy.apply();         // "animate-slide-up"
 * const keyframes = strategy.getKeyframes();  // { from: {...}, to: {...} }
 * ```
 */
export interface IAnimationStrategy {
  /**
   * Returns a CSS class name string (e.g. Tailwind or custom).
   * @returns A class name like `"animate-fade-in"`.
   */
  apply(): string;
  /**
   * Returns a keyframe map for JS-driven animation libraries (Framer Motion, GSAP, etc.).
   * @returns An object with `from` and `to` keyframe states.
   */
  getKeyframes(): Record<string, unknown>;
}
