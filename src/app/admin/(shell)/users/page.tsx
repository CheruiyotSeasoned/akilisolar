import Link from "next/link";
import type { Metadata } from "next";
import {
  Alert,
  ButtonLink,
  PageHeader,
  Pager,
  Table,
  Td,
  Th,
} from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { AdminUser, Pagination } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Accounts" };

function lastSeen(value: string | null) {
  if (!value) {
    return "Never";
  }

  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; error?: string }>;
}) {
  const params = await searchParams;

  const { data: users, meta } = await cmsReadEnvelope<
    AdminUser[],
    { pagination: Pagination; roles: Record<string, string> }
  >(`/admin/users?page=${params.page ?? 1}`);

  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Accounts"
        description="Who can sign in to this admin, and what they are allowed to change."
      >
        <ButtonLink href="/admin/users/new" icon="plus">
          New account
        </ButtonLink>
      </PageHeader>

      {params.error ? <Alert tone="error">{params.error}</Alert> : null}

      <Table
        head={
          <>
            <Th>Name</Th>
            <Th>Email</Th>
            <Th>Role</Th>
            <Th>Last signed in</Th>
          </>
        }
      >
        {users.map((account) => (
          <tr key={account.id} className="transition-colors hover:bg-mint-50/60">
            <Td>
              <Link
                href={`/admin/users/${account.id}`}
                className="flex items-center gap-2.5 font-semibold text-ink hover:text-brand-600"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-mint-200 text-[0.6875rem] font-bold text-brand-700">
                  {account.initials}
                </span>
                {account.name}
              </Link>
            </Td>
            <Td className="text-forest-900/65">{account.email}</Td>
            <Td>
              <span
                className={`inline-flex rounded-full px-2.5 py-1 text-[0.6875rem] font-bold uppercase tracking-wide ${
                  account.isAdmin
                    ? "bg-forest-900 text-lime-accent"
                    : "bg-forest-900/8 text-forest-900/60"
                }`}
              >
                {account.roleLabel}
              </span>
            </Td>
            <Td className="whitespace-nowrap text-forest-900/65">
              {lastSeen(account.lastLoginAt)}
            </Td>
          </tr>
        ))}
      </Table>

      <Pager pagination={meta.pagination} basePath="/admin/users" />
    </>
  );
}
