# Edvantae website update notes — 24 December 2026

This handoff documents the supplied Edvantae Next.js website update. The existing App Router structure, route definitions, static content, navigation interactions, form behavior, and business logic were retained unless specifically noted below.

## 1. Design direction and reference boundary

- Edvantae remains the brand source of truth: retain its blue palette, logo, typography, copy, routes, and content structure.
- The Electoral College project is a narrow visual reference only. Borrowed concepts are limited to circular/radial decoration and the translucent, blurred navbar surface. Do not copy its green palette, party identity, typography, page composition, content, or unrelated styling.
- The homepage remains white and keeps its own hero treatment. All non-homepage hero sections receive individual local background imagery.
- Keep the existing content and business logic. Use generated media as dummy artwork only, not as proof of real clients, deployments, or product screens.

## 2. Shared shell, page canvas, and navigation

**Files**
- `src/components/layout/site-shell.tsx`
- `src/app/globals.css`
- `src/components/navigation/site-navigation.module.css`

**Changes**
- Retained the centered fixed navbar overlay so inner hero sections begin at the top of the page, with responsive top padding protecting the hero copy from the navbar.
- Refined the glass navbar with a translucent white surface, backdrop blur/saturation, subtle border, and shadow. The scrolled state increases the frosted-glass treatment.
- Kept existing navigation menus, keyboard handling, responsive breakpoints, and mobile menu behavior.
- Kept the homepage canvas white and the other site page canvas in Edvantae blue.
- Removed the old generic inner-hero SVG background override so each page module can use its own image.

## 3. Local dummy media and image references

**Files**
- `src/data/media.json`
- `src/data/homepage.json`
- `src/data/services.json`
- `src/data/industries.json`
- `src/data/portfolio.json`
- `src/data/insights.json`
- `src/data/seo.json`
- `public/images/generated/`
- `public/images/heroes/`

**Changes**
- Replaced the service, industry, portfolio, insight, homepage poster, and social-preview image placeholders with original generated JPEGs stored locally in `public/images/generated/`.
- Added 12 page-specific 1920×1080 hero backgrounds under `public/images/heroes/`:
  - `about.jpg`
  - `services.jpg`
  - `industries.jpg`
  - `insights.jpg`
  - `portfolio.jpg`
  - `careers.jpg`
  - `contact.jpg`
  - `leadership.jpg`
  - `career-detail.jpg`
  - `article.jpg`
  - `portfolio-detail.jpg`
  - `service-detail.jpg`
- The homepage is intentionally excluded from the inner-page hero background treatment. It uses a local desktop poster and a dedicated mobile poster, with a static-image fallback and no placeholder video.
- Updated the media manifest and content references so paths, MIME types, dimensions, alt text, and placeholder flags agree. The media catalog now contains 37 assets and the JSON content files contain 31 asset references.
- Reused the actual Edvantae logo mark for the wordmark reference instead of fabricating a new logo.
- Removed the unused placeholder SVG directory, the obsolete generic hero SVG, and the old placeholder hero video.
- The company-profile PDF remains a clearly identified document placeholder; it is not an image and has not been represented as an approved company publication.

**Portfolio honesty note**
- The OneCampus cover and dashboard visuals are illustrative concept artwork, not screenshots captured from the live OneCampus product. Their alt text states this distinction. Replace them with approved product captures before presenting them as actual UI.

**Media provenance**
- The new images are original AI-generated dummy artwork. They are stored locally and do not require external image URLs or third-party stock-image licensing.
- Replace dummy visuals with approved photography, licensed stock, or genuine product captures when available.

## 4. Hero backgrounds and readability

**Files**
- `src/components/about/about-page.module.css`
- `src/components/services/services-overview.module.css`
- `src/components/services/service-detail.module.css`
- `src/components/industries/industries-page.module.css`
- `src/components/insights/insights.module.css`
- `src/components/insights/article.module.css`
- `src/components/portfolio/portfolio.module.css`
- `src/components/portfolio/portfolio-detail.module.css`
- `src/components/careers/careers.module.css`
- `src/components/careers/career-vacancy.module.css`
- `src/components/contact/contact.module.css`
- `src/components/leadership/leadership-page.module.css`

Each inner-page hero uses its own local photograph with a layered Edvantae-blue overlay. Hero headings, supporting copy, metadata, and breadcrumb links use high-contrast light text. The background is decorative and does not replace or alter page copy.

## 5. Lighter blue gradients and circular CTA details

**Files**
- `src/styles/tokens.css`
- `src/components/ui/button.tsx`
- `src/components/homepage/homepage-hero.module.css`
- `src/components/homepage/homepage-trust-sections.module.css`
- `src/components/navigation/site-navigation.module.css`
- `src/app/globals.css`

**Changes**
- Updated `--gradient-brand` to begin with a lighter blue and transition toward Edvantae primary blue, reducing the dominance of navy/dark blue.
- Adjusted primary hover/active states toward the lighter Edvantae blue range without replacing the brand palette.
- Added restrained circular rings and radial highlights to primary blue buttons, the navbar CTA, and inset CTA surfaces.
- Existing CTA panels retain their rounded, inset presentation and subtle shadows. Secondary/neutral buttons remain neutral.
- Circular elements are decorative only and do not intercept pointer input or alter layout flow.

