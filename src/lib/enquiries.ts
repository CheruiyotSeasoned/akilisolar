/**
 * Posting the site's forms to the Chagika CMS.
 *
 * The CMS is optional: until `NEXT_PUBLIC_CMS_URL` is set, every call here is a
 * no-op and the forms behave exactly as they did before. Nothing in the UI
 * depends on the result — if the CMS is down, slow or unconfigured, the visitor
 * must never notice.
 */

const CMS = process.env.NEXT_PUBLIC_CMS_URL?.replace(/\/$/, "");

export type Enquiry = {
  name: string;
  email?: string;
  phone?: string;
  service?: string;
  location?: string;
  message?: string;
  /** Which form it came from, so the team can tell them apart in the admin. */
  source?: string;
};

export type EnquiryResult =
  | { status: "recorded" }
  | { status: "skipped" }
  | { status: "failed"; error: string };

/**
 * Record an enquiry. Never throws and never rejects: callers can await it
 * without guarding, and a failure is reported rather than raised.
 */
export async function recordEnquiry(enquiry: Enquiry): Promise<EnquiryResult> {
  if (!CMS) return { status: "skipped" };

  try {
    const res = await fetch(`${CMS}/api/v1/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ source: "website", ...enquiry }),
      // Give up rather than leave the visitor waiting on a slow CMS.
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return { status: "failed", error: `CMS responded ${res.status}` };
    }

    return { status: "recorded" };
  } catch (error) {
    return {
      status: "failed",
      error: error instanceof Error ? error.message : "Request failed",
    };
  }
}
