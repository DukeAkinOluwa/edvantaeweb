
import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/components/services/service-detail";
import { services } from "@/data";
import type { Service } from "@/types/content";

type ServicePageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = findService(slug);

  if (!service) {
    notFound();
  }

  return {
    title: { absolute: service.seo.title },
    description: service.seo.description ?? undefined,
    alternates: service.seo.canonicalPath
      ? { canonical: service.seo.canonicalPath }
      : undefined,
    robots: {
      index: service.seo.indexable,
      follow: service.seo.indexable,
    },
    openGraph: {
      title: service.seo.title,
      description: service.seo.description ?? undefined,
      type: "website",
      url: service.seo.canonicalPath ?? undefined,
    },
  };
}

export default function ServiceRoute({ params }: ServicePageProps) {
  return (
    <Suspense
      fallback={
        <div
          className="min-h-[50vh]"
          role="status"
          aria-label="Loading service details"
        />
      }
    >
      <ServiceRouteContent params={params} />
    </Suspense>
  );
}

async function ServiceRouteContent({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = findService(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailPage service={service} />;
}

function findService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}