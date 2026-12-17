import type { Metadata } from "next";
import DeleteForm from "@/components/admin/DeleteForm";
import ProjectForm from "@/components/admin/forms/ProjectForm";
import { ButtonLink, Card, PageHeader } from "@/components/admin/ui";
import { deleteRecord } from "@/lib/admin/actions";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Category, Project } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Edit project" };

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: project, meta } = await cmsReadEnvelope<
    Project,
    { categories: Category[] }
  >(`/admin/projects/${id}`);

  return (
    <>
      <PageHeader eyebrow="Projects" title={project.title}>
        <ButtonLink href="/admin/projects" variant="secondary" icon="back">
          All projects
        </ButtonLink>
      </PageHeader>

      <ProjectForm project={project} categories={meta.categories} />

      <Card
        title="Delete this project"
        description="It disappears from the portfolio. This cannot be undone."
      >
        <DeleteForm
          action={deleteRecord.bind(null, "projects", project.id)}
          label="Delete project"
          confirm={`Delete “${project.title}”? This cannot be undone.`}
        />
      </Card>
    </>
  );
}
