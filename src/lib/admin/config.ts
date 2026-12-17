/**
 * Where the CMS API lives, and what the admin's own cookie is called.
 *
 * CMS_URL is read on the server only, so it can point at an internal address
 * that is not reachable from a browser. It falls back to the public variable
 * the site's forms already use, which is usually the same host.
 */
export const CMS_URL = (
  process.env.CMS_URL ??
  process.env.NEXT_PUBLIC_CMS_URL ??
  ""
).replace(/\/$/, "");

export const SESSION_COOKIE = "chagika_admin";

/** Matches the token lifetime the API issues, so both expire together. */
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

export const isCmsConfigured = CMS_URL !== "";
