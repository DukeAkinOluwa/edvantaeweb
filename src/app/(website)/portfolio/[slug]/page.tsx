import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioDetailPage } from "@/components/portfolio/portfolio-detail";
import { hasPortfolioDetailRoute } from "@/components/portfolio/portfolio-data";
import { portfolio } from "@/data";
import type { PortfolioProject } from "@/types/content";

type PortfolioRouteProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export function generateStaticParams() {
  return portfolio
    .filter(hasPortfolioDetailRoute)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PortfolioRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findPortfolioProject(slug);

  if (!project || !hasPortfolioDetailRoute(project)) {
    notFound();
  }

  return {
    title: { absolute: project.seo.title },
    description: project.seo.description ?? undefined,
    alternates: project.seo.canonicalPath
      ? { canonical: project.seo.canonicalPath }
      : undefined,
    robots: {
      index: project.seo.indexable,
      follow: project.seo.indexable,
    },
    openGraph: {
      title: project.seo.title,
      description: project.seo.description ?? undefined,
      type: "website",
      url: project.seo.canonicalPath ?? undefined,
    },
  };
}

export default async function PortfolioDetailRoute({
  params,
}: PortfolioRouteProps) {
  const { slug } = await params;
  const project = findPortfolioProject(slug);

  if (!project || !hasPortfolioDetailRoute(project)) {
    notFound();
  }

  return <PortfolioDetailPage project={project} />;
}

function findPortfolioProject(slug: string): PortfolioProject | undefined {
  return portfolio.find((project) => project.slug === slug);
}
