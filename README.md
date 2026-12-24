# Edvantae

A corporate website built with Next.js App Router, TypeScript, and Tailwind CSS v4. Public content and media are maintained as static, typed data.

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run typecheck
npm run lint
npm run validate:media
npm run build
```

The root layout provides the global stylesheet, Manrope and Inter through `next/font`, and site metadata. Tailwind CSS v4 is loaded from `src/app/globals.css`; the `@/*` import alias points to `src/*`.

## Design system

Design tokens live in `src/styles/tokens.css`. Semantic colour, typography, spacing, container, radius, shadow and easing tokens are exposed to Tailwind v4 utilities; responsive breakpoints are defined in the Tailwind theme. Use `font-heading`/`font-display` for headings, `font-sans` for body and UI, `text-hero`/`text-page-heading`/`text-section-heading` for the type scale, `px-page-gutter` for page margins, and `py-section` or `py-section-compact` for section spacing. Prefer the semantic `bg-surface-*`, `text-text-*`, `text-brand-*` and `border-border-*` utilities over literal colours.

The shared scale uses 40rem, 48rem, 64rem, 80rem and 96rem breakpoints, with fluid page gutters, section spacing and heading sizes between them. Global focus-visible styles and reduced-motion overrides are in `src/app/globals.css`. Keep future page compositions editorial and responsive; the tokens do not prescribe a card-based layout or require decorative effects.

## Foundational components

- `src/components/ui/` exports buttons, text/icon links, section headings, containers, sections, breadcrumbs, dividers, media frames, and a native `<details>` accordion. Buttons use `primary`/`secondary` variants and `small`/`medium`/`large` sizes; containers and sections expose width, spacing, and surface variants. Media frames support optimized images and user-controlled video with optional caption tracks.
- `src/components/forms/` exports labelled input, textarea, select, checkbox, and radio controls. Each field associates its label, hint, and error with the native control and accepts native input props; select and radio choices are typed option arrays.
- `src/components/feedback/` exports loading, empty, and error states. Actions are caller-provided content so the states do not assume a submission or retry integration.

Import from the relevant directory barrel (for example, `@/components/ui` or `@/components/forms`). These are reusable primitives only; page layouts and section compositions remain the responsibility of route-specific code.

## Source structure

- `src/app/` contains App Router conventions. Public corporate routes live in `src/app/(website)/`; the route group does not add a URL segment. The root layout owns document metadata, fonts, and global styles.
- `src/app/robots.ts` permits public crawling. `src/app/sitemap.ts` lists the homepage when `SITE_URL` is configured before the build; no production domain is assumed.
- `src/components/layout/` contains shared page shells. `src/components/navigation/` is reserved for site navigation; `src/components/ui/` for reusable primitives; `src/components/sections/` for page-specific editorial sections; and `src/components/forms/` for form UI.
- `src/data/` contains static JSON collections for company details, navigation, homepage, services, industries, leadership, values, delivery approach, portfolio, FAQs, contact, socials, insights, careers, legal, SEO, forms, downloads, and the media catalog. `src/data/index.ts` is the typed access point; it normalizes form-field variants and checks cross-file references.
- `src/types/content.ts` defines the content models. Company identity and audiences are centralized in `company.json`; other collections refer to stable IDs or slugs instead of copying those records. Service and industry entries carry their own needs, opportunities, related-content references, and SEO metadata.
- `src/types/` holds shared domain models. `src/config/` holds application configuration, while `src/constants/` is for shared fixed values when they are needed.
- `src/styles/` holds global design tokens. `src/lib/` is for shared pure utilities, and `src/hooks/` for reusable client-side behavior.
- `src/services/` is reserved for future external integrations. Keep it empty until an actual provider or backend contract is selected; the current project has no backend integration.

## Media assets

`public/brand/`, `public/images/`, and `public/documents/` contain the site's local assets. `public/images/generated/` contains original generated dummy imagery for editorial cards, portfolio concepts, homepage posters, and social previews. `public/images/heroes/` contains locally hosted page-specific hero backgrounds. The homepage intentionally uses its own poster imagery and is excluded from the inner-page hero background treatment.

`src/data/media.json` is the authoritative media catalog; content JSON refers to stable asset IDs and declares whether each reference is a placeholder. Resolve references with `getMediaAsset()` from `src/data/media.ts` rather than duplicating public paths. The build runs `npm run validate:media`, which checks IDs, reference flags, public-file existence, image dimensions, and PDF headers.

The generated OneCampus portfolio visuals are illustrative concepts, not verified screenshots of the live product. Replace them with approved captures before describing them as actual product UI. The company-profile download remains a clearly labeled PDF placeholder pending an approved publication. Use `MediaFrame`/Next.js `Image` for editorial images, provide intrinsic layout ratios, preload only above-the-fold media, and leave below-the-fold images lazy-loaded.

Content is limited to verified company information and the stated positioning, services, mission, vision, audiences, and values. OneCampus is the initial verified portfolio entry and remains an Edvantae product. Leadership biographies, published insights, vacancies, social URLs, approved privacy-policy copy, business hours, map coordinates, and integration endpoints remain unpopulated or unconfigured until verified. The company-profile download is a clearly labeled PDF placeholder, not an approved publication. Forms are disabled and have no submission endpoint until privacy language and an integration are approved.
