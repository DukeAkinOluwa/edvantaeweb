# Edvantae.com SEO update

## Target domain
- Canonical production domain: https://edvantae.com
- `SITE_URL` can still override the default at deployment time; set it to `https://edvantae.com` in production if that environment variable is used.

## Updated source files
- `src/data/seo.json`: sets the canonical domain to `https://edvantae.com`.
- `src/app/layout.tsx`: adds global SEO metadata, Open Graph and Twitter defaults, Googlebot preview directives, and Organization + WebSite JSON-LD generated from existing company/contact/social/media data.
- `src/app/robots.ts`: generates a production sitemap reference and allows public crawling while excluding `/api/`.
- `src/app/sitemap.ts`: includes only indexable canonical URLs, removes duplicates, and only includes portfolio/insight detail routes that the application exposes.
- `src/app/(website)/page.tsx`: adds explicit homepage title, description, canonical, Open Graph and Twitter metadata.

## Verification
- All JSON files in `src/data` parse successfully.
- Static assertions for canonical domain, robots, sitemap filtering, structured data, and homepage metadata passed.

## Build limitation
The supplied archive contains `src/` only. It does not include `package.json`, a lockfile, `tsconfig.json`, or `next.config.*`. Therefore a real Next.js production build, TypeScript check, lint run, and project test suite cannot be executed against this archive. Run those checks from the complete project after replacing its `src/` directory with this updated one.
