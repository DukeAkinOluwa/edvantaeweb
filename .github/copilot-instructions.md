# Edvantae Digital Hub Limited — Development Instructions

Apply these instructions to all development work in this repository unless the user explicitly overrides them.

## Architecture

- Use the Next.js App Router and prefer React Server Components.
- Use Client Components only when browser-side interactivity is necessary.
- Use strict TypeScript. Avoid `any`, unsafe type assertions, and unnecessary type duplication.
- Prefer modern, non-deprecated APIs and libraries.
- Keep components composable and appropriately sized. Avoid unnecessary abstractions and excessive component splitting.

## Data architecture

- Initially source all changeable company and website content from static JSON files.
- Separate content, presentation, application logic, and external integrations.
- Do not hardcode repeatable content in JSX.
- Use typed data models and centralized data access.
- Make new services, industries, leaders, articles, and portfolio entries addable primarily through their corresponding JSON files.

## Design

- Follow a premium corporate visual identity combining Global Professional Services with Premium Corporate Minimalism.
- Use `#2a53be` and `#fafbfd` as mandatory brand colors, and apply consistent design tokens.
- Avoid excessive cards, gradients, glassmorphism, and decorative effects.
- Prefer editorial layouts, split sections, numbered content, timelines, typography-led compositions, and structured layouts.
- Vary page and section composition rather than making every page or section look identical.
- Make all designs responsive and accessible.

## Content

- Never invent company achievements, clients, certifications, statistics, testimonials, awards, partnerships, vacancies, or credentials.
- Maintain a confident, professional, and approachable corporate tone.
- Do not present OneCampus as Edvantae's identity; OneCampus is one of the company's products.

## Quality

- Preserve existing functionality when modifying files.
- Keep changes focused; do not make unrelated changes or silently remove existing features.
- Check accessibility, responsiveness, performance, and SEO.
- Respect reduced-motion preferences.
- Do not claim backend functionality exists when only a frontend interface has been implemented.
- Never expose secrets or private keys in client-side code.

## Workflow

- Inspect relevant files before making changes.
- Explain intended changes before broad refactors.
- Keep changes focused on the requested task.
- Run relevant checks after implementation.
- Report modified files, important decisions, test results, and outstanding issues.
