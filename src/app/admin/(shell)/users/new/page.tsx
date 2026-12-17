import type { Metadata } from "next";
import UserForm from "@/components/admin/forms/UserForm";
import { ButtonLink, PageHeader } from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { AdminUser, Pagination } from "@/lib/admin/types";

export const metadata: Metadata = { title: "New account" };

export default async function NewUserPage() {
  const { meta } = await cmsReadEnvelope<
    AdminUser[],
    { pagination: Pagination; roles: Record<string, string> }
  >("/admin/users");

  return (
    <>
      <PageHeader eyebrow="Accounts" title="New account">
        <ButtonLink href="/admin/users" variant="secondary" icon="back">
          All accounts
        </ButtonLink>
      </PageHeader>

      <UserForm account={null} roles={meta.roles} />
    </>
  );
}
