import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/admin/config";

/**
 * Drops the session cookie and sends you to the login screen.
 *
 * The shell redirects here when the CMS says the token is no longer good. A
 * server component cannot clear a cookie, and leaving a dead one in place
 * would bounce between the gate and the shell forever.
 */
export function GET(request: NextRequest) {
  const login = new URL("/admin/login", request.url);
  login.searchParams.set("expired", "1");

  const response = NextResponse.redirect(login);
  response.cookies.delete(SESSION_COOKIE);

  return response;
}
