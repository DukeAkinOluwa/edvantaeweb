import type { Metadata } from "next";
import { LeadershipPage } from "@/components/leadership/leadership-page";
import { seo } from "@/data";

const leadershipMetadata = seo.pages.leadership;

export const metadata: Metadata = {
  title: { absolute: leadershipMetadata.title },
  description: leadershipMetadata.description ?? undefined,
  alternates: leadershipMetadata.canonicalPath
    ? { canonical: leadershipMetadata.canonicalPath }
    : undefined,
  robots: {
    index: leadershipMetadata.indexable,
    follow: leadershipMetadata.indexable,
  },
  openGraph: {
    title: leadershipMetadata.title,
    description: leadershipMetadata.description ?? undefined,
    type: "website",
    url: leadershipMetadata.canonicalPath ?? undefined,
  },
};

export default function LeadershipRoute() {
  return <LeadershipPage />;
}
