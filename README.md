# Edvantae

A corporate website foundation built with Next.js App Router, TypeScript, and Tailwind CSS v4. The home route is intentionally empty until page design begins.

## Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```

The root layout provides the global stylesheet, Geist font, and site metadata. Tailwind is loaded from `src/app/globals.css`; the `@/*` import alias points to `src/*`.

## Source structure

- `src/app/` contains App Router conventions. Public corporate routes live in `src/app/(website)/`; the route group does not add a URL segment. The root layout owns document metadata, fonts, and global styles.
- `src/app/robots.ts` permits public crawling. `src/app/sitemap.ts` lists the homepage when `SITE_URL` is configured before the build; no production domain is assumed.
- `src/components/layout/` contains shared page shells. `src/components/navigation/` is reserved for site navigation; `src/components/ui/` for reusable primitives; `src/components/sections/` for page-specific editorial sections; and `src/components/forms/` for form UI.
- `src/data/` contains the static JSON content collections for company details, navigation, homepage, services, industries, leadership, values, approach, portfolio, FAQs, contact, socials, insights, careers, legal, SEO, forms, and downloads. `src/data/index.ts` is the typed access point; add entries by updating the matching JSON file.
- `src/types/` holds shared domain models. `src/config/` holds application configuration, while `src/constants/` is for shared fixed values when they are needed.
- `src/styles/` holds global design tokens. `src/lib/` is for shared pure utilities, and `src/hooks/` for reusable client-side behavior.
- `src/services/` is reserved for future external integrations. Keep it empty until an actual provider or backend contract is selected; the current project has no backend integration.

Content is limited to verified company information and the stated positioning, services, mission, vision, audiences, and values. Keep unsupported portfolio work, vacancies, social accounts, legal policies, insights, and downloads empty until approved information is available. Add approved entries to the corresponding JSON files without changing the data-access architecture.
