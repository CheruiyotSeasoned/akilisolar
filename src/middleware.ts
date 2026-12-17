import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/admin/config";

/*
 * A cheap gate in front of the admin: no cookie, no admin screens.
 *
 * This only checks that a token is present — whether it is still valid is
 * settled by the CMS on the first request the shell makes, which redirects
 * here if the answer is no. Doing it this way keeps a network call off every
 * navigation.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const signedIn = request.cookies.has(SESSION_COOKIE);
  const isLogin = pathname === "/admin/login";

  if (isLogin) {
    if (signedIn) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }

    return NextResponse.next();
  }

  if (!signedIn) {
    const login = new URL("/admin/login", request.url);

    if (pathname !== "/admin") {
      login.searchParams.set("next", `${pathname}${search}`);
    }

    return NextResponse.redirect(login);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
