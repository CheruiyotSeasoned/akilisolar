import type { Metadata } from "next";
import DeleteForm from "@/components/admin/DeleteForm";
import UserForm from "@/components/admin/forms/UserForm";
import { ButtonLink, Card, PageHeader } from "@/components/admin/ui";
import { deleteRecord } from "@/lib/admin/actions";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { AdminUser } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Edit account" };

export default async function EditUserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: account, meta } = await cmsReadEnvelope<
    AdminUser,
    { roles: Record<string, string> }
  >(`/admin/users/${id}`);

  return (
    <>
      <PageHeader eyebrow="Accounts" title={account.name}>
        <ButtonLink href="/admin/users" variant="secondary" icon="back">
          All accounts
        </ButtonLink>
      </PageHeader>

      <UserForm account={account} roles={meta.roles} />

      <Card
        title="Delete this account"
        description="They lose access immediately. Content they created stays."
      >
        <DeleteForm
          action={deleteRecord.bind(null, "users", account.id)}
          label="Delete account"
          confirm={`Delete ${account.name}'s account? They will lose access immediately.`}
        />
      </Card>
    </>
  );
}
