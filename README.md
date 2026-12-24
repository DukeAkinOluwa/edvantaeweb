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
