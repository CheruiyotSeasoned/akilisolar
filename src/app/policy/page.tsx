import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { legalBySlug } from "@/lib/legal";
import { pageMeta } from "@/lib/seo";

const doc = legalBySlug.privacy;

export const metadata: Metadata = pageMeta({
  path: "/policy",
  title: doc.navLabel,
  description: doc.summary,
});

export default function PolicyPage() {
  return <LegalPage doc={doc} />;
}
