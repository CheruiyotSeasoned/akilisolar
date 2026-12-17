import type { Metadata } from "next";
import DeleteForm from "@/components/admin/DeleteForm";
import EnquiryForm from "@/components/admin/forms/EnquiryForm";
import Icon, { type IconName } from "@/components/admin/Icon";
import {
  ButtonLink,
  Card,
  PageHeader,
  StatusBadge,
} from "@/components/admin/ui";
import { deleteEnquiry } from "@/lib/admin/actions";
import { cmsReadEnvelope } from "@/lib/admin/api";
import type { Enquiry } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Enquiry" };

export default async function EnquiryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Opening one marks it read, which is what the sidebar badge counts.
  const { data: enquiry, meta } = await cmsReadEnvelope<
    Enquiry,
    { statuses: Record<string, string> }
  >(`/admin/enquiries/${id}`);

  const received = enquiry.receivedAt
    ? new Date(enquiry.receivedAt).toLocaleString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "an unknown time";

  return (
    <>
      <PageHeader eyebrow="Enquiry" title={enquiry.name} description={`Received ${received}.`}>
        <ButtonLink href="/admin/enquiries" variant="secondary" icon="back">
          Inbox
        </ButtonLink>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div className="space-y-6">
          <Card>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <StatusBadge status={enquiry.status} label={enquiry.statusLabel} />
              {enquiry.source ? (
                <span className="text-xs font-medium text-forest-900/45">
                  via {enquiry.source}
                </span>
              ) : null}
            </div>

            <h2 className="text-sm font-semibold text-ink">What they said</h2>
            {enquiry.message ? (
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-forest-900/75">
                {enquiry.message}
              </p>
            ) : (
              <p className="mt-2 text-sm text-forest-900/45">
                They left no message — only their details.
              </p>
            )}
          </Card>

          <Card title="Pipeline">
            <EnquiryForm enquiry={enquiry} statuses={meta.statuses} />
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="Get back to them">
            <dl className="space-y-4">
              <Detail
                icon="phone"
                label="Phone"
                value={enquiry.phone}
                href={enquiry.phone ? `tel:${enquiry.phone}` : undefined}
              />
              <Detail
                icon="mail"
                label="Email"
                value={enquiry.email}
                href={enquiry.email ? `mailto:${enquiry.email}` : undefined}
              />
              <Detail icon="pin" label="Location" value={enquiry.location} />
              <Detail icon="box" label="Interested in" value={enquiry.service} />
            </dl>

            {enquiry.phone ? (
              <a
                href={`https://wa.me/${enquiry.phone.replace(/[^\d]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
              >
                Message on WhatsApp
                <Icon name="external" className="size-4" />
              </a>
            ) : null}
          </Card>

          <Card title="Delete this enquiry">
            <p className="mb-4 text-sm leading-relaxed text-forest-900/55">
              The record goes for good, notes and all. Closing it instead keeps
              the history.
            </p>
            <DeleteForm
              action={deleteEnquiry.bind(null, enquiry.id)}
              label="Delete enquiry"
              confirm={`Delete the enquiry from ${enquiry.name}? This cannot be undone.`}
            />
          </Card>
        </div>
      </div>
    </>
  );
}

function Detail({
  icon,
  label,
  value,
  href,
}: {
  icon: IconName;
  label: string;
  value: string | null;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon name={icon} className="mt-0.5 size-4 shrink-0 text-forest-900/35" />
      <div className="min-w-0">
        <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-forest-900/40">
          {label}
        </dt>
        <dd className="mt-0.5 break-words text-sm font-medium text-ink">
          {value ? (
            href ? (
              <a href={href} className="hover:text-brand-600">
                {value}
              </a>
            ) : (
              value
            )
          ) : (
            <span className="font-normal text-forest-900/40">Not given</span>
          )}
        </dd>
      </div>
    </div>
  );
}
