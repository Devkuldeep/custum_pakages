import { HERO_VARIANTS } from "../enums/hero-variant.enum.js";

// ─── Shared primitives ────────────────────────────────────────────────────────

/** Text alignment for hero content. */
export type Alignment = "left" | "center" | "right";

/** Built-in animation presets applied to hero entrance. */
export type AnimationType = "fade" | "slide" | "stagger" | "zoom";

/** Visual style of a CTA button. */
export type CtaType = "primary" | "secondary" | "ghost";

/**
 * Call-to-action button configuration.
 *
 * @example
 * ```ts
 * const cta: Cta = {
 *   text: "Get Started",
 *   url: "/signup",
 *   type: "primary",
 * };
 * ```
 */
export type Cta = {
  /** Button label text. */
  text: string;
  /** Navigation URL when clicked. */
  url: string;
  /** Visual style — defaults to `"primary"` in most themes. */
  type?: CtaType;
};

// ─── Base (fields every variant inherits) ────────────────────────────────────

/**
 * Shared fields inherited by every hero variant.
 *
 * @remarks
 * These fields are optional so a minimal config only requires `variant` +
 * variant-specific fields. The CMS admin panel populates the rest.
 *
 * @example
 * ```ts
 * const base: BaseHeroConfig = {
 *   page: "home",
 *   isActive: true,
 *   alignment: "center",
 *   animation: "fade",
 * };
 * ```
 */
export type BaseHeroConfig = {
  /** Unique identifier (usually from DB). */
  id?: string;
  /** Which page this hero belongs to, e.g. `"home"`, `"about"`. */
  page?: string;
  /** Whether this hero is currently live. */
  isActive?: boolean;
  /** Horizontal content alignment. */
  alignment?: Alignment;
  /** Entrance animation preset. */
  animation?: AnimationType;
  /** Arbitrary SEO metadata for the hero section. */
  seo?: Record<string, unknown>;
  /** A/B test group identifier. */
  abTestGroup?: string;
  /** Scheduled visibility window (ISO date strings). */
  schedule?: {
    start?: string;
    end?: string;
  };
  /** ISO timestamp — set by the server. */
  createdAt?: string;
  /** ISO timestamp — set by the server. */
  updatedAt?: string;
};

// ─── Carousel ─────────────────────────────────────────────────────────────────

/**
 * A single slide inside a carousel hero.
 *
 * @example
 * ```ts
 * const slide: CarouselSlide = {
 *   title: "Invest Smart",
 *   subtitle: "Grow your portfolio",
 *   image: "/hero/slide-1.png",
 *   cta: { text: "Learn More", url: "/invest" },
 * };
 * ```
 */
export type CarouselSlide = {
  title: string;
  subtitle?: string;
  image: string;
  cta?: Cta;
};

/**
 * Configuration for the **carousel** hero variant.
 *
 * @example
 * ```ts
 * const config: CarouselHeroConfig = {
 *   variant: "carousel",
 *   alignment: "center",
 *   animation: "slide",
 *   slides: [
 *     { title: "Welcome", image: "/hero1.png" },
 *     { title: "Explore", image: "/hero2.png" },
 *   ],
 * };
 * ```
 */
export type CarouselHeroConfig = BaseHeroConfig & {
  variant: typeof HERO_VARIANTS.CAROUSEL;
  slides: CarouselSlide[];
};

// ─── Video ────────────────────────────────────────────────────────────────────

/**
 * Overlay text displayed on top of the video.
 */
export type VideoOverlay = {
  title: string;
  subtitle?: string;
};

/**
 * Configuration for the **video** hero variant.
 *
 * @example
 * ```ts
 * const config: VideoHeroConfig = {
 *   variant: "video",
 *   videoUrl: "https://cdn.example.com/hero.mp4",
 *   overlay: { title: "Watch Our Story" },
 *   cta: { text: "Play", url: "/video" },
 * };
 * ```
 */
export type VideoHeroConfig = BaseHeroConfig & {
  variant: typeof HERO_VARIANTS.VIDEO;
  videoUrl: string;
  overlay?: VideoOverlay;
  cta?: Cta;
};

// ─── Gradient ─────────────────────────────────────────────────────────────────

/**
 * Configuration for the **gradient** hero variant.
 *
 * @example
 * ```ts
 * const config: GradientHeroConfig = {
 *   variant: "gradient",
 *   gradient: "linear-gradient(135deg, #667eea, #764ba2)",
 *   title: "Build Something Amazing",
 *   subtitle: "Start your journey today",
 * };
 * ```
 */
export type GradientHeroConfig = BaseHeroConfig & {
  variant: typeof HERO_VARIANTS.GRADIENT;
  gradient: string;
  title: string;
  subtitle?: string;
  cta?: Cta;
};

// ─── Image ────────────────────────────────────────────────────────────────────

/**
 * Overlay text displayed on top of the background image.
 */
export type ImageOverlay = {
  title: string;
  subtitle?: string;
};

/**
 * Configuration for the **image** hero variant.
 *
 * @example
 * ```ts
 * const config: ImageHeroConfig = {
 *   variant: "image",
 *   imageUrl: "/hero/background.jpg",
 *   overlay: { title: "Discover More", subtitle: "Scroll down" },
 *   alignment: "left",
 * };
 * ```
 */
export type ImageHeroConfig = BaseHeroConfig & {
  variant: typeof HERO_VARIANTS.IMAGE;
  imageUrl: string;
  overlay?: ImageOverlay;
  cta?: Cta;
};

// ─── Solid ────────────────────────────────────────────────────────────────────

/**
 * Configuration for the **solid** (flat background color) hero variant.
 *
 * @example
 * ```ts
 * const config: SolidHeroConfig = {
 *   variant: "solid",
 *   backgroundColor: "#1a1a2e",
 *   title: "Simple & Clean",
 *   cta: { text: "Get Started", url: "/start" },
 * };
 * ```
 */
export type SolidHeroConfig = BaseHeroConfig & {
  variant: typeof HERO_VARIANTS.SOLID;
  backgroundColor: string;
  title: string;
  subtitle?: string;
  cta?: Cta;
};

// ─── Union (the single type passed to HeroRenderer / HeroFactory) ─────────────

/**
 * Discriminated union of all hero variant configs.
 *
 * Pass this type to `HeroFactory.create()` or `HeroService.getHero()`.
 * TypeScript narrows the type automatically based on the `variant` field.
 *
 * @example Narrowing by variant
 * ```ts
 * function render(config: HeroConfig) {
 *   if (config.variant === "carousel") {
 *     // TypeScript knows config.slides exists here
 *     console.log(config.slides.length);
 *   }
 * }
 * ```
 */
export type HeroConfig =
  | CarouselHeroConfig
  | VideoHeroConfig
  | GradientHeroConfig
  | ImageHeroConfig
  | SolidHeroConfig;
