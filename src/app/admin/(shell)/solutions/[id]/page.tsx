import type { Metadata } from "next";
import DeleteForm from "@/components/admin/DeleteForm";
import SolutionForm from "@/components/admin/forms/SolutionForm";
import { ButtonLink, Card, PageHeader } from "@/components/admin/ui";
import { deleteRecord } from "@/lib/admin/actions";
import { cmsRead } from "@/lib/admin/api";
import type { Solution } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Edit solution" };

export default async function EditSolutionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const solution = await cmsRead<Solution>(`/admin/solutions/${id}`);

  return (
    <>
      <PageHeader eyebrow="Solutions" title={solution.title}>
        <ButtonLink href="/admin/solutions" variant="secondary" icon="back">
          All solutions
        </ButtonLink>
      </PageHeader>

      <SolutionForm solution={solution} />

      <Card
        title="Delete this solution"
        description="Its card stops appearing on the site. This cannot be undone."
      >
        <DeleteForm
          action={deleteRecord.bind(null, "solutions", solution.id)}
          label="Delete solution"
          confirm={`Delete “${solution.title}”? This cannot be undone.`}
        />
      </Card>
    </>
  );
}
