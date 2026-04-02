// src/enums/hero-variant.enum.ts
var HERO_VARIANTS = {
  CAROUSEL: "carousel",
  VIDEO: "video",
  IMAGE: "image",
  GRADIENT: "gradient",
  SOLID: "solid"
};

// src/schemas/carousel.schema.ts
import { z } from "zod";
var ctaSchema = z.object({
  text: z.string().min(1, "CTA text is required"),
  url: z.string().url("CTA url must be a valid URL"),
  type: z.enum(["primary", "secondary", "ghost"]).optional()
});
var carouselSlideSchema = z.object({
  title: z.string().min(1, "Slide title is required"),
  subtitle: z.string().optional(),
  image: z.string().min(1, "Slide image path is required"),
  cta: ctaSchema.optional()
});
var carouselHeroSchema = z.object({
  variant: z.literal(HERO_VARIANTS.CAROUSEL),
  id: z.string().optional(),
  page: z.string().optional(),
  isActive: z.boolean().optional(),
  alignment: z.enum(["left", "center", "right"]).optional(),
  animation: z.enum(["fade", "slide", "stagger", "zoom"]).optional(),
  seo: z.record(z.string(), z.unknown()).optional(),
  abTestGroup: z.string().optional(),
  schedule: z.object({ start: z.string().optional(), end: z.string().optional() }).optional(),
  slides: z.array(carouselSlideSchema).min(1, "At least one slide is required")
});

// src/schemas/video.schema.ts
import { z as z2 } from "zod";
var videoOverlaySchema = z2.object({
  title: z2.string().min(1, "Overlay title is required"),
  subtitle: z2.string().optional()
});
var videoHeroSchema = z2.object({
  variant: z2.literal(HERO_VARIANTS.VIDEO),
  id: z2.string().optional(),
  page: z2.string().optional(),
  isActive: z2.boolean().optional(),
  alignment: z2.enum(["left", "center", "right"]).optional(),
  animation: z2.enum(["fade", "slide", "stagger", "zoom"]).optional(),
  seo: z2.record(z2.string(), z2.unknown()).optional(),
  abTestGroup: z2.string().optional(),
  schedule: z2.object({ start: z2.string().optional(), end: z2.string().optional() }).optional(),
  videoUrl: z2.string().url("videoUrl must be a valid URL"),
  overlay: videoOverlaySchema.optional(),
  cta: ctaSchema.optional()
});

// src/schemas/gradient.schema.ts
import { z as z3 } from "zod";
var gradientHeroSchema = z3.object({
  variant: z3.literal(HERO_VARIANTS.GRADIENT),
  id: z3.string().optional(),
  page: z3.string().optional(),
  isActive: z3.boolean().optional(),
  alignment: z3.enum(["left", "center", "right"]).optional(),
  animation: z3.enum(["fade", "slide", "stagger", "zoom"]).optional(),
  seo: z3.record(z3.string(), z3.unknown()).optional(),
  abTestGroup: z3.string().optional(),
  schedule: z3.object({ start: z3.string().optional(), end: z3.string().optional() }).optional(),
  gradient: z3.string().min(1, "Gradient CSS value is required"),
  title: z3.string().min(1, "Title is required"),
  subtitle: z3.string().optional(),
  cta: ctaSchema.optional()
});

// src/schemas/image.schema.ts
import { z as z4 } from "zod";
var imageOverlaySchema = z4.object({
  title: z4.string().min(1, "Overlay title is required"),
  subtitle: z4.string().optional()
});
var imageHeroSchema = z4.object({
  variant: z4.literal(HERO_VARIANTS.IMAGE),
  id: z4.string().optional(),
  page: z4.string().optional(),
  isActive: z4.boolean().optional(),
  alignment: z4.enum(["left", "center", "right"]).optional(),
  animation: z4.enum(["fade", "slide", "stagger", "zoom"]).optional(),
  seo: z4.record(z4.string(), z4.unknown()).optional(),
  abTestGroup: z4.string().optional(),
  schedule: z4.object({ start: z4.string().optional(), end: z4.string().optional() }).optional(),
  imageUrl: z4.string().min(1, "Image URL or path is required"),
  overlay: imageOverlaySchema.optional(),
  cta: ctaSchema.optional()
});

