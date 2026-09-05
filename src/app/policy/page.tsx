import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { legalBySlug } from "@/lib/legal";

const doc = legalBySlug.privacy;

export const metadata: Metadata = {
  title: doc.navLabel,
  description: doc.summary,
};

export default function PolicyPage() {
  return <LegalPage doc={doc} />;
}