## 6. Previous requested homepage and CTA refinements retained

- The homepage project CTA/newsletter treatment remains inset from the page edges with rounded corners, gradient surfaces, soft shadows, and circular accents.
- The redundant homepage corporate information section remains removed from the homepage render; corporate identity content remains on the About page.
- The landing page retains its white canvas and its own full-height hero treatment.
- Existing form and navigation logic was not intentionally changed.

## 7. Validation performed in this environment

| Check | Result | Notes |
|---|---|---|
| `node scripts/validate-media.mjs` | PASS | Validated 37 media assets and 31 JSON media references. |
| JSON parsing | PASS | All JSON files in `src/data` parsed successfully. |
| Local asset audit | PASS | All registered image paths resolve inside `public/`; no external image URLs are used by the media catalog. |
| Placeholder-reference audit | PASS | No image placeholder references remain in content JSON. The company-profile PDF document placeholder remains intentionally. |
| TypeScript check | BLOCKED | Project dependencies are not installed in this working environment. Missing `next`, `react`, and Node type packages caused cascading errors; this is not a valid code-level typecheck. |
| ESLint | NOT RUN | Project dependencies are not installed in this working environment. |
| Production build | NOT RUN | Project dependencies are not installed in this working environment. |
| Dedicated unit/integration tests | NOT CONFIGURED | The supplied `package.json` does not define a test script or test framework. |

No claim is made that the complete production build, lint, or automated test suite passed. Run those checks locally after dependency installation. The earlier Windows `npm ci` `EPERM` issue should be resolved before relying on missing `tsc`/`eslint` command results.

## 8. Local verification guide

From the project root:

```bash
npm ci
npm run validate:media
npm run typecheck
npm run lint
npm run build
npm run dev
```

If `npm ci` fails on Windows with `EPERM` while unlinking a native module, close VS Code and all Node/Next processes, remove `node_modules`, and retry. Do not delete `package-lock.json`. The original package manifest uses ESLint 10 while the installed Next ESLint plugins may require ESLint 9; if the peer conflict persists, align the local dependency and lockfile to ESLint 9 as a separate dependency correction.

Visual checks:
1. `/` — white background, homepage hero image loads, mobile poster is selected at narrow widths, fixed glass navbar remains readable, and hero actions work.
2. `/about`, `/services`, `/industries`, `/insights`, `/portfolio`, `/careers`, `/contact`, `/about/leadership`, and detail routes — each hero uses its own image, blue contrast overlay, and readable text.
3. Scroll each page — navbar glass effect strengthens; dropdowns, Escape handling, outside-click, keyboard focus, and mobile menu continue working.
4. CTA sections and blue buttons — verify lighter gradient, circular accents, rounded corners, shadows, hover/focus/disabled states, and no clipping.
5. Portfolio — ensure the illustrative concept visuals are not described as genuine live-product screenshots.
6. Responsive widths — check approximately 390px, 768px, 1280px, and 1440px for overflow, legibility, and navbar overlap.
7. Forms — test valid/invalid inputs and confirm the existing validation and submission behavior remains intact.

## 9. Suggested commit

`feat(media): replace placeholders with local imagery and refine blue visual accents`


## Full-viewport hero, CTA lighting and footer refinement (2026-12-24)

- Inner-page hero sections are constrained to one dynamic viewport height, with reserved space for the fixed glass navigation and responsive spacing.
- Breadcrumbs now use high-contrast white text and separators over image-backed heroes.
- Removed the decorative About hero orbit artwork; the page now uses its background image and a single-column text layout. The Leadership link is a white rounded button.
- Removed the full-bleed blue treatment from the About purpose section; the inset contact CTA remains blue.
- Refined the brand primary to #2a52be and adjusted the secondary gradient stop toward a lighter blue, with subtle lighting and shadows.
- CTA cards use oversized, partially cropped circular outline rings with transparent fills. Their containers clip the rings to their own rounded boundaries.
- Footer now uses primary blue as its base, paired with a darker blue gradient stop and subtle radial lighting.
- Shared button primary variant now uses the lighter-to-primary blue gradient and transparent outlined circle accents.

Validation: source edits and CSS brace balance are checked in this update. Run the project's media validation, typecheck, lint and production build locally before deployment.


### Follow-up: viewport hero and CTA treatment

- Homepage and inner-page heroes now use border-box viewport sizing and responsive vertical padding so the intended hero content stays within a single dynamic viewport.
- Image-backed hero breadcrumbs use white text and separators for contrast.
- Removed decorative About hero artwork and the service-detail hero artwork; hero backgrounds remain the sole hero imagery.
- About Leadership navigation is a white rounded button; the About purpose section is no longer a full-bleed blue field.
- Updated primary blue to `#2a52be`; CTA and button gradients now move from a lighter blue toward the primary.
- CTA cards use oversized outline-only circular arcs, clipped by their own rounded containers.
- Footer uses primary blue with a darker blue gradient partner and soft radial light.
