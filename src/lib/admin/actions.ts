"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cms } from "./api";
import { clearToken, writeToken } from "./session";
import {
  RESOURCES,
  UPLOAD_FOLDERS,
  type ResourceKey,
  type UploadFolder,
} from "./resources";
import type { FormState } from "./form-state";
import type { AdminUser } from "./types";

/*
 * Server actions only. The browser posts a form here; this code reads the
 * session cookie and calls the CMS. No token and no CMS URL ever reach the
 * client.
 */

export async function signIn(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin");

  const result = await cms.anonymous.post<{
    token: string;
    user: AdminUser;
  }>("/auth/login", { email, password });

  if (!result.ok) {
    return {
      status: "error",
      message: result.message,
      errors: result.errors,
    };
  }

  await writeToken(result.data.token);

  // Only ever back into the admin, never to a URL someone appended.
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function signOut(): Promise<void> {
  // Revoke it at the CMS as well, so the token cannot be replayed.
  await cms.post("/auth/logout", {}).catch(() => undefined);
  await clearToken();

  redirect("/admin/login");
}

export async function saveRecord(
  resource: ResourceKey,
  id: number | null,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const config = RESOURCES[resource];
  const payload = buildPayload(config.booleans, config.integers, formData);

  const result = id
    ? await cms.put<{ id: number }>(`/admin/${resource}/${id}`, payload)
    : await cms.post<{ id: number }>(`/admin/${resource}`, payload);

  if (!result.ok) {
    return {
      status: "error",
      message: result.message,
      errors: result.errors,
    };
  }

  revalidatePath("/admin", "layout");

  if (!id) {
    // A new record opens in its own editor, the way saving one does.
    redirect(`${config.index}/${result.data.id}`);
  }

  return { status: "saved", message: result.message ?? "Saved." };
}

export async function deleteRecord(
  resource: ResourceKey,
  id: number,
): Promise<void> {
  const config = RESOURCES[resource];
  const result = await cms.delete(`/admin/${resource}/${id}`);

  revalidatePath("/admin", "layout");

  redirect(
    result.ok
      ? config.index
      : `${config.index}?error=${encodeURIComponent(result.message)}`,
  );
}

export async function updateEnquiry(
  id: number,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = await cms.put(`/admin/enquiries/${id}`, {
    status: String(formData.get("status") ?? ""),
    notes: String(formData.get("notes") ?? "").trim() || null,
  });

  if (!result.ok) {
    return { status: "error", message: result.message, errors: result.errors };
  }

  revalidatePath("/admin", "layout");

  return { status: "saved", message: result.message ?? "Enquiry updated." };
}

export async function deleteEnquiry(id: number): Promise<void> {
  await cms.delete(`/admin/enquiries/${id}`);

  revalidatePath("/admin", "layout");

  redirect("/admin/enquiries");
}

export async function saveSettings(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values: Record<string, string> = {};

  for (const [key, value] of formData.entries()) {
    if (typeof value !== "string" || !key.startsWith("values.")) {
      continue;
    }

    values[key.slice("values.".length)] = value;
  }

  const result = await cms.put("/admin/settings", { values });

  if (!result.ok) {
    return { status: "error", message: result.message, errors: result.errors };
  }

  revalidatePath("/admin", "layout");

  return { status: "saved", message: result.message ?? "Settings saved." };
}

export async function saveProfile(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = await cms.put("/admin/profile", {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
  });

  if (!result.ok) {
    return { status: "error", message: result.message, errors: result.errors };
  }

  revalidatePath("/admin", "layout");

  return { status: "saved", message: result.message ?? "Profile saved." };
}

export async function changePassword(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = await cms.put("/admin/profile/password", {
    current_password: String(formData.get("current_password") ?? ""),
    password: String(formData.get("password") ?? ""),
    password_confirmation: String(formData.get("password_confirmation") ?? ""),
  });

  if (!result.ok) {
    return { status: "error", message: result.message, errors: result.errors };
  }

  return { status: "saved", message: result.message ?? "Password changed." };
}

/** Used by the picture field, which uploads before the record is saved. */
export async function uploadImage(
  folder: UploadFolder,
  formData: FormData,
): Promise<
  { ok: true; path: string; url: string } | { ok: false; message: string }
> {
  if (!UPLOAD_FOLDERS.includes(folder)) {
    return { ok: false, message: "Unknown upload folder." };
  }

  const file = formData.get("file");

  if (!(file instanceof File) || file.size === 0) {
    return { ok: false, message: "Choose a picture first." };
  }

  const body = new FormData();
  body.set("file", file);
  body.set("folder", folder);

  const result = await cms.upload<{ path: string; url: string }>(
    "/admin/uploads",
    body,
  );

  if (!result.ok) {
    return {
      ok: false,
      message:
        result.errors?.file?.[0] ?? result.message ?? "That upload failed.",
    };
  }

  return { ok: true, path: result.data.path, url: result.data.url };
}

/**
 * Turn a submitted form into the JSON the API expects: blanks become null so a
 * cleared field actually clears, checkboxes become real booleans, and the
 * numeric fields stop being strings.
 */
function buildPayload(
  booleans: readonly string[],
  integers: readonly string[],
  formData: FormData,
): Record<string, unknown> {
  const payload: Record<string, unknown> = {};

  for (const [key, value] of formData.entries()) {
    // Next puts its own action bookkeeping in here; it is not ours to send.
    if (typeof value !== "string" || key.startsWith("$")) {
      continue;
    }

    if (booleans.includes(key)) {
      continue;
    }

    const trimmed = value.trim();
    payload[key] = trimmed === "" ? null : trimmed;
  }

  for (const key of booleans) {
    payload[key] = formData.get(key) !== null;
  }

  for (const key of integers) {
    const raw = payload[key];
    payload[key] = raw == null ? null : Number(raw);
  }

  return payload;
}
