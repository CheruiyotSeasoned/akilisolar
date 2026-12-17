import Link from "next/link";
import type { Metadata } from "next";
import {
  Alert,
  ButtonLink,
  EmptyState,
  PageHeader,
  Pager,
  StateBadge,
  Table,
  Td,
  Th,
  Thumb,
} from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Pagination, TeamMember } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Team" };

export default async function TeamPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; error?: string }>;
}) {
  const params = await searchParams;

  const { data: members, meta } = await cmsReadEnvelope<
    TeamMember[],
    { pagination: Pagination; departments: string[] }
  >(`/admin/team?page=${params.page ?? 1}`);

  return (
    <>
      <PageHeader
        eyebrow="Content"
        title="Team"
        description="The people shown on the team page, grouped by department."
      >
        <ButtonLink href="/admin/team/new" icon="plus">
          Add a person
        </ButtonLink>
      </PageHeader>

      {params.error ? <Alert tone="error">{params.error}</Alert> : null}

      {members.length === 0 ? (
        <EmptyState
          icon="people"
          title="Nobody here yet"
          action={<ButtonLink href="/admin/team/new">Add a person</ButtonLink>}
        />
      ) : (
        <>
          <Table
            head={
              <>
                <Th className="w-16" />
                <Th>Name</Th>
                <Th>Role</Th>
                <Th>Department</Th>
                <Th>State</Th>
              </>
            }
          >
            {members.map((member) => (
              <tr
                key={member.id}
                className="transition-colors hover:bg-mint-50/60"
              >
                <Td>
                  <Thumb src={member.photoUrl} className="size-11 rounded-full" />
                </Td>
                <Td>
                  <Link
                    href={`/admin/team/${member.id}`}
                    className="font-semibold text-ink hover:text-brand-600"
                  >
                    {member.name}
                  </Link>
                </Td>
                <Td className="text-forest-900/65">{member.role ?? "—"}</Td>
                <Td className="text-forest-900/65">{member.dept ?? "—"}</Td>
                <Td>
                  <StateBadge published={member.isPublished} />
                </Td>
              </tr>
            ))}
          </Table>

          <Pager pagination={meta.pagination} basePath="/admin/team" />
        </>
      )}
    </>
  );
}
