"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  FadeAnimation: () => FadeAnimation,
  HERO_VARIANTS: () => HERO_VARIANTS,
  HeroFactory: () => HeroFactory,
  HeroService: () => HeroService,
  SlideAnimation: () => SlideAnimation,
  StaggerAnimation: () => StaggerAnimation,
  ZoomAnimation: () => ZoomAnimation,
  carouselHeroSchema: () => carouselHeroSchema,
  carouselSlideSchema: () => carouselSlideSchema,
  ctaSchema: () => ctaSchema,
  gradientHeroSchema: () => gradientHeroSchema,
  heroOpenApiContract: () => heroOpenApiContract,
  heroSchema: () => heroSchema,
  imageHeroSchema: () => imageHeroSchema,
  imageOverlaySchema: () => imageOverlaySchema,
  resolveAnimation: () => resolveAnimation,
  solidHeroSchema: () => solidHeroSchema,
  validateHeroConfig: () => validateHeroConfig,
  videoHeroSchema: () => videoHeroSchema,
  videoOverlaySchema: () => videoOverlaySchema
});
module.exports = __toCommonJS(index_exports);

// src/enums/hero-variant.enum.ts
var HERO_VARIANTS = {
  CAROUSEL: "carousel",
  VIDEO: "video",
  IMAGE: "image",
  GRADIENT: "gradient",
  SOLID: "solid"
};

// src/schemas/carousel.schema.ts
var import_zod = require("zod");
var ctaSchema = import_zod.z.object({
  text: import_zod.z.string().min(1, "CTA text is required"),
  url: import_zod.z.string().url("CTA url must be a valid URL"),
  type: import_zod.z.enum(["primary", "secondary", "ghost"]).optional()
});
var carouselSlideSchema = import_zod.z.object({
  title: import_zod.z.string().min(1, "Slide title is required"),
  subtitle: import_zod.z.string().optional(),
  image: import_zod.z.string().min(1, "Slide image path is required"),
  cta: ctaSchema.optional()
});
var carouselHeroSchema = import_zod.z.object({
  variant: import_zod.z.literal(HERO_VARIANTS.CAROUSEL),
  id: import_zod.z.string().optional(),
  page: import_zod.z.string().optional(),
  isActive: import_zod.z.boolean().optional(),
  alignment: import_zod.z.enum(["left", "center", "right"]).optional(),
  animation: import_zod.z.enum(["fade", "slide", "stagger", "zoom"]).optional(),
  seo: import_zod.z.record(import_zod.z.string(), import_zod.z.unknown()).optional(),
  abTestGroup: import_zod.z.string().optional(),
  schedule: import_zod.z.object({ start: import_zod.z.string().optional(), end: import_zod.z.string().optional() }).optional(),
  slides: import_zod.z.array(carouselSlideSchema).min(1, "At least one slide is required")
});

// src/schemas/video.schema.ts
var import_zod2 = require("zod");
var videoOverlaySchema = import_zod2.z.object({
  title: import_zod2.z.string().min(1, "Overlay title is required"),
  subtitle: import_zod2.z.string().optional()
});
var videoHeroSchema = import_zod2.z.object({
  variant: import_zod2.z.literal(HERO_VARIANTS.VIDEO),
  id: import_zod2.z.string().optional(),
  page: import_zod2.z.string().optional(),
  isActive: import_zod2.z.boolean().optional(),
  alignment: import_zod2.z.enum(["left", "center", "right"]).optional(),
  animation: import_zod2.z.enum(["fade", "slide", "stagger", "zoom"]).optional(),
  seo: import_zod2.z.record(import_zod2.z.string(), import_zod2.z.unknown()).optional(),
  abTestGroup: import_zod2.z.string().optional(),
  schedule: import_zod2.z.object({ start: import_zod2.z.string().optional(), end: import_zod2.z.string().optional() }).optional(),
  videoUrl: import_zod2.z.string().url("videoUrl must be a valid URL"),
  overlay: videoOverlaySchema.optional(),
  cta: ctaSchema.optional()
});

// src/schemas/gradient.schema.ts
var import_zod3 = require("zod");
var gradientHeroSchema = import_zod3.z.object({
  variant: import_zod3.z.literal(HERO_VARIANTS.GRADIENT),
  id: import_zod3.z.string().optional(),
  page: import_zod3.z.string().optional(),
  isActive: import_zod3.z.boolean().optional(),
  alignment: import_zod3.z.enum(["left", "center", "right"]).optional(),
  animation: import_zod3.z.enum(["fade", "slide", "stagger", "zoom"]).optional(),
  seo: import_zod3.z.record(import_zod3.z.string(), import_zod3.z.unknown()).optional(),
  abTestGroup: import_zod3.z.string().optional(),
  schedule: import_zod3.z.object({ start: import_zod3.z.string().optional(), end: import_zod3.z.string().optional() }).optional(),
  gradient: import_zod3.z.string().min(1, "Gradient CSS value is required"),
  title: import_zod3.z.string().min(1, "Title is required"),
  subtitle: import_zod3.z.string().optional(),
  cta: ctaSchema.optional()
});

// src/schemas/image.schema.ts
var import_zod4 = require("zod");
var imageOverlaySchema = import_zod4.z.object({
  title: import_zod4.z.string().min(1, "Overlay title is required"),
  subtitle: import_zod4.z.string().optional()
});
var imageHeroSchema = import_zod4.z.object({
  variant: import_zod4.z.literal(HERO_VARIANTS.IMAGE),
  id: import_zod4.z.string().optional(),
  page: import_zod4.z.string().optional(),
  isActive: import_zod4.z.boolean().optional(),
  alignment: import_zod4.z.enum(["left", "center", "right"]).optional(),
  animation: import_zod4.z.enum(["fade", "slide", "stagger", "zoom"]).optional(),
  seo: import_zod4.z.record(import_zod4.z.string(), import_zod4.z.unknown()).optional(),
  abTestGroup: import_zod4.z.string().optional(),
  schedule: import_zod4.z.object({ start: import_zod4.z.string().optional(), end: import_zod4.z.string().optional() }).optional(),
  imageUrl: import_zod4.z.string().min(1, "Image URL or path is required"),
  overlay: imageOverlaySchema.optional(),
  cta: ctaSchema.optional()
});

// src/schemas/solid.schema.ts
var import_zod5 = require("zod");
var solidHeroSchema = import_zod5.z.object({
  variant: import_zod5.z.literal(HERO_VARIANTS.SOLID),
  id: import_zod5.z.string().optional(),
  page: import_zod5.z.string().optional(),
  isActive: import_zod5.z.boolean().optional(),
  alignment: import_zod5.z.enum(["left", "center", "right"]).optional(),
  animation: import_zod5.z.enum(["fade", "slide", "stagger", "zoom"]).optional(),
  seo: import_zod5.z.record(import_zod5.z.string(), import_zod5.z.unknown()).optional(),
  abTestGroup: import_zod5.z.string().optional(),
  schedule: import_zod5.z.object({ start: import_zod5.z.string().optional(), end: import_zod5.z.string().optional() }).optional(),
  backgroundColor: import_zod5.z.string().min(1, "Background color is required"),
  title: import_zod5.z.string().min(1, "Title is required"),
  subtitle: import_zod5.z.string().optional(),
  cta: ctaSchema.optional()
});

// src/schemas/hero.schema.ts
var import_zod6 = require("zod");
var heroSchema = import_zod6.z.discriminatedUnion("variant", [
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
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
});
//# sourceMappingURL=index.cjs.map