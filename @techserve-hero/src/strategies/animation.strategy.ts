import type { IAnimationStrategy } from "../interfaces/hero.interface.js";
import type { AnimationType } from "../types/hero-config.types.js";

// ─── Concrete strategies ───────────────────────────────────────────────────────

/**
 * Fade-in animation strategy.
 *
 * @example
 * ```ts
 * const fade = new FadeAnimation();
 * fade.apply();        // "animate-fade-in"
 * fade.getKeyframes(); // { from: { opacity: 0 }, to: { opacity: 1 } }
 * ```
 */
export class FadeAnimation implements IAnimationStrategy {
  apply(): string {
    return "animate-fade-in";
  }
  getKeyframes(): Record<string, unknown> {
    return {
      from: { opacity: 0 },
      to: { opacity: 1 },
    };
  }
}

/**
 * Slide-up animation strategy.
 *
 * @example
 * ```ts
 * const slide = new SlideAnimation();
 * slide.apply(); // "animate-slide-up"
 * ```
 */
export class SlideAnimation implements IAnimationStrategy {
  apply(): string {
    return "animate-slide-up";
  }
  getKeyframes(): Record<string, unknown> {
    return {
      from: { transform: "translateY(20px)", opacity: 0 },
      to: { transform: "translateY(0)", opacity: 1 },
    };
  }
}

/**
 * Staggered entrance animation strategy.
 *
 * @example
 * ```ts
 * const stagger = new StaggerAnimation();
 * stagger.apply(); // "animate-stagger"
 * ```
 */
export class StaggerAnimation implements IAnimationStrategy {
  apply(): string {
    return "animate-stagger";
  }
  getKeyframes(): Record<string, unknown> {
    return {
      from: { opacity: 0, transform: "translateY(10px)" },
      to: { opacity: 1, transform: "translateY(0)" },
    };
  }
}

/**
 * Zoom-in animation strategy.
 *
 * @example
 * ```ts
 * const zoom = new ZoomAnimation();
 * zoom.apply(); // "animate-zoom-in"
 * ```
 */
export class ZoomAnimation implements IAnimationStrategy {
  apply(): string {
    return "animate-zoom-in";
  }
  getKeyframes(): Record<string, unknown> {
    return {
      from: { transform: "scale(0.95)", opacity: 0 },
      to: { transform: "scale(1)", opacity: 1 },
    };
  }
}

// ─── Strategy map ─────────────────────────────────────────────────────────────

const strategyMap: Record<AnimationType, IAnimationStrategy> = {
  fade: new FadeAnimation(),
  slide: new SlideAnimation(),
  stagger: new StaggerAnimation(),
  zoom: new ZoomAnimation(),
};

/**
 * Resolves the correct `IAnimationStrategy` for the given animation type.
 * Falls back to `FadeAnimation` if the type is unknown or undefined.
 *
 * @param animation - One of `"fade"`, `"slide"`, `"stagger"`, `"zoom"`, or `undefined`.
 * @returns The matching `IAnimationStrategy` instance.
 *
 * @example Getting a CSS class for a hero config
 * ```ts
 * import { resolveAnimation } from "@techserve/hero";
 *
 * const strategy = resolveAnimation(heroConfig.animation);
 * const cssClass = strategy.apply();
 * // → "animate-fade-in" | "animate-slide-up" | "animate-stagger" | "animate-zoom-in"
 * ```
 *
 * @example Using keyframes with Framer Motion
 * ```ts
 * import { resolveAnimation } from "@techserve/hero";
 * import { motion } from "framer-motion";
 *
 * const { from, to } = resolveAnimation("slide").getKeyframes() as any;
 * <motion.div initial={from} animate={to}>...</motion.div>
 * ```
 */
export function resolveAnimation(
  animation?: AnimationType | string
): IAnimationStrategy {
  if (animation && animation in strategyMap) {
    return strategyMap[animation as AnimationType];
  }
  return strategyMap.fade;
}
