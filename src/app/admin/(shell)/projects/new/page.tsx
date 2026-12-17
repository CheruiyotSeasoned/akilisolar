import type { Metadata } from "next";
import ProjectForm from "@/components/admin/forms/ProjectForm";
import { ButtonLink, PageHeader } from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Category, Pagination, Project } from "@/lib/admin/types";

export const metadata: Metadata = { title: "New project" };

export default async function NewProjectPage() {
  const { meta } = await cmsReadEnvelope<
    Project[],
    { pagination: Pagination; categories: Category[] }
  >("/admin/projects");

  return (
    <>
      <PageHeader eyebrow="Projects" title="New project">
        <ButtonLink href="/admin/projects" variant="secondary" icon="back">
          All projects
        </ButtonLink>
      </PageHeader>

      <ProjectForm project={null} categories={meta.categories} />
    </>
  );
}
