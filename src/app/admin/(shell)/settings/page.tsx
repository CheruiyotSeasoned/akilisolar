import type { Metadata } from "next";
import SettingsForm from "@/components/admin/forms/SettingsForm";
import { EmptyState, PageHeader } from "@/components/admin/ui";
import { cmsRead } from "@/lib/admin/api";
import type { Setting } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Site settings" };

export default async function SettingsPage() {
  const settings = await cmsRead<Setting[]>("/admin/settings");

  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Site settings"
        description="The details the website quotes about the business: how to reach it, and where to find it."
      />

      {settings.length === 0 ? (
        <EmptyState
          icon="sliders"
          title="No settings yet"
          description="Run the CMS seeder to create the standard set."
        />
      ) : (
        <SettingsForm settings={settings} />
      )}
    </>
  );
}
