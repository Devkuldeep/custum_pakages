# @kuldeep-patel/hero

> Core Hero Section rendering engine — contracts, schemas, factory, and strategies for Next.js App Router + Admin CMS.

[![npm version](https://img.shields.io/npm/v/@kuldeep-patel/hero)](https://www.npmjs.com/package/@kuldeep-patel/hero)
[![license](https://img.shields.io/npm/l/@kuldeep-patel/hero)](./LICENSE)

---

## Features

- **5 Hero Variants** — Carousel, Video, Image, Gradient, Solid
- **Zod Validation** — Runtime schema validation for every variant
- **Factory Pattern** — Create typed hero instances from raw config
- **Strategy Pattern** — Pluggable CSS animation strategies (fade, slide, stagger, zoom)
- **Facade Service** — Single entry point with validation + factory in one call
- **Dependency Injection** — Swap factory implementations for testing or A/B testing
- **OpenAPI 3.0 Contract** — Ready-to-use API spec for your hero endpoints
- **TypeScript-first** — Full type safety with discriminated unions and IntelliSense
- **ESM + CJS** — Dual module output with `.d.ts` declarations

---

## Installation

```bash
npm install @kuldeep-patel/hero
```

```bash
yarn add @kuldeep-patel/hero
```

```bash
pnpm add @kuldeep-patel/hero
```

---

## Quick Start

```ts
import { HeroService, resolveAnimation } from "@kuldeep-patel/hero";

const service = new HeroService();

// Validate + create a typed hero from raw data (e.g. DB document, API body)
const hero = service.getHero({
  variant: "carousel",
  slides: [
    { title: "Welcome", image: "/hero1.png" },
    { title: "Explore", image: "/hero2.png" },
  ],
});

console.log(hero.config.variant); // "carousel"
console.log(hero.validate());     // true
console.log(hero.toJSON());       // { variant: "carousel", slides: [...] }

// Resolve animation CSS class
const cssClass = resolveAnimation(hero.config.animation).apply();
// → "animate-fade-in"
```

---

## Hero Variants

| Variant    | Key Fields                              | Use Case                      |
| ---------- | --------------------------------------- | ----------------------------- |
| `carousel` | `slides[]` (title, image, cta)          | Rotating banners              |
| `video`    | `videoUrl`, `overlay?`, `cta?`          | Background video hero         |
| `image`    | `imageUrl`, `overlay?`, `cta?`          | Static background image       |
| `gradient` | `gradient`, `title`, `subtitle?`, `cta?`| CSS gradient background       |
| `solid`    | `backgroundColor`, `title`, `subtitle?` | Flat color background         |

### Variant Constants

```ts
import { HERO_VARIANTS } from "@kuldeep-patel/hero";

HERO_VARIANTS.CAROUSEL  // "carousel"
HERO_VARIANTS.VIDEO     // "video"
HERO_VARIANTS.IMAGE     // "image"
HERO_VARIANTS.GRADIENT  // "gradient"
HERO_VARIANTS.SOLID     // "solid"
```

---

## API Reference

### `HeroService` (Facade)

The main entry point — validates raw data with Zod and creates typed hero instances.

```ts
import { HeroService } from "@kuldeep-patel/hero";

const service = new HeroService();
```

#### `service.getHero(rawConfig: unknown): IHeroVariant`

Validates input and returns a typed hero. **Throws `ZodError`** on invalid input.

```ts
const hero = service.getHero({
  variant: "video",
  videoUrl: "https://cdn.example.com/hero.mp4",
  overlay: { title: "Watch Our Story" },
});
```

#### `service.tryGetHero(rawConfig: unknown): IHeroVariant | null`

Safe version — returns `null` instead of throwing.

```ts
const hero = service.tryGetHero(untrustedData);
if (hero) {
  // render hero
} else {
  // show fallback
}
```

#### Dependency Injection

```ts
const mockFactory: IHeroFactory = {
  create: (config) => ({
    config,
    validate: () => true,
    toJSON: () => config,
  }),
};
const service = new HeroService(mockFactory);
```

---

### `HeroFactory`

Creates `IHeroVariant` instances from validated `HeroConfig` objects.

```ts
import { HeroFactory } from "@kuldeep-patel/hero";

// Static usage
const hero = HeroFactory.create({
  variant: "gradient",
  gradient: "linear-gradient(135deg, #667eea, #764ba2)",
  title: "Build Something Amazing",
});

// Instance usage
const factory = new HeroFactory();
const hero2 = factory.create({
  variant: "solid",
  backgroundColor: "#1a1a2e",
  title: "Simple & Clean",
});
```

---

### `validateHeroConfig(data: unknown)`

Standalone Zod validation — useful when you need the parse result without creating a hero object.

```ts
import { validateHeroConfig } from "@kuldeep-patel/hero";

const result = validateHeroConfig(req.body);

if (result.success) {
  console.log(result.data); // typed HeroConfig
} else {
  console.error(result.error.issues);
}
```

---

### Zod Schemas

Individual schemas for fine-grained validation or extending.

```ts
import {
  heroSchema,           // discriminated union of all variants
  carouselHeroSchema,
  videoHeroSchema,
  imageHeroSchema,
  gradientHeroSchema,
  solidHeroSchema,
  ctaSchema,
} from "@kuldeep-patel/hero";
```

---

### Animation Strategies

Pluggable animation strategies implementing `IAnimationStrategy`.

```ts
import {
  resolveAnimation,
  FadeAnimation,
  SlideAnimation,
  StaggerAnimation,
  ZoomAnimation,
} from "@kuldeep-patel/hero";

// Resolve by name (falls back to fade)
const strategy = resolveAnimation("slide");
strategy.apply();        // "animate-slide-up"
strategy.getKeyframes(); // { from: {...}, to: {...} }
```

| Animation | CSS Class           | Effect             |
| --------- | ------------------- | ------------------ |
| `fade`    | `animate-fade-in`   | Fade in            |
| `slide`   | `animate-slide-up`  | Slide up + fade    |
| `stagger` | `animate-stagger`   | Staggered entrance |
| `zoom`    | `animate-zoom-in`   | Zoom in + fade     |

#### With Framer Motion

```tsx
import { resolveAnimation } from "@kuldeep-patel/hero";
import { motion } from "framer-motion";

const { from, to } = resolveAnimation("slide").getKeyframes() as any;

<motion.div initial={from} animate={to}>
  <h1>{hero.config.title}</h1>
</motion.div>
```

---

### OpenAPI Contract

Full OpenAPI 3.0 spec for hero CRUD endpoints — use with Swagger UI, code generation, or API gateway config.

```ts
import { heroOpenApiContract } from "@kuldeep-patel/hero";

// Serve with swagger-ui-express
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(heroOpenApiContract));

// Or export as YAML
import yaml from "js-yaml";
fs.writeFileSync("openapi.yaml", yaml.dump(heroOpenApiContract));
```

---

## Usage with Next.js App Router

### API Route (Server)

```ts
// app/api/hero/route.ts
import { HeroService } from "@kuldeep-patel/hero";

const service = new HeroService();

export async function GET() {
  const config = await db.heroes.findOne({ page: "home", isActive: true });
  const hero = service.tryGetHero(config);

  if (!hero) {
    return Response.json({ error: "No active hero" }, { status: 404 });
  }

  return Response.json(hero.toJSON());
}

export async function POST(req: Request) {
  const body = await req.json();
  const hero = service.getHero(body); // throws ZodError if invalid
  await db.heroes.insertOne(hero.toJSON());
  return Response.json(hero.toJSON(), { status: 201 });
}
```

### Client Component

```tsx
// components/HeroSection.tsx
"use client";

import { resolveAnimation } from "@kuldeep-patel/hero";
import type { HeroConfig } from "@kuldeep-patel/hero";

export function HeroSection({ config }: { config: HeroConfig }) {
  const cssClass = resolveAnimation(config.animation).apply();

  switch (config.variant) {
    case "carousel":
      return (
        <div className={cssClass}>
          {config.slides.map((slide, i) => (
            <div key={i}>
              <h2>{slide.title}</h2>
              <img src={slide.image} alt={slide.title} />
            </div>
          ))}
        </div>
      );
    case "video":
      return (
        <div className={cssClass}>
          <video src={config.videoUrl} autoPlay muted loop />
          {config.overlay && <h2>{config.overlay.title}</h2>}
        </div>
      );
    // ... handle other variants
  }
}
```

---

## Types

All types are exported for use in your application:

```ts
import type {
  HeroVariantType,      // "carousel" | "video" | "image" | "gradient" | "solid"
  HeroConfig,           // Discriminated union of all variant configs
  CarouselHeroConfig,
  VideoHeroConfig,
  ImageHeroConfig,
  GradientHeroConfig,
  SolidHeroConfig,
  BaseHeroConfig,
  CarouselSlide,
  Cta,
  CtaType,
  Alignment,
  AnimationType,
  IHeroVariant,
  IHeroFactory,
  IAnimationStrategy,
  HeroSafeParseResult,
} from "@kuldeep-patel/hero";
```

---

## Architecture

```
@kuldeep-patel/hero
├── enums/          HERO_VARIANTS as const
├── types/          TypeScript types & discriminated unions
├── interfaces/     IHeroVariant, IHeroFactory, IAnimationStrategy
├── schemas/        Zod validation (per-variant + master union)
├── factory/        HeroFactory (Factory Pattern)
├── strategies/     Animation strategies (Strategy Pattern)
├── service/        HeroService facade (Facade Pattern + DI)
└── contracts/      OpenAPI 3.0 specification
```

**Design Principles:** SOLID, Factory Pattern, Strategy Pattern, Facade Pattern, Dependency Injection, Discriminated Unions.

---

## Requirements

- **Node.js** >= 18
- **TypeScript** >= 5.0 (recommended)
- **Zod** >= 4.0 (peer-compatible — included as dependency)

---

## License

ISC © [kuldeep](https://github.com/Devkuldeep)
