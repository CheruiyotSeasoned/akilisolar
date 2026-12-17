import type { FieldErrors } from "./api";

/**
 * What every form on the admin gets back from its action.
 *
 * This lives apart from actions.ts because that file is "use server", and such
 * a file may only export async functions — a plain object like `emptyForm`
 * would be rejected at build time.
 */
export type FormState = {
  status: "idle" | "saved" | "error";
  message?: string;
  errors?: FieldErrors;
};

export const emptyForm: FormState = { status: "idle" };
