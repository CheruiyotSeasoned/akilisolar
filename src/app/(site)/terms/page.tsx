import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { legalBySlug } from "@/lib/legal";
import { pageMeta } from "@/lib/seo";

const doc = legalBySlug.terms;

export const metadata: Metadata = pageMeta({
  path: "/terms",
  title: doc.navLabel,
  description: doc.summary,
});

export default function TermsPage() {
  return <LegalPage doc={doc} />;
}
