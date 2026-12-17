import "server-only";

import { cookies } from "next/headers";
import { SESSION_COOKIE, SESSION_MAX_AGE } from "./config";

/*
 * The admin's sign-in token lives in an httpOnly cookie. Client JavaScript
 * never reads it and never sends it anywhere: every call to the CMS is made by
 * this app's own server, which reads the cookie here and forwards the token as
 * a bearer header.
 */

export async function readToken(): Promise<string | null> {
  const store = await cookies();

  return store.get(SESSION_COOKIE)?.value ?? null;
}

export async function writeToken(token: string): Promise<void> {
  const store = await cookies();

  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
}

export async function clearToken(): Promise<void> {
  const store = await cookies();

  store.delete(SESSION_COOKIE);
}
