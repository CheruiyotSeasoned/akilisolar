import type { Metadata } from "next";
import DeleteForm from "@/components/admin/DeleteForm";
import TeamForm from "@/components/admin/forms/TeamForm";
import { ButtonLink, Card, PageHeader } from "@/components/admin/ui";
import { deleteRecord } from "@/lib/admin/actions";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { TeamMember } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Edit team member" };

export default async function EditTeamMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: member, meta } = await cmsReadEnvelope<
    TeamMember,
    { departments: string[] }
  >(`/admin/team/${id}`);

  return (
    <>
      <PageHeader eyebrow="Team" title={member.name}>
        <ButtonLink href="/admin/team" variant="secondary" icon="back">
          Whole team
        </ButtonLink>
      </PageHeader>

      <TeamForm member={member} departments={meta.departments} />

      <Card
        title="Remove this person"
        description="They disappear from the team page. This cannot be undone."
      >
        <DeleteForm
          action={deleteRecord.bind(null, "team", member.id)}
          label="Remove from team"
          confirm={`Remove ${member.name} from the team? This cannot be undone.`}
        />
      </Card>
    </>
  );
}
