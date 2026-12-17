import type { Metadata } from "next";
import SolutionForm from "@/components/admin/forms/SolutionForm";
import { ButtonLink, PageHeader } from "@/components/admin/ui";

export const metadata: Metadata = { title: "New solution" };

export default function NewSolutionPage() {
  return (
    <>
      <PageHeader eyebrow="Solutions" title="New solution">
        <ButtonLink href="/admin/solutions" variant="secondary" icon="back">
          All solutions
        </ButtonLink>
      </PageHeader>

      <SolutionForm solution={null} />
    </>
  );
}
