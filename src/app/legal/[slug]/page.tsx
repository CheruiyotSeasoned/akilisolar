import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalPage from "@/components/LegalPage";
import { legalBySlug, nestedLegalDocs } from "@/lib/legal";
import { pageMeta } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return nestedLegalDocs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const doc = legalBySlug[slug];
  if (!doc) return {};
  return pageMeta({ path: `/legal/${slug}`, title: doc.navLabel, description: doc.summary });
}

export default async function NestedLegalPage({ params }: Params) {
  const { slug } = await params;
  const doc = legalBySlug[slug];

  // Privacy and Terms live at their own legacy URLs, not under /legal.
  if (!doc || !doc.href.startsWith("/legal/")) notFound();

  return <LegalPage doc={doc} />;
}
