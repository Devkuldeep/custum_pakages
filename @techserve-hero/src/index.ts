// ─── Enums ────────────────────────────────────────────────────────────────────
export { HERO_VARIANTS } from "./enums/hero-variant.enum.js";
export type { HeroVariantType } from "./enums/hero-variant.enum.js";

// ─── Types ────────────────────────────────────────────────────────────────────
export type {
  Alignment,
  AnimationType,
  CtaType,
  Cta,
  BaseHeroConfig,
  CarouselSlide,
  CarouselHeroConfig,
  VideoOverlay,
  VideoHeroConfig,
  GradientHeroConfig,
  ImageOverlay,
  ImageHeroConfig,
  SolidHeroConfig,
  HeroConfig,
} from "./types/hero-config.types.js";

// ─── Interfaces ───────────────────────────────────────────────────────────────
export type {
  IHeroVariant,
  IHeroFactory,
  IAnimationStrategy,
} from "./interfaces/hero.interface.js";

// ─── Zod Schemas ──────────────────────────────────────────────────────────────
export {
  ctaSchema,
  carouselSlideSchema,
  carouselHeroSchema,
} from "./schemas/carousel.schema.js";
export type {
  CarouselHeroInput,
  CarouselHeroOutput,
} from "./schemas/carousel.schema.js";

export { videoOverlaySchema, videoHeroSchema } from "./schemas/video.schema.js";
export type { VideoHeroInput, VideoHeroOutput } from "./schemas/video.schema.js";

export { gradientHeroSchema } from "./schemas/gradient.schema.js";
export type {
  GradientHeroInput,
  GradientHeroOutput,
} from "./schemas/gradient.schema.js";

export {
  imageOverlaySchema,
  imageHeroSchema,
} from "./schemas/image.schema.js";
export type {
  ImageHeroInput,
  ImageHeroOutput,
} from "./schemas/image.schema.js";

export { solidHeroSchema } from "./schemas/solid.schema.js";
export type {
  SolidHeroInput,
  SolidHeroOutput,
} from "./schemas/solid.schema.js";

export {
  heroSchema,
  validateHeroConfig,
} from "./schemas/hero.schema.js";
export type {
  HeroSchemaInput,
  HeroSchemaOutput,
  HeroSafeParseResult,
} from "./schemas/hero.schema.js";

// ─── Factory ──────────────────────────────────────────────────────────────────
export { HeroFactory } from "./factory/hero.factory.js";

// ─── Animation Strategies ─────────────────────────────────────────────────────
export {
  FadeAnimation,
  SlideAnimation,
  StaggerAnimation,
  ZoomAnimation,
  resolveAnimation,
} from "./strategies/animation.strategy.js";

// ─── Service (Facade) ─────────────────────────────────────────────────────────
export { HeroService } from "./service/hero.service.js";

// ─── OpenAPI Contract ─────────────────────────────────────────────────────────
export { heroOpenApiContract } from "./contracts/openapi.contract.js";
export type { HeroOpenApiContract } from "./contracts/openapi.contract.js";
