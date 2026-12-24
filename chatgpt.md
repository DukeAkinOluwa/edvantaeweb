# Website update record — 24 December 2026

This document records the scoped changes made to the uploaded Edvantae website. The existing Next.js App Router structure, reusable components, content data, form integrations, navigation state/keyboard handling, route definitions, and business logic were retained.

## 1. Glassmorphic navigation

**Files**
- `src/components/navigation/site-navigation.module.css`

**Changes**
- Changed the navigation shell to a fixed, centered overlay so each hero can begin at the top edge of the page while the navigation remains available during scrolling.
- Replaced the mostly opaque navigation bar with a translucent white glass surface, stronger backdrop blur/saturation, a light border, and a soft elevated shadow.
- Strengthened the scrolled state while keeping the same navigation interactions, menus, responsive breakpoints, and focus behavior.
- Applied the existing brand gradient to the navigation CTA.
- Kept the existing mobile menu implementation and anchored its panel to the viewport rather than altering its interaction logic.

**Commit message**
`style(navigation): add fixed glassmorphic navbar`

## 2. Page canvas and hero treatment

**Files**
- `src/components/layout/site-shell.tsx`
- `src/app/globals.css`
- `public/images/hero-abstract-blue.svg`
- `public/videos/hero-motion-placeholder.mp4`
- `src/data/media.json`
- `src/data/homepage.json`
- `src/components/homepage/homepage-hero.module.css`

**Changes**
- Added a stable `siteMain` class to the shared main element and set the non-homepage page canvas to the primary brand blue.
- Wrapped homepage content in `homepageCanvas` so the landing page remains white without changing the shared footer or route shell.
- Added a locally hosted abstract blue hero artwork asset. Non-landing page hero sections use this image with a light gradient overlay so existing dark text remains readable.
- Added responsive top spacing to non-landing hero sections to account for the fixed glass navbar without pushing the hero below the top of the page.
- Added a small, six-second, looping abstract H.264 background video for the landing hero and registered it through the existing media manifest/data reference system. The existing poster and reduced-motion fallback remain in place.
- Updated the landing hero to occupy the full viewport height and provide enough top padding for the overlay navigation. Its existing media and reduced-motion behavior remain intact.

**Commit message**
`style(layout): add blue page canvas and image-led inner heroes`

The homepage media asset registration is separately suitable for: `media(home): add lightweight abstract hero video placeholder`

## 3. CTA sections and button styling

**Files**
- `src/components/homepage/homepage-trust-sections.module.css`
- `src/components/homepage/homepage-engagement-sections.module.css`
- `src/components/ui/button.tsx`
- `src/components/layout/back-to-top.module.css`
- `src/components/insights/insights.module.css`
- `src/components/careers/careers.module.css`
- `src/components/portfolio/portfolio.module.css`
- `src/app/globals.css`

**Changes**
- Inset the homepage project CTA and newsletter panel from the page edges, with rounded corners, a soft blended shadow, and gradient blue surfaces.
- Added one or two subtle circular/radial decorative elements to CTA panels. These are decorative only and do not affect interaction or layout flow.
- Added shared CTA-section treatment for other page-level sections whose module-scoped class names identify them as CTA sections.
- Changed reusable primary buttons and the existing blue action/filter/submit/back-to-top controls to use the brand gradient, while preserving disabled states and existing click/form behavior.
- Kept secondary and neutral button treatments unchanged.

**Commit message**
`style(cta): add inset gradient panels and circular accents`

## 4. Remove repeated homepage corporate identity content

**File**
- `src/app/(website)/page.tsx`

**Changes**
- Removed the homepage `HomepageCorporateInformation` section from the rendered page because the same company identity/contact details are already available in the global footer.
- Retained corporate identity content on the About page as requested. The component implementation and its data were not deleted, avoiding unnecessary removal of reusable code.

**Commit message**
`content(home): remove redundant corporate information section`

## 5. Validation performed in this environment

| Check | Result | Notes |
|---|---|---|
| `node scripts/validate-media.mjs` | PASS | Validated 27 media assets and 31 references. |
| JSON parsing | PASS | Parsed all 20 JSON files in `src/data`. |
| CSS structural check | PASS | Checked balanced braces/comments/quotes in all 24 CSS files. |
| SVG XML parsing | PASS | New `public/images/hero-abstract-blue.svg` is well-formed XML. |
| Hero video inspection | PASS | `ffprobe` confirms H.264, 1280×720, 24 fps, six-second MP4. |
| `npm ci` | BLOCKED | npm registry DNS lookup returned `EAI_AGAIN`; dependencies could not be installed in this environment. |
| `npm run typecheck` | BLOCKED | The global TypeScript executable ran, but Next.js, React, and Node type packages are unavailable because dependency installation was blocked. Its resulting missing-module/type errors are not a valid project typecheck. |
| `npm run lint` | NOT RUN | ESLint is a project dependency and could not be installed. |
| `npm run build` | NOT RUN | Next.js is a project dependency and could not be installed. |
| Dedicated unit/integration tests | NOT CONFIGURED | The supplied `package.json` has no `test` script or test framework. |

No claim is made that the full production build or automated test suite passed. Those checks must be completed after dependencies are installed in a network-enabled environment.

## 6. Local verification guide

Run these commands from the project root after extracting the update archive over the existing project:

```bash
# Install the exact dependency versions from package-lock.json
npm ci

# Validate all referenced local media
npm run validate:media

# Run the TypeScript check
npm run typecheck

# Run ESLint
npm run lint

# Run the production build (also runs media validation)
npm run build

# Start the local production server after a successful build
npm run start
```

For development-mode visual and interaction checks:

```bash
npm run dev
```

Open the local URL printed by Next.js and verify:

1. `/` — white page background; landing hero begins at the top; glass navbar remains visible while scrolling; homepage hero media fallback and both hero actions work.
2. `/about` and `/about/leadership` — blue page canvas outside the content sections; image-backed hero text remains readable; About retains its corporate identity section.
3. `/services`, `/services/<valid-slug>`, `/industries`, `/portfolio`, `/portfolio/<valid-slug>`, `/insights`, `/insights/<valid-slug>`, `/careers`, `/careers/<valid-slug>`, and `/contact` — hero starts behind the fixed navbar with sufficient content spacing; local hero artwork loads; page sections remain readable against the blue canvas.
4. Scroll each page — navbar remains fixed and its glass surface strengthens in the scrolled state; dropdown menus still open/close; Escape and outside-click still close navigation; keyboard focus remains visible.
5. CTA sections — check edge margins, rounded corners, gradient surfaces, circular accents, and shadows at desktop and mobile widths.
6. Buttons — verify primary actions, filters, form submissions, back-to-top, and disabled states still behave as before.
7. Forms — submit valid and invalid contact/newsletter/career forms and confirm validation, success/error feedback, and existing integrations behave correctly.
8. Responsive behavior — test at approximately 390px, 768px, 1280px, and 1440px widths; check for horizontal overflow and text obscured by the navbar.

The supplied project does not define a test framework. If you add one later, add the corresponding test command to `package.json` and cover navigation, forms, and route rendering before treating the suite as complete.
