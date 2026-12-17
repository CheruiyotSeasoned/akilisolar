import { NextResponse, type NextRequest } from "next/server";
import { CMS_URL, isCmsConfigured } from "@/lib/admin/config";
import { readToken } from "@/lib/admin/session";

/**
 * The enquiries CSV.
 *
 * A download cannot carry an Authorization header from a plain link, so this
 * sits in between: it reads the session cookie, asks the CMS with the bearer
 * token, and streams the file straight back.
 */
export async function GET(request: NextRequest) {
  if (!isCmsConfigured) {
    return new NextResponse("The CMS is not configured.", { status: 500 });
  }

  const token = await readToken();

  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const status = request.nextUrl.searchParams.get("status");
  const query = status ? `?status=${encodeURIComponent(status)}` : "";

  const response = await fetch(
    `${CMS_URL}/api/v1/admin/enquiries/export${query}`,
    {
      headers: { Authorization: `Bearer ${token}`, Accept: "text/csv" },
      cache: "no-store",
    },
  );

  if (response.status === 401) {
    return NextResponse.redirect(new URL("/admin/signout", request.url));
  }

  if (!response.ok || !response.body) {
    return new NextResponse("The CMS could not produce that export.", {
      status: 502,
    });
  }

  return new NextResponse(response.body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition":
        response.headers.get("Content-Disposition") ??
        'attachment; filename="chagika-enquiries.csv"',
      "Cache-Control": "no-store",
    },
  });
}
