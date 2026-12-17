import "server-only";

import { CMS_URL, isCmsConfigured } from "./config";
import { readToken } from "./session";

/** A validation failure, keyed by field name, as Laravel reports it. */
export type FieldErrors = Record<string, string[]>;

export type ApiResult<T> =
  | { ok: true; data: T; message?: string }
  | { ok: false; status: number; message: string; errors?: FieldErrors };

/** Thrown when the token is missing or no longer good, so the shell can bounce to the login screen. */
export class NotSignedIn extends Error {
  constructor() {
    super("Not signed in");
    this.name = "NotSignedIn";
  }
}

/** Thrown when CMS_URL is unset — the admin cannot work without it. */
export class CmsNotConfigured extends Error {
  constructor() {
    super("CMS_URL is not set");
    this.name = "CmsNotConfigured";
  }
}

type RequestOptions = {
  method?: string;
  /** Sent as a JSON body. */
  body?: unknown;
  /** Skip the bearer token — only the login endpoint does. */
  anonymous?: boolean;
  /** Sent as multipart instead of JSON. */
  form?: FormData;
};

async function request<T>(
  path: string,
  options: RequestOptions = {},
): Promise<ApiResult<T>> {
  if (!isCmsConfigured) {
    throw new CmsNotConfigured();
  }

  const headers: Record<string, string> = { Accept: "application/json" };

  if (!options.anonymous) {
    const token = await readToken();

    if (!token) {
      throw new NotSignedIn();
    }

    headers.Authorization = `Bearer ${token}`;
  }

  let body: BodyInit | undefined;

  if (options.form) {
    body = options.form;
  } else if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(options.body);
  }

  let response: Response;

  try {
    response = await fetch(`${CMS_URL}/api/v1${path}`, {
      method: options.method ?? (body ? "POST" : "GET"),
      headers,
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
  } catch (error) {
    return {
      ok: false,
      status: 0,
      message:
        error instanceof Error && error.name === "TimeoutError"
          ? "The CMS did not answer in time."
          : "Could not reach the CMS.",
    };
  }

  if (response.status === 401 && !options.anonymous) {
    throw new NotSignedIn();
  }

  if (response.status === 204) {
    return { ok: true, data: undefined as T };
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      message:
        (payload as { message?: string } | null)?.message ??
        `The CMS responded ${response.status}.`,
      errors: (payload as { errors?: FieldErrors } | null)?.errors,
    };
  }

  const envelope = payload as { data?: T; message?: string } | null;

  return {
    ok: true,
    data: (envelope?.data ?? envelope) as T,
    message: envelope?.message,
  };
}

/**
 * A read for a server component. Throws rather than returning a result,
 * because a screen that cannot load its own data has nothing to render.
 */
export async function cmsRead<T>(path: string): Promise<T> {
  const result = await request<T>(path);

  if (!result.ok) {
    throw new Error(result.message);
  }

  return result.data;
}

/** A read that also wants the response's `meta`, which the list screens use. */
export async function cmsReadEnvelope<T, M = unknown>(
  path: string,
): Promise<{ data: T; meta: M }> {
  if (!isCmsConfigured) {
    throw new CmsNotConfigured();
  }

  const token = await readToken();

  if (!token) {
    throw new NotSignedIn();
  }

  const response = await fetch(`${CMS_URL}/api/v1${path}`, {
    headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });

  if (response.status === 401) {
    throw new NotSignedIn();
  }

  if (!response.ok) {
    throw new Error(`The CMS responded ${response.status}.`);
  }

  const payload = (await response.json()) as { data: T; meta: M };

  return { data: payload.data, meta: payload.meta };
}

export const cms = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "POST", body }),
  put: <T>(path: string, body: unknown) =>
    request<T>(path, { method: "PUT", body }),
  delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),
  upload: <T>(path: string, form: FormData) =>
    request<T>(path, { method: "POST", form }),
  anonymous: {
    post: <T>(path: string, body: unknown) =>
      request<T>(path, { method: "POST", body, anonymous: true }),
  },
};