// src/schemas/solid.schema.ts
import { z as z5 } from "zod";
var solidHeroSchema = z5.object({
  variant: z5.literal(HERO_VARIANTS.SOLID),
  id: z5.string().optional(),
  page: z5.string().optional(),
  isActive: z5.boolean().optional(),
  alignment: z5.enum(["left", "center", "right"]).optional(),
  animation: z5.enum(["fade", "slide", "stagger", "zoom"]).optional(),
  seo: z5.record(z5.string(), z5.unknown()).optional(),
  abTestGroup: z5.string().optional(),
  schedule: z5.object({ start: z5.string().optional(), end: z5.string().optional() }).optional(),
  backgroundColor: z5.string().min(1, "Background color is required"),
  title: z5.string().min(1, "Title is required"),
  subtitle: z5.string().optional(),
  cta: ctaSchema.optional()
});

// src/schemas/hero.schema.ts
import { z as z6 } from "zod";
var heroSchema = z6.discriminatedUnion("variant", [
  carouselHeroSchema,
  videoHeroSchema,
  gradientHeroSchema,
  imageHeroSchema,
  solidHeroSchema
]);
function validateHeroConfig(input) {
  return heroSchema.safeParse(input);
}

// src/factory/hero.factory.ts
var CarouselHeroVariant = class {
  constructor(config) {
    this.config = config;
  }
  validate() {
    return Array.isArray(this.config.slides) && this.config.slides.length > 0;
  }
  toJSON() {
    return { ...this.config };
  }
};
var VideoHeroVariant = class {
  constructor(config) {
    this.config = config;
  }
  validate() {
    return typeof this.config.videoUrl === "string" && this.config.videoUrl.length > 0;
  }
  toJSON() {
    return { ...this.config };
  }
};
var GradientHeroVariant = class {
  constructor(config) {
    this.config = config;
  }
  validate() {
    return typeof this.config.gradient === "string" && this.config.gradient.length > 0 && typeof this.config.title === "string" && this.config.title.length > 0;
  }
  toJSON() {
    return { ...this.config };
  }
};
var ImageHeroVariant = class {
  constructor(config) {
    this.config = config;
  }
  validate() {
    return typeof this.config.imageUrl === "string" && this.config.imageUrl.length > 0;
  }
  toJSON() {
    return { ...this.config };
  }
};
var SolidHeroVariant = class {
  constructor(config) {
    this.config = config;
  }
  validate() {
    return typeof this.config.backgroundColor === "string" && this.config.backgroundColor.length > 0 && typeof this.config.title === "string" && this.config.title.length > 0;
  }
  toJSON() {
    return { ...this.config };
  }
};
var HeroFactory = class _HeroFactory {
  /**
   * Creates an `IHeroVariant` for the given config.
   *
   * @param config - A validated `HeroConfig` (use `heroSchema.parse()` first).
   * @returns A typed `IHeroVariant` matching the variant.
   * @throws Error if the variant is not recognized.
   */
  create(config) {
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
        const _exhaustive = config;
        throw new Error(
          `[HeroFactory] Unknown variant: ${_exhaustive.variant}`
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
  static create(config) {
    return new _HeroFactory().create(config);
  }
};

// src/strategies/animation.strategy.ts
var FadeAnimation = class {
  apply() {
    return "animate-fade-in";
  }
  getKeyframes() {
    return {
      from: { opacity: 0 },
      to: { opacity: 1 }
    };
  }
};
var SlideAnimation = class {
  apply() {
    return "animate-slide-up";
  }
  getKeyframes() {
    return {
      from: { transform: "translateY(20px)", opacity: 0 },
      to: { transform: "translateY(0)", opacity: 1 }
    };
  }
};
var StaggerAnimation = class {
  apply() {
    return "animate-stagger";
  }
  getKeyframes() {
    return {
      from: { opacity: 0, transform: "translateY(10px)" },
      to: { opacity: 1, transform: "translateY(0)" }
    };
  }
};
var ZoomAnimation = class {
  apply() {
    return "animate-zoom-in";
  }
  getKeyframes() {
    return {
      from: { transform: "scale(0.95)", opacity: 0 },
      to: { transform: "scale(1)", opacity: 1 }
    };
  }
};
var strategyMap = {
  fade: new FadeAnimation(),
  slide: new SlideAnimation(),
  stagger: new StaggerAnimation(),
  zoom: new ZoomAnimation()
};
function resolveAnimation(animation) {
  if (animation && animation in strategyMap) {
    return strategyMap[animation];
  }
  return strategyMap.fade;
}

// src/service/hero.service.ts
var HeroService = class {
  factory;
  /**
   * @param factory - Custom factory implementing `IHeroFactory`.
   *                  Defaults to the built-in `HeroFactory`.
   */
  constructor(factory = new HeroFactory()) {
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
  getHero(rawConfig) {
    const result = validateHeroConfig(rawConfig);
    if (!result.success) {
      throw result.error;
    }
    return this.factory.create(result.data);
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
  tryGetHero(rawConfig) {
    try {
      return this.getHero(rawConfig);
    } catch {
      return null;
    }
  }
};

// src/contracts/openapi.contract.ts
var heroOpenApiContract = {
  openapi: "3.0.0",
  info: {
    title: "Hero Section API",
    version: "1.0.0",
    description: "Contract-driven API for CMS-managed hero section configurations."
  },
  paths: {
    "/api/v1/heroes": {
      get: {
        summary: "Get the active hero config for a page",
        operationId: "getHero",
        tags: ["Hero"],
        parameters: [
          {
            name: "page",
            in: "query",
            required: true,
            schema: { type: "string", example: "home" }
          }
        ],
        responses: {
          200: {
            description: "Active hero configuration",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Hero" }
              }
            }
          },
          404: { description: "No active hero found for the given page" }
        }
      }
    },
    "/api/v1/admin/heroes": {
      get: {
        summary: "List all hero configs (admin)",
        operationId: "listHeroes",
        tags: ["Admin"],
        responses: {
          200: {
            description: "Array of hero configs",
            content: {
              "application/json": {
                schema: {
                  type: "array",
                  items: { $ref: "#/components/schemas/Hero" }
                }
              }
            }
          }
        }
      },
      post: {
        summary: "Create a new hero config (admin)",
        operationId: "createHero",
        tags: ["Admin"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/HeroInput" }
            }
          }
        },
        responses: {
          201: {
            description: "Hero config created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Hero" }
              }
            }
          },
          400: { description: "Validation error" }
        }
      }
    },
    "/api/v1/admin/heroes/{id}": {
      put: {
        summary: "Update a hero config (admin)",
        operationId: "updateHero",
        tags: ["Admin"],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } }
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/HeroInput" }
            }
          }
        },
        responses: {
          200: {
            description: "Updated hero config",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Hero" }
              }
            }
          },
          404: { description: "Hero config not found" }
        }
      },
      delete: {
        summary: "Delete a hero config (admin)",
        operationId: "deleteHero",
        tags: ["Admin"],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } }
        ],
        responses: {
          204: { description: "Deleted successfully" },
          404: { description: "Hero config not found" }
        }
      }
    }
  },
  components: {
    schemas: {
      Cta: {
        type: "object",
        required: ["text", "url"],
        properties: {
          text: { type: "string" },
          url: { type: "string", format: "uri" },
          type: { type: "string", enum: ["primary", "secondary", "ghost"] }
        }
      },
      Hero: {
        type: "object",
        required: ["id", "variant", "page", "isActive"],
        properties: {
          id: { type: "string" },
          page: { type: "string" },
          isActive: { type: "boolean" },
          variant: {
            type: "string",
            enum: ["carousel", "video", "gradient", "image", "solid"]
          },
          alignment: { type: "string", enum: ["left", "center", "right"] },
          animation: {
            type: "string",
            enum: ["fade", "slide", "stagger", "zoom"]
          },
          seo: { type: "object" },
          abTestGroup: { type: "string" },
          schedule: {
            type: "object",
            properties: {
              start: { type: "string", format: "date-time" },
              end: { type: "string", format: "date-time" }
            }
          },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" }
        }
      },
      HeroInput: {
        oneOf: [
          { $ref: "#/components/schemas/CarouselHeroInput" },
          { $ref: "#/components/schemas/VideoHeroInput" },
          { $ref: "#/components/schemas/GradientHeroInput" },
          { $ref: "#/components/schemas/ImageHeroInput" },
          { $ref: "#/components/schemas/SolidHeroInput" }
        ],
        discriminator: {
          propertyName: "variant",
          mapping: {
            carousel: "#/components/schemas/CarouselHeroInput",
            video: "#/components/schemas/VideoHeroInput",
            gradient: "#/components/schemas/GradientHeroInput",
            image: "#/components/schemas/ImageHeroInput",
            solid: "#/components/schemas/SolidHeroInput"
          }
        }
      },
      CarouselHeroInput: {
        type: "object",
        required: ["variant", "slides"],
        properties: {
          variant: { type: "string", enum: ["carousel"] },
          alignment: { type: "string", enum: ["left", "center", "right"] },
          animation: {
            type: "string",
            enum: ["fade", "slide", "stagger", "zoom"]
          },
          slides: {
            type: "array",
            minItems: 1,
            items: {
              type: "object",
              required: ["title", "image"],
              properties: {
                title: { type: "string" },
                subtitle: { type: "string" },
                image: { type: "string" },
                cta: { $ref: "#/components/schemas/Cta" }
              }
            }
          }
        }
      },
      VideoHeroInput: {
        type: "object",
        required: ["variant", "videoUrl"],
        properties: {
          variant: { type: "string", enum: ["video"] },
          videoUrl: { type: "string", format: "uri" },
          overlay: {
            type: "object",
            required: ["title"],
            properties: {
              title: { type: "string" },
              subtitle: { type: "string" }
            }
          },
          alignment: { type: "string", enum: ["left", "center", "right"] },
          cta: { $ref: "#/components/schemas/Cta" }
        }
      },
      GradientHeroInput: {
        type: "object",
        required: ["variant", "gradient", "title"],
        properties: {
          variant: { type: "string", enum: ["gradient"] },
          gradient: { type: "string", example: "linear-gradient(135deg, #667eea, #764ba2)" },
          title: { type: "string" },
          subtitle: { type: "string" },
          alignment: { type: "string", enum: ["left", "center", "right"] },
          cta: { $ref: "#/components/schemas/Cta" }
        }
      },
      ImageHeroInput: {
        type: "object",
        required: ["variant", "imageUrl"],
        properties: {
          variant: { type: "string", enum: ["image"] },
          imageUrl: { type: "string" },
          overlay: {
            type: "object",
            required: ["title"],
            properties: {
              title: { type: "string" },
              subtitle: { type: "string" }
            }
          },
          alignment: { type: "string", enum: ["left", "center", "right"] },
          animation: {
            type: "string",
            enum: ["fade", "slide", "stagger", "zoom"]
          },
          cta: { $ref: "#/components/schemas/Cta" }
        }
      },
      SolidHeroInput: {
        type: "object",
        required: ["variant", "backgroundColor", "title"],
        properties: {
          variant: { type: "string", enum: ["solid"] },
          backgroundColor: { type: "string", example: "#1a1a2e" },
          title: { type: "string" },
          subtitle: { type: "string" },
          alignment: { type: "string", enum: ["left", "center", "right"] },
          animation: {
            type: "string",
            enum: ["fade", "slide", "stagger", "zoom"]
          },
          cta: { $ref: "#/components/schemas/Cta" }
        }
      }
    }
  }
};
export {
  FadeAnimation,
  HERO_VARIANTS,
  HeroFactory,
  HeroService,
  SlideAnimation,
  StaggerAnimation,
  ZoomAnimation,
  carouselHeroSchema,
  carouselSlideSchema,
  ctaSchema,
  gradientHeroSchema,
  heroOpenApiContract,
  heroSchema,
  imageHeroSchema,
  imageOverlaySchema,
  resolveAnimation,
  solidHeroSchema,
  validateHeroConfig,
  videoHeroSchema,
  videoOverlaySchema
};
//# sourceMappingURL=index.js.map