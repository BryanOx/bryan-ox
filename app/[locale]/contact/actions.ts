"use server";

import { sendContactEmail } from "@/lib/contact/mailer";
import {
  validateContact,
  type ContactField,
  type ContactFieldError,
  type ContactValues,
} from "@/lib/contact/validation";

/** Name of the hidden honeypot input; real visitors leave it empty. */
const HONEYPOT_FIELD = "website";

export interface ContactState {
  status: "idle" | "success" | "error";
  error?: "validation" | "unavailable" | "sendFailed";
  fieldErrors?: Partial<Record<ContactField, ContactFieldError>>;
  values?: ContactValues;
}

/**
 * Handles the contact form. Returns error codes instead of text so the
 * client can render them in the visitor's language.
 */
export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Bots tend to fill every field: pretend success and drop the message.
  const honeypot = formData.get(HONEYPOT_FIELD);
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { status: "success" };
  }

  const validation = validateContact(formData);
  if (!validation.ok) {
    return {
      status: "error",
      error: "validation",
      fieldErrors: validation.fieldErrors,
      values: validation.values,
    };
  }

  const result = await sendContactEmail(validation.values);
  if (result === "sent") return { status: "success" };

  return {
    status: "error",
    error: result === "unconfigured" ? "unavailable" : "sendFailed",
    values: validation.values,
  };
}
