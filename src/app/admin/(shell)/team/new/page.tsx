import type { Metadata } from "next";
import TeamForm from "@/components/admin/forms/TeamForm";
import { ButtonLink, PageHeader } from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Pagination, TeamMember } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Add a person" };

export default async function NewTeamMemberPage() {
  const { meta } = await cmsReadEnvelope<
    TeamMember[],
    { pagination: Pagination; departments: string[] }
  >("/admin/team");

  return (
    <>
      <PageHeader eyebrow="Team" title="Add a person">
        <ButtonLink href="/admin/team" variant="secondary" icon="back">
          Whole team
        </ButtonLink>
      </PageHeader>

      <TeamForm member={null} departments={meta.departments} />
    </>
  );
}
