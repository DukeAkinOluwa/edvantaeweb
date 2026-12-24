import type { CareerOpening } from "@/types/content";

export const EMPTY_CAREERS_SLUG = "__no-current-vacancies__";

export function getCareerVacancyPath(opening: CareerOpening): string {
  const expectedPath = `/careers/${opening.slug}`;
  if (opening.seo.canonicalPath !== expectedPath) {
    throw new Error(
      `Career vacancy "${opening.slug}" must use "${expectedPath}" as its canonical route.`,
    );
  }

  return expectedPath;
}

export function formatCareerDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00.000Z`));
}
