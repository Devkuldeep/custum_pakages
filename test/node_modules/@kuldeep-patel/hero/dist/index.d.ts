import { z } from 'zod';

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
declare const HERO_VARIANTS: {
    readonly CAROUSEL: "carousel";
    readonly VIDEO: "video";
    readonly IMAGE: "image";
    readonly GRADIENT: "gradient";
    readonly SOLID: "solid";
};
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
type HeroVariantType = (typeof HERO_VARIANTS)[keyof typeof HERO_VARIANTS];

/** Text alignment for hero content. */
type Alignment = "left" | "center" | "right";
/** Built-in animation presets applied to hero entrance. */
type AnimationType = "fade" | "slide" | "stagger" | "zoom";
/** Visual style of a CTA button. */
type CtaType = "primary" | "secondary" | "ghost";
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
type Cta = {
    /** Button label text. */
    text: string;
    /** Navigation URL when clicked. */
    url: string;
    /** Visual style — defaults to `"primary"` in most themes. */
    type?: CtaType;
};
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
type BaseHeroConfig = {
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
type CarouselSlide = {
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
type CarouselHeroConfig = BaseHeroConfig & {
    variant: typeof HERO_VARIANTS.CAROUSEL;
    slides: CarouselSlide[];
};
/**
 * Overlay text displayed on top of the video.
 */
type VideoOverlay = {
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
type VideoHeroConfig = BaseHeroConfig & {
    variant: typeof HERO_VARIANTS.VIDEO;
    videoUrl: string;
    overlay?: VideoOverlay;
    cta?: Cta;
};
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
type GradientHeroConfig = BaseHeroConfig & {
    variant: typeof HERO_VARIANTS.GRADIENT;
    gradient: string;
    title: string;
    subtitle?: string;
    cta?: Cta;
};
/**
 * Overlay text displayed on top of the background image.
 */
type ImageOverlay = {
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
type ImageHeroConfig = BaseHeroConfig & {
    variant: typeof HERO_VARIANTS.IMAGE;
    imageUrl: string;
    overlay?: ImageOverlay;
    cta?: Cta;
};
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
type SolidHeroConfig = BaseHeroConfig & {
    variant: typeof HERO_VARIANTS.SOLID;
    backgroundColor: string;
    title: string;
    subtitle?: string;
    cta?: Cta;
};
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
type HeroConfig = CarouselHeroConfig | VideoHeroConfig | GradientHeroConfig | ImageHeroConfig | SolidHeroConfig;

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
interface IHeroVariant<T extends HeroConfig = HeroConfig> {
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
interface IHeroFactory {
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
interface IAnimationStrategy {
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
declare const ctaSchema: z.ZodObject<{
    text: z.ZodString;
    url: z.ZodString;
    type: z.ZodOptional<z.ZodEnum<{
        primary: "primary";
        secondary: "secondary";
        ghost: "ghost";
    }>>;
}, z.core.$strip>;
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
declare const carouselSlideSchema: z.ZodObject<{
    title: z.ZodString;
    subtitle: z.ZodOptional<z.ZodString>;
    image: z.ZodString;
    cta: z.ZodOptional<z.ZodObject<{
        text: z.ZodString;
        url: z.ZodString;
        type: z.ZodOptional<z.ZodEnum<{
            primary: "primary";
            secondary: "secondary";
            ghost: "ghost";
        }>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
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
declare const carouselHeroSchema: z.ZodObject<{
    variant: z.ZodLiteral<"carousel">;
    id: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    alignment: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
    }>>;
    animation: z.ZodOptional<z.ZodEnum<{
        fade: "fade";
        slide: "slide";
        stagger: "stagger";
        zoom: "zoom";
    }>>;
    seo: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    abTestGroup: z.ZodOptional<z.ZodString>;
    schedule: z.ZodOptional<z.ZodObject<{
        start: z.ZodOptional<z.ZodString>;
        end: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    slides: z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        subtitle: z.ZodOptional<z.ZodString>;
        image: z.ZodString;
        cta: z.ZodOptional<z.ZodObject<{
            text: z.ZodString;
            url: z.ZodString;
            type: z.ZodOptional<z.ZodEnum<{
                primary: "primary";
                secondary: "secondary";
                ghost: "ghost";
            }>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/** Input type for carousel hero — use in form data before Zod validation. */
type CarouselHeroInput = z.input<typeof carouselHeroSchema>;
/** Output type for carousel hero — the validated, parsed result. */
type CarouselHeroOutput = z.output<typeof carouselHeroSchema>;

/**
 * Zod schema for the video overlay text.
 */
declare const videoOverlaySchema: z.ZodObject<{
    title: z.ZodString;
    subtitle: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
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
declare const videoHeroSchema: z.ZodObject<{
    variant: z.ZodLiteral<"video">;
    id: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    alignment: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
    }>>;
    animation: z.ZodOptional<z.ZodEnum<{
        fade: "fade";
        slide: "slide";
        stagger: "stagger";
        zoom: "zoom";
    }>>;
    seo: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    abTestGroup: z.ZodOptional<z.ZodString>;
    schedule: z.ZodOptional<z.ZodObject<{
        start: z.ZodOptional<z.ZodString>;
        end: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    videoUrl: z.ZodString;
    overlay: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        subtitle: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    cta: z.ZodOptional<z.ZodObject<{
        text: z.ZodString;
        url: z.ZodString;
        type: z.ZodOptional<z.ZodEnum<{
            primary: "primary";
            secondary: "secondary";
            ghost: "ghost";
        }>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/** Input type for video hero — use in form data before Zod validation. */
type VideoHeroInput = z.input<typeof videoHeroSchema>;
/** Output type for video hero — the validated, parsed result. */
type VideoHeroOutput = z.output<typeof videoHeroSchema>;

/**
 * Zod schema for the **gradient** hero variant.
 *
 * Validates: `variant === "gradient"` + a CSS gradient string + title.
 *
 * @example
 * ```ts
 * import { gradientHeroSchema } from "@techserve/hero";
 *
 * const data = gradientHeroSchema.parse({
 *   variant: "gradient",
 *   gradient: "linear-gradient(135deg, #667eea, #764ba2)",
 *   title: "Build Something Amazing",
 * });
 * ```
 */
declare const gradientHeroSchema: z.ZodObject<{
    variant: z.ZodLiteral<"gradient">;
    id: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    alignment: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
    }>>;
    animation: z.ZodOptional<z.ZodEnum<{
        fade: "fade";
        slide: "slide";
        stagger: "stagger";
        zoom: "zoom";
    }>>;
    seo: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    abTestGroup: z.ZodOptional<z.ZodString>;
    schedule: z.ZodOptional<z.ZodObject<{
        start: z.ZodOptional<z.ZodString>;
        end: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    gradient: z.ZodString;
    title: z.ZodString;
    subtitle: z.ZodOptional<z.ZodString>;
    cta: z.ZodOptional<z.ZodObject<{
        text: z.ZodString;
        url: z.ZodString;
        type: z.ZodOptional<z.ZodEnum<{
            primary: "primary";
            secondary: "secondary";
            ghost: "ghost";
        }>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/** Input type for gradient hero — use in form data before Zod validation. */
type GradientHeroInput = z.input<typeof gradientHeroSchema>;
/** Output type for gradient hero — the validated, parsed result. */
type GradientHeroOutput = z.output<typeof gradientHeroSchema>;

/**
 * Zod schema for the image overlay text.
 */
declare const imageOverlaySchema: z.ZodObject<{
    title: z.ZodString;
    subtitle: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/**
 * Zod schema for the **image** hero variant.
 *
 * Validates: `variant === "image"` + an `imageUrl` string.
 *
 * @example
 * ```ts
 * import { imageHeroSchema } from "@techserve/hero";
 *
 * const data = imageHeroSchema.parse({
 *   variant: "image",
 *   imageUrl: "/hero/background.jpg",
 *   overlay: { title: "Discover More" },
 * });
 * ```
 */
declare const imageHeroSchema: z.ZodObject<{
    variant: z.ZodLiteral<"image">;
    id: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    alignment: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
    }>>;
    animation: z.ZodOptional<z.ZodEnum<{
        fade: "fade";
        slide: "slide";
        stagger: "stagger";
        zoom: "zoom";
    }>>;
    seo: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    abTestGroup: z.ZodOptional<z.ZodString>;
    schedule: z.ZodOptional<z.ZodObject<{
        start: z.ZodOptional<z.ZodString>;
        end: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    imageUrl: z.ZodString;
    overlay: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        subtitle: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    cta: z.ZodOptional<z.ZodObject<{
        text: z.ZodString;
        url: z.ZodString;
        type: z.ZodOptional<z.ZodEnum<{
            primary: "primary";
            secondary: "secondary";
            ghost: "ghost";
        }>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/** Input type for image hero — use in form data before Zod validation. */
type ImageHeroInput = z.input<typeof imageHeroSchema>;
/** Output type for image hero — the validated, parsed result. */
type ImageHeroOutput = z.output<typeof imageHeroSchema>;

/**
 * Zod schema for the **solid** (flat color background) hero variant.
 *
 * Validates: `variant === "solid"` + a `backgroundColor` + `title`.
 *
 * @example
 * ```ts
 * import { solidHeroSchema } from "@techserve/hero";
 *
 * const data = solidHeroSchema.parse({
 *   variant: "solid",
 *   backgroundColor: "#1a1a2e",
 *   title: "Clean Design",
 * });
 * ```
 */
declare const solidHeroSchema: z.ZodObject<{
    variant: z.ZodLiteral<"solid">;
    id: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    alignment: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
    }>>;
    animation: z.ZodOptional<z.ZodEnum<{
        fade: "fade";
        slide: "slide";
        stagger: "stagger";
        zoom: "zoom";
    }>>;
    seo: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    abTestGroup: z.ZodOptional<z.ZodString>;
    schedule: z.ZodOptional<z.ZodObject<{
        start: z.ZodOptional<z.ZodString>;
        end: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    backgroundColor: z.ZodString;
    title: z.ZodString;
    subtitle: z.ZodOptional<z.ZodString>;
    cta: z.ZodOptional<z.ZodObject<{
        text: z.ZodString;
        url: z.ZodString;
        type: z.ZodOptional<z.ZodEnum<{
            primary: "primary";
            secondary: "secondary";
            ghost: "ghost";
        }>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/** Input type for solid hero — use in form data before Zod validation. */
type SolidHeroInput = z.input<typeof solidHeroSchema>;
/** Output type for solid hero — the validated, parsed result. */
type SolidHeroOutput = z.output<typeof solidHeroSchema>;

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
declare const heroSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    variant: z.ZodLiteral<"carousel">;
    id: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    alignment: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
    }>>;
    animation: z.ZodOptional<z.ZodEnum<{
        fade: "fade";
        slide: "slide";
        stagger: "stagger";
        zoom: "zoom";
    }>>;
    seo: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    abTestGroup: z.ZodOptional<z.ZodString>;
    schedule: z.ZodOptional<z.ZodObject<{
        start: z.ZodOptional<z.ZodString>;
        end: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    slides: z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        subtitle: z.ZodOptional<z.ZodString>;
        image: z.ZodString;
        cta: z.ZodOptional<z.ZodObject<{
            text: z.ZodString;
            url: z.ZodString;
            type: z.ZodOptional<z.ZodEnum<{
                primary: "primary";
                secondary: "secondary";
                ghost: "ghost";
            }>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    variant: z.ZodLiteral<"video">;
    id: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    alignment: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
    }>>;
    animation: z.ZodOptional<z.ZodEnum<{
        fade: "fade";
        slide: "slide";
        stagger: "stagger";
        zoom: "zoom";
    }>>;
    seo: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    abTestGroup: z.ZodOptional<z.ZodString>;
    schedule: z.ZodOptional<z.ZodObject<{
        start: z.ZodOptional<z.ZodString>;
        end: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    videoUrl: z.ZodString;
    overlay: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        subtitle: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    cta: z.ZodOptional<z.ZodObject<{
        text: z.ZodString;
        url: z.ZodString;
        type: z.ZodOptional<z.ZodEnum<{
            primary: "primary";
            secondary: "secondary";
            ghost: "ghost";
        }>>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    variant: z.ZodLiteral<"gradient">;
    id: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    alignment: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
    }>>;
    animation: z.ZodOptional<z.ZodEnum<{
        fade: "fade";
        slide: "slide";
        stagger: "stagger";
        zoom: "zoom";
    }>>;
    seo: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    abTestGroup: z.ZodOptional<z.ZodString>;
    schedule: z.ZodOptional<z.ZodObject<{
        start: z.ZodOptional<z.ZodString>;
        end: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    gradient: z.ZodString;
    title: z.ZodString;
    subtitle: z.ZodOptional<z.ZodString>;
    cta: z.ZodOptional<z.ZodObject<{
        text: z.ZodString;
        url: z.ZodString;
        type: z.ZodOptional<z.ZodEnum<{
            primary: "primary";
            secondary: "secondary";
            ghost: "ghost";
        }>>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    variant: z.ZodLiteral<"image">;
    id: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    alignment: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
    }>>;
    animation: z.ZodOptional<z.ZodEnum<{
        fade: "fade";
        slide: "slide";
        stagger: "stagger";
        zoom: "zoom";
    }>>;
    seo: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    abTestGroup: z.ZodOptional<z.ZodString>;
    schedule: z.ZodOptional<z.ZodObject<{
        start: z.ZodOptional<z.ZodString>;
        end: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    imageUrl: z.ZodString;
    overlay: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        subtitle: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    cta: z.ZodOptional<z.ZodObject<{
        text: z.ZodString;
        url: z.ZodString;
        type: z.ZodOptional<z.ZodEnum<{
            primary: "primary";
            secondary: "secondary";
            ghost: "ghost";
        }>>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    variant: z.ZodLiteral<"solid">;
    id: z.ZodOptional<z.ZodString>;
    page: z.ZodOptional<z.ZodString>;
    isActive: z.ZodOptional<z.ZodBoolean>;
    alignment: z.ZodOptional<z.ZodEnum<{
        left: "left";
        center: "center";
        right: "right";
    }>>;
    animation: z.ZodOptional<z.ZodEnum<{
        fade: "fade";
        slide: "slide";
        stagger: "stagger";
        zoom: "zoom";
    }>>;
    seo: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    abTestGroup: z.ZodOptional<z.ZodString>;
    schedule: z.ZodOptional<z.ZodObject<{
        start: z.ZodOptional<z.ZodString>;
        end: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    backgroundColor: z.ZodString;
    title: z.ZodString;
    subtitle: z.ZodOptional<z.ZodString>;
    cta: z.ZodOptional<z.ZodObject<{
        text: z.ZodString;
        url: z.ZodString;
        type: z.ZodOptional<z.ZodEnum<{
            primary: "primary";
            secondary: "secondary";
            ghost: "ghost";
        }>>;
    }, z.core.$strip>>;
}, z.core.$strip>], "variant">;
/** The raw input type accepted by `heroSchema.parse()`. */
type HeroSchemaInput = z.input<typeof heroSchema>;
/** The validated output type returned by `heroSchema.parse()`. */
type HeroSchemaOutput = z.output<typeof heroSchema>;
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
declare function validateHeroConfig(input: unknown): z.ZodSafeParseResult<{
    variant: "carousel";
    slides: {
        title: string;
        image: string;
        subtitle?: string | undefined;
        cta?: {
            text: string;
            url: string;
            type?: "primary" | "secondary" | "ghost" | undefined;
        } | undefined;
    }[];
    id?: string | undefined;
    page?: string | undefined;
    isActive?: boolean | undefined;
    alignment?: "left" | "center" | "right" | undefined;
    animation?: "fade" | "slide" | "stagger" | "zoom" | undefined;
    seo?: Record<string, unknown> | undefined;
    abTestGroup?: string | undefined;
    schedule?: {
        start?: string | undefined;
        end?: string | undefined;
    } | undefined;
} | {
    variant: "video";
    videoUrl: string;
    id?: string | undefined;
    page?: string | undefined;
    isActive?: boolean | undefined;
    alignment?: "left" | "center" | "right" | undefined;
    animation?: "fade" | "slide" | "stagger" | "zoom" | undefined;
    seo?: Record<string, unknown> | undefined;
    abTestGroup?: string | undefined;
    schedule?: {
        start?: string | undefined;
        end?: string | undefined;
    } | undefined;
    overlay?: {
        title: string;
        subtitle?: string | undefined;
    } | undefined;
    cta?: {
        text: string;
        url: string;
        type?: "primary" | "secondary" | "ghost" | undefined;
    } | undefined;
} | {
    variant: "gradient";
    gradient: string;
    title: string;
    id?: string | undefined;
    page?: string | undefined;
    isActive?: boolean | undefined;
    alignment?: "left" | "center" | "right" | undefined;
    animation?: "fade" | "slide" | "stagger" | "zoom" | undefined;
    seo?: Record<string, unknown> | undefined;
    abTestGroup?: string | undefined;
    schedule?: {
        start?: string | undefined;
        end?: string | undefined;
    } | undefined;
    subtitle?: string | undefined;
    cta?: {
        text: string;
        url: string;
        type?: "primary" | "secondary" | "ghost" | undefined;
    } | undefined;
} | {
    variant: "image";
    imageUrl: string;
    id?: string | undefined;
    page?: string | undefined;
    isActive?: boolean | undefined;
    alignment?: "left" | "center" | "right" | undefined;
    animation?: "fade" | "slide" | "stagger" | "zoom" | undefined;
    seo?: Record<string, unknown> | undefined;
    abTestGroup?: string | undefined;
    schedule?: {
        start?: string | undefined;
        end?: string | undefined;
    } | undefined;
    overlay?: {
        title: string;
        subtitle?: string | undefined;
    } | undefined;
    cta?: {
        text: string;
        url: string;
        type?: "primary" | "secondary" | "ghost" | undefined;
    } | undefined;
} | {
    variant: "solid";
    backgroundColor: string;
    title: string;
    id?: string | undefined;
    page?: string | undefined;
    isActive?: boolean | undefined;
    alignment?: "left" | "center" | "right" | undefined;
    animation?: "fade" | "slide" | "stagger" | "zoom" | undefined;
    seo?: Record<string, unknown> | undefined;
    abTestGroup?: string | undefined;
    schedule?: {
        start?: string | undefined;
        end?: string | undefined;
    } | undefined;
    subtitle?: string | undefined;
    cta?: {
        text: string;
        url: string;
        type?: "primary" | "secondary" | "ghost" | undefined;
    } | undefined;
}>;
/** Return type of {@link validateHeroConfig}. */
type HeroSafeParseResult = ReturnType<typeof validateHeroConfig>;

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
declare class HeroFactory implements IHeroFactory {
    /**
     * Creates an `IHeroVariant` for the given config.
     *
     * @param config - A validated `HeroConfig` (use `heroSchema.parse()` first).
     * @returns A typed `IHeroVariant` matching the variant.
     * @throws Error if the variant is not recognized.
     */
    create(config: HeroConfig): IHeroVariant;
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
    static create(config: HeroConfig): IHeroVariant;
}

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
declare class FadeAnimation implements IAnimationStrategy {
    apply(): string;
    getKeyframes(): Record<string, unknown>;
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
declare class SlideAnimation implements IAnimationStrategy {
    apply(): string;
    getKeyframes(): Record<string, unknown>;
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
declare class StaggerAnimation implements IAnimationStrategy {
    apply(): string;
    getKeyframes(): Record<string, unknown>;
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
declare class ZoomAnimation implements IAnimationStrategy {
    apply(): string;
    getKeyframes(): Record<string, unknown>;
}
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
declare function resolveAnimation(animation?: AnimationType | string): IAnimationStrategy;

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
declare class HeroService {
    private factory;
    /**
     * @param factory - Custom factory implementing `IHeroFactory`.
     *                  Defaults to the built-in `HeroFactory`.
     */
    constructor(factory?: IHeroFactory);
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
    getHero(rawConfig: unknown): IHeroVariant;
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
    tryGetHero(rawConfig: unknown): IHeroVariant | null;
}

/**
 * Complete OpenAPI 3.0 specification for the Hero Section API.
 *
 * Use this object to auto-generate Swagger UI docs, validate requests,
 * or export as YAML for external API documentation tools.
 *
 * **Endpoints included:**
 * - `GET  /api/v1/heroes`          — Public: get active hero for a page
 * - `GET  /api/v1/admin/heroes`    — Admin: list all hero configs
 * - `POST /api/v1/admin/heroes`    — Admin: create a hero config
 * - `PUT  /api/v1/admin/heroes/:id` — Admin: update a hero config
 * - `DELETE /api/v1/admin/heroes/:id` — Admin: delete a hero config
 *
 * @example Express + swagger-ui-express
 * ```ts
 * import { heroOpenApiContract } from "@techserve/hero";
 * import swaggerUi from "swagger-ui-express";
 *
 * app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(heroOpenApiContract));
 * ```
 *
 * @example Export as YAML file
 * ```ts
 * import { heroOpenApiContract } from "@techserve/hero";
 * import yaml from "js-yaml";
 * import fs from "fs";
 *
 * fs.writeFileSync("openapi.yaml", yaml.dump(heroOpenApiContract));
 * ```
 *
 * @example Next.js API route (programmatic access)
 * ```ts
 * import { heroOpenApiContract } from "@techserve/hero";
 *
 * export async function GET() {
 *   return Response.json(heroOpenApiContract);
 * }
 * ```
 */
declare const heroOpenApiContract: {
    readonly openapi: "3.0.0";
    readonly info: {
        readonly title: "Hero Section API";
        readonly version: "1.0.0";
        readonly description: "Contract-driven API for CMS-managed hero section configurations.";
    };
    readonly paths: {
        readonly "/api/v1/heroes": {
            readonly get: {
                readonly summary: "Get the active hero config for a page";
                readonly operationId: "getHero";
                readonly tags: readonly ["Hero"];
                readonly parameters: readonly [{
                    readonly name: "page";
                    readonly in: "query";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                        readonly example: "home";
                    };
                }];
                readonly responses: {
                    readonly 200: {
                        readonly description: "Active hero configuration";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Hero";
                                };
                            };
                        };
                    };
                    readonly 404: {
                        readonly description: "No active hero found for the given page";
                    };
                };
            };
        };
        readonly "/api/v1/admin/heroes": {
            readonly get: {
                readonly summary: "List all hero configs (admin)";
                readonly operationId: "listHeroes";
                readonly tags: readonly ["Admin"];
                readonly responses: {
                    readonly 200: {
                        readonly description: "Array of hero configs";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly type: "array";
                                    readonly items: {
                                        readonly $ref: "#/components/schemas/Hero";
                                    };
                                };
                            };
                        };
                    };
                };
            };
            readonly post: {
                readonly summary: "Create a new hero config (admin)";
                readonly operationId: "createHero";
                readonly tags: readonly ["Admin"];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly $ref: "#/components/schemas/HeroInput";
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly 201: {
                        readonly description: "Hero config created";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Hero";
                                };
                            };
                        };
                    };
                    readonly 400: {
                        readonly description: "Validation error";
                    };
                };
            };
        };
        readonly "/api/v1/admin/heroes/{id}": {
            readonly put: {
                readonly summary: "Update a hero config (admin)";
                readonly operationId: "updateHero";
                readonly tags: readonly ["Admin"];
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                    };
                }];
                readonly requestBody: {
                    readonly required: true;
                    readonly content: {
                        readonly "application/json": {
                            readonly schema: {
                                readonly $ref: "#/components/schemas/HeroInput";
                            };
                        };
                    };
                };
                readonly responses: {
                    readonly 200: {
                        readonly description: "Updated hero config";
                        readonly content: {
                            readonly "application/json": {
                                readonly schema: {
                                    readonly $ref: "#/components/schemas/Hero";
                                };
                            };
                        };
                    };
                    readonly 404: {
                        readonly description: "Hero config not found";
                    };
                };
            };
            readonly delete: {
                readonly summary: "Delete a hero config (admin)";
                readonly operationId: "deleteHero";
                readonly tags: readonly ["Admin"];
                readonly parameters: readonly [{
                    readonly name: "id";
                    readonly in: "path";
                    readonly required: true;
                    readonly schema: {
                        readonly type: "string";
                    };
                }];
                readonly responses: {
                    readonly 204: {
                        readonly description: "Deleted successfully";
                    };
                    readonly 404: {
                        readonly description: "Hero config not found";
                    };
                };
            };
        };
    };
    readonly components: {
        readonly schemas: {
            readonly Cta: {
                readonly type: "object";
                readonly required: readonly ["text", "url"];
                readonly properties: {
                    readonly text: {
                        readonly type: "string";
                    };
                    readonly url: {
                        readonly type: "string";
                        readonly format: "uri";
                    };
                    readonly type: {
                        readonly type: "string";
                        readonly enum: readonly ["primary", "secondary", "ghost"];
                    };
                };
            };
            readonly Hero: {
                readonly type: "object";
                readonly required: readonly ["id", "variant", "page", "isActive"];
                readonly properties: {
                    readonly id: {
                        readonly type: "string";
                    };
                    readonly page: {
                        readonly type: "string";
                    };
                    readonly isActive: {
                        readonly type: "boolean";
                    };
                    readonly variant: {
                        readonly type: "string";
                        readonly enum: readonly ["carousel", "video", "gradient", "image", "solid"];
                    };
                    readonly alignment: {
                        readonly type: "string";
                        readonly enum: readonly ["left", "center", "right"];
                    };
                    readonly animation: {
                        readonly type: "string";
                        readonly enum: readonly ["fade", "slide", "stagger", "zoom"];
                    };
                    readonly seo: {
                        readonly type: "object";
                    };
                    readonly abTestGroup: {
                        readonly type: "string";
                    };
                    readonly schedule: {
                        readonly type: "object";
                        readonly properties: {
                            readonly start: {
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                            readonly end: {
                                readonly type: "string";
                                readonly format: "date-time";
                            };
                        };
                    };
                    readonly createdAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                    readonly updatedAt: {
                        readonly type: "string";
                        readonly format: "date-time";
                    };
                };
            };
            readonly HeroInput: {
                readonly oneOf: readonly [{
                    readonly $ref: "#/components/schemas/CarouselHeroInput";
                }, {
                    readonly $ref: "#/components/schemas/VideoHeroInput";
                }, {
                    readonly $ref: "#/components/schemas/GradientHeroInput";
                }, {
                    readonly $ref: "#/components/schemas/ImageHeroInput";
                }, {
                    readonly $ref: "#/components/schemas/SolidHeroInput";
                }];
                readonly discriminator: {
                    readonly propertyName: "variant";
                    readonly mapping: {
                        readonly carousel: "#/components/schemas/CarouselHeroInput";
                        readonly video: "#/components/schemas/VideoHeroInput";
                        readonly gradient: "#/components/schemas/GradientHeroInput";
                        readonly image: "#/components/schemas/ImageHeroInput";
                        readonly solid: "#/components/schemas/SolidHeroInput";
                    };
                };
            };
            readonly CarouselHeroInput: {
                readonly type: "object";
                readonly required: readonly ["variant", "slides"];
                readonly properties: {
                    readonly variant: {
                        readonly type: "string";
                        readonly enum: readonly ["carousel"];
                    };
                    readonly alignment: {
                        readonly type: "string";
                        readonly enum: readonly ["left", "center", "right"];
                    };
                    readonly animation: {
                        readonly type: "string";
                        readonly enum: readonly ["fade", "slide", "stagger", "zoom"];
                    };
                    readonly slides: {
                        readonly type: "array";
                        readonly minItems: 1;
                        readonly items: {
                            readonly type: "object";
                            readonly required: readonly ["title", "image"];
                            readonly properties: {
                                readonly title: {
                                    readonly type: "string";
                                };
                                readonly subtitle: {
                                    readonly type: "string";
                                };
                                readonly image: {
                                    readonly type: "string";
                                };
                                readonly cta: {
                                    readonly $ref: "#/components/schemas/Cta";
                                };
                            };
                        };
                    };
                };
            };
            readonly VideoHeroInput: {
                readonly type: "object";
                readonly required: readonly ["variant", "videoUrl"];
                readonly properties: {
                    readonly variant: {
                        readonly type: "string";
                        readonly enum: readonly ["video"];
                    };
                    readonly videoUrl: {
                        readonly type: "string";
                        readonly format: "uri";
                    };
                    readonly overlay: {
                        readonly type: "object";
                        readonly required: readonly ["title"];
                        readonly properties: {
                            readonly title: {
                                readonly type: "string";
                            };
                            readonly subtitle: {
                                readonly type: "string";
                            };
                        };
                    };
                    readonly alignment: {
                        readonly type: "string";
                        readonly enum: readonly ["left", "center", "right"];
                    };
                    readonly cta: {
                        readonly $ref: "#/components/schemas/Cta";
                    };
                };
            };
            readonly GradientHeroInput: {
                readonly type: "object";
                readonly required: readonly ["variant", "gradient", "title"];
                readonly properties: {
                    readonly variant: {
                        readonly type: "string";
                        readonly enum: readonly ["gradient"];
                    };
                    readonly gradient: {
                        readonly type: "string";
                        readonly example: "linear-gradient(135deg, #667eea, #764ba2)";
                    };
                    readonly title: {
                        readonly type: "string";
                    };
                    readonly subtitle: {
                        readonly type: "string";
                    };
                    readonly alignment: {
                        readonly type: "string";
                        readonly enum: readonly ["left", "center", "right"];
                    };
                    readonly cta: {
                        readonly $ref: "#/components/schemas/Cta";
                    };
                };
            };
            readonly ImageHeroInput: {
                readonly type: "object";
                readonly required: readonly ["variant", "imageUrl"];
                readonly properties: {
                    readonly variant: {
                        readonly type: "string";
                        readonly enum: readonly ["image"];
                    };
                    readonly imageUrl: {
                        readonly type: "string";
                    };
                    readonly overlay: {
                        readonly type: "object";
                        readonly required: readonly ["title"];
                        readonly properties: {
                            readonly title: {
                                readonly type: "string";
                            };
                            readonly subtitle: {
                                readonly type: "string";
                            };
                        };
                    };
                    readonly alignment: {
                        readonly type: "string";
                        readonly enum: readonly ["left", "center", "right"];
                    };
                    readonly animation: {
                        readonly type: "string";
                        readonly enum: readonly ["fade", "slide", "stagger", "zoom"];
                    };
                    readonly cta: {
                        readonly $ref: "#/components/schemas/Cta";
                    };
                };
            };
            readonly SolidHeroInput: {
                readonly type: "object";
                readonly required: readonly ["variant", "backgroundColor", "title"];
                readonly properties: {
                    readonly variant: {
                        readonly type: "string";
                        readonly enum: readonly ["solid"];
                    };
                    readonly backgroundColor: {
                        readonly type: "string";
                        readonly example: "#1a1a2e";
                    };
                    readonly title: {
                        readonly type: "string";
                    };
                    readonly subtitle: {
                        readonly type: "string";
                    };
                    readonly alignment: {
                        readonly type: "string";
                        readonly enum: readonly ["left", "center", "right"];
                    };
                    readonly animation: {
                        readonly type: "string";
                        readonly enum: readonly ["fade", "slide", "stagger", "zoom"];
                    };
                    readonly cta: {
                        readonly $ref: "#/components/schemas/Cta";
                    };
                };
            };
        };
    };
};
type HeroOpenApiContract = typeof heroOpenApiContract;

export { type Alignment, type AnimationType, type BaseHeroConfig, type CarouselHeroConfig, type CarouselHeroInput, type CarouselHeroOutput, type CarouselSlide, type Cta, type CtaType, FadeAnimation, type GradientHeroConfig, type GradientHeroInput, type GradientHeroOutput, HERO_VARIANTS, type HeroConfig, HeroFactory, type HeroOpenApiContract, type HeroSafeParseResult, type HeroSchemaInput, type HeroSchemaOutput, HeroService, type HeroVariantType, type IAnimationStrategy, type IHeroFactory, type IHeroVariant, type ImageHeroConfig, type ImageHeroInput, type ImageHeroOutput, type ImageOverlay, SlideAnimation, type SolidHeroConfig, type SolidHeroInput, type SolidHeroOutput, StaggerAnimation, type VideoHeroConfig, type VideoHeroInput, type VideoHeroOutput, type VideoOverlay, ZoomAnimation, carouselHeroSchema, carouselSlideSchema, ctaSchema, gradientHeroSchema, heroOpenApiContract, heroSchema, imageHeroSchema, imageOverlaySchema, resolveAnimation, solidHeroSchema, validateHeroConfig, videoHeroSchema, videoOverlaySchema };
