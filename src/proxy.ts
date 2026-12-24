import { NextResponse, type NextRequest } from "next/server";
import type { CareersContent, InsightContent } from "./types/content";
import careersJson from "./data/careers.json";
import insightsJson from "./data/insights.json";

const insightContent: InsightContent = insightsJson;
const careersContent: CareersContent = careersJson;
const insightSlugs = new Set(
  insightContent.articles.map((article) => article.slug),
);
const vacancySlugs = new Set(
  careersContent.vacancies.map((vacancy) => vacancy.slug),
);
const notFoundDocument = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>404 | Edvantae Digital Hub Limited</title>
    <style>
      :root { color-scheme: light; font-family: Arial, sans-serif; color: #17243b; background: #fafbfd; }
      * { box-sizing: border-box; }
      body { min-height: 100vh; margin: 0; display: grid; align-items: center; padding: 2rem; }
      main { width: min(100%, 56rem); margin: 0 auto; }
      .brand { color: #17243b; font-size: .95rem; font-weight: 600; }
      .code { margin: 3.5rem 0 .75rem; color: #2a53be; font-size: .8rem; font-weight: 700; letter-spacing: .12em; }
      h1 { max-width: 18ch; margin: 0; font-size: clamp(2.5rem, 7vw, 5rem); line-height: 1.05; }
      .message { max-width: 38rem; margin-top: 1rem; color: #526077; font-size: 1.1rem; line-height: 1.6; }
      nav { display: flex; flex-wrap: wrap; gap: .75rem 1.5rem; margin-top: 2rem; }
      a { min-height: 2.75rem; align-content: center; color: #2a53be; font-weight: 600; text-underline-offset: .25em; }
      a:focus-visible { outline: 3px solid #2a53be; outline-offset: 3px; }
    </style>
  </head>
  <body>
    <main>
      <p class="brand">Edvantae Digital Hub Limited</p>
      <p class="code">404</p>
      <h1>This page could not be found.</h1>
      <p class="message">The address may be incorrect, or the page may no longer be available.</p>
      <nav aria-label="Suggested pages">
        <a href="/">Home</a>
        <a href="/insights">Insights</a>
        <a href="/careers">Careers</a>
      </nav>
    </main>
  </body>
</html>`;

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const isKnownRoute =
    section === "insights"
      ? insightSlugs.has(slug)
      : section === "careers"
        ? vacancySlugs.has(slug)
        : true;

  if (isKnownRoute) {
    return NextResponse.next();
  }

  // Cache Components streams a shell before route-level notFound() can set the HTTP status.
  return new Response(notFoundDocument, {
    status: 404,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex",
    },
  });
}

export const config = {
  matcher: ["/insights/:slug", "/careers/:slug"],
};
