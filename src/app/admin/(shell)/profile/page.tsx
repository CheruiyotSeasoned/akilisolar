import type { Metadata } from "next";
import {
  ChangePasswordForm,
  ProfileDetailsForm,
} from "@/components/admin/forms/ProfileForms";
import { PageHeader } from "@/components/admin/ui";
import { cmsRead } from "@/lib/admin/api";
import type { AdminUser } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Your account" };

export default async function ProfilePage() {
  const account = await cmsRead<AdminUser>("/auth/me");

  return (
    <>
      <PageHeader
        eyebrow="Your account"
        title={account.name}
        description={`Signed in as ${account.roleLabel.toLowerCase()}.`}
      />

      <ProfileDetailsForm account={account} />
      <ChangePasswordForm />
    </>
  );
}
