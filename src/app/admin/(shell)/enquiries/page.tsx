import Link from "next/link";
import type { Metadata } from "next";
import Filters, { FilterSelect } from "@/components/admin/Filters";
import {
  ButtonLink,
  EmptyState,
  PageHeader,
  Pager,
  StatusBadge,
  Table,
  Td,
  Th,
} from "@/components/admin/ui";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Enquiry, Pagination } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Enquiries" };

type Search = {
  q?: string;
  status?: string;
  unread?: string;
  page?: string;
};

type Meta = {
  pagination: Pagination;
  statuses: Record<string, string>;
  counts: Record<string, number>;
  unread: number;
  total: number;
};

function received(value: string | null) {
  if (!value) {
    return "—";
  }

  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function EnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();

  for (const key of ["q", "status", "unread", "page"] as const) {
    if (params[key]) {
      query.set(key, params[key]);
    }
  }

  const { data: enquiries, meta } = await cmsReadEnvelope<Enquiry[], Meta>(
    `/admin/enquiries?${query.toString()}`,
  );

  const exportQuery = params.status ? `?status=${params.status}` : "";

  return (
    <>
      <PageHeader
        eyebrow="Sales"
        title="Enquiries"
        description="Everything the website's contact form and survey dialog sent through."
      >
        <ButtonLink
          href={`/admin/enquiries/export${exportQuery}`}
          variant="secondary"
          icon="download"
        >
          Export CSV
        </ButtonLink>
      </PageHeader>

      <div className="flex flex-wrap gap-2">
        <Chip
          href="/admin/enquiries"
          label="All"
          count={meta.total}
          active={!params.status && params.unread !== "1"}
        />
        <Chip
          href="/admin/enquiries?unread=1"
          label="Unread"
          count={meta.unread}
          active={params.unread === "1"}
        />
        {Object.entries(meta.statuses).map(([value, label]) => (
          <Chip
            key={value}
            href={`/admin/enquiries?status=${value}`}
            label={label}
            count={meta.counts[value] ?? 0}
            active={params.status === value}
          />
        ))}
      </div>

      <Filters
        action="/admin/enquiries"
        q={params.q}
        placeholder="Search name, email, phone or message…"
      >
        <FilterSelect
          name="status"
          label="Any stage"
          value={params.status}
          options={Object.entries(meta.statuses).map(([value, label]) => ({
            value,
            label,
          }))}
        />
      </Filters>

      {enquiries.length === 0 ? (
        <EmptyState
          icon="inbox"
          title="Nothing here"
          description="Either nothing matches these filters, or no enquiries have come in yet."
        />
      ) : (
        <>
          <Table
            head={
              <>
                <Th>From</Th>
                <Th>Interested in</Th>
                <Th>Received</Th>
                <Th>Stage</Th>
              </>
            }
          >
            {enquiries.map((enquiry) => (
              <tr
                key={enquiry.id}
                className={`transition-colors hover:bg-mint-50/60 ${
                  enquiry.isRead ? "" : "bg-lime-accent/5"
                }`}
              >
                <Td>
                  <Link
                    href={`/admin/enquiries/${enquiry.id}`}
                    className="flex items-center gap-2 font-semibold text-ink hover:text-brand-600"
                  >
                    {!enquiry.isRead ? (
                      <span
                        aria-label="Unread"
                        className="size-2 shrink-0 rounded-full bg-lime-accent"
                      />
                    ) : null}
                    {enquiry.name}
                  </Link>
                  <span className="mt-0.5 block text-xs text-forest-900/50">
                    {enquiry.phone ?? enquiry.email ?? "No contact details"}
                  </span>
                </Td>
                <Td className="text-forest-900/65">
                  {enquiry.service ?? "—"}
                  {enquiry.location ? (
                    <span className="mt-0.5 block text-xs text-forest-900/45">
                      {enquiry.location}
                    </span>
                  ) : null}
                </Td>
                <Td className="whitespace-nowrap text-forest-900/65">
                  {received(enquiry.receivedAt)}
                </Td>
                <Td>
                  <StatusBadge
                    status={enquiry.status}
                    label={enquiry.statusLabel}
                  />
                </Td>
              </tr>
            ))}
          </Table>

          <Pager
            pagination={meta.pagination}
            basePath="/admin/enquiries"
            query={{
              q: params.q,
              status: params.status,
              unread: params.unread,
            }}
          />
        </>
      )}
    </>
  );
}

function Chip({
  href,
  label,
  count,
  active,
}: {
  href: string;
  label: string;
  count: number;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        active
          ? "bg-forest-900 text-white"
          : "border border-forest-900/10 bg-white text-forest-900/65 hover:border-forest-900/25"
      }`}
    >
      {label}
      <span className={active ? "text-lime-accent" : "text-forest-900/40"}>
        {count}
      </span>
    </Link>
  );
}
