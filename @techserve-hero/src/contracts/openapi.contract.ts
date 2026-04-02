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
export const heroOpenApiContract = {
  openapi: "3.0.0",
  info: {
    title: "Hero Section API",
    version: "1.0.0",
    description:
      "Contract-driven API for CMS-managed hero section configurations.",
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
            schema: { type: "string", example: "home" },
          },
        ],
        responses: {
          200: {
            description: "Active hero configuration",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Hero" },
              },
            },
          },
          404: { description: "No active hero found for the given page" },
        },
      },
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
                  items: { $ref: "#/components/schemas/Hero" },
                },
              },
            },
          },
        },
      },
      post: {
        summary: "Create a new hero config (admin)",
        operationId: "createHero",
        tags: ["Admin"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/HeroInput" },
            },
          },
        },
        responses: {
          201: {
            description: "Hero config created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Hero" },
              },
            },
          },
          400: { description: "Validation error" },
        },
      },
    },
    "/api/v1/admin/heroes/{id}": {
      put: {
        summary: "Update a hero config (admin)",
        operationId: "updateHero",
        tags: ["Admin"],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/HeroInput" },
            },
          },
        },
        responses: {
          200: {
            description: "Updated hero config",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Hero" },
              },
            },
          },
          404: { description: "Hero config not found" },
        },
      },
      delete: {
        summary: "Delete a hero config (admin)",
        operationId: "deleteHero",
        tags: ["Admin"],
        parameters: [
          { name: "id", in: "path", required: true, schema: { type: "string" } },
        ],
        responses: {
          204: { description: "Deleted successfully" },
          404: { description: "Hero config not found" },
        },
      },
    },
  },
  components: {
    schemas: {
      Cta: {
        type: "object",
        required: ["text", "url"],
        properties: {
          text: { type: "string" },
          url: { type: "string", format: "uri" },
          type: { type: "string", enum: ["primary", "secondary", "ghost"] },
        },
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
            enum: ["carousel", "video", "gradient", "image", "solid"],
          },
          alignment: { type: "string", enum: ["left", "center", "right"] },
          animation: {
            type: "string",
            enum: ["fade", "slide", "stagger", "zoom"],
          },
          seo: { type: "object" },
          abTestGroup: { type: "string" },
          schedule: {
            type: "object",
            properties: {
              start: { type: "string", format: "date-time" },
              end: { type: "string", format: "date-time" },
            },
          },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      HeroInput: {
        oneOf: [
          { $ref: "#/components/schemas/CarouselHeroInput" },
          { $ref: "#/components/schemas/VideoHeroInput" },
          { $ref: "#/components/schemas/GradientHeroInput" },
          { $ref: "#/components/schemas/ImageHeroInput" },
          { $ref: "#/components/schemas/SolidHeroInput" },
        ],
        discriminator: {
          propertyName: "variant",
          mapping: {
            carousel: "#/components/schemas/CarouselHeroInput",
            video: "#/components/schemas/VideoHeroInput",
            gradient: "#/components/schemas/GradientHeroInput",
            image: "#/components/schemas/ImageHeroInput",
            solid: "#/components/schemas/SolidHeroInput",
          },
        },
      },
      CarouselHeroInput: {
        type: "object",
        required: ["variant", "slides"],
        properties: {
          variant: { type: "string", enum: ["carousel"] },
          alignment: { type: "string", enum: ["left", "center", "right"] },
          animation: {
            type: "string",
            enum: ["fade", "slide", "stagger", "zoom"],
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
                cta: { $ref: "#/components/schemas/Cta" },
              },
            },
          },
        },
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
              subtitle: { type: "string" },
            },
          },
          alignment: { type: "string", enum: ["left", "center", "right"] },
          cta: { $ref: "#/components/schemas/Cta" },
        },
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
          cta: { $ref: "#/components/schemas/Cta" },
        },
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
              subtitle: { type: "string" },
            },
          },
          alignment: { type: "string", enum: ["left", "center", "right"] },
          animation: {
            type: "string",
            enum: ["fade", "slide", "stagger", "zoom"],
          },
          cta: { $ref: "#/components/schemas/Cta" },
        },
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
            enum: ["fade", "slide", "stagger", "zoom"],
          },
          cta: { $ref: "#/components/schemas/Cta" },
        },
      },
    },
  },
} as const;

export type HeroOpenApiContract = typeof heroOpenApiContract;
