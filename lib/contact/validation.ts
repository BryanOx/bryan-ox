export const contactLimits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 5000 },
} as const;

export type ContactField = "name" | "email" | "message";
export type ContactFieldError = "required" | "tooShort" | "tooLong" | "invalid";

export interface ContactValues {
  name: string;
  email: string;
  message: string;
}

export type ContactValidation =
  | { ok: true; values: ContactValues }
  | {
      ok: false;
      values: ContactValues;
      fieldErrors: Partial<Record<ContactField, ContactFieldError>>;
    };

// Pragmatic check: one "@", no whitespace, and a dot in the domain part.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readText(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function checkLength(
  value: string,
  { min, max }: { min?: number; max: number },
): ContactFieldError | undefined {
  if (!value) return "required";
  if (min !== undefined && value.length < min) return "tooShort";
  if (value.length > max) return "tooLong";
  return undefined;
}

/** Validates the contact form fields. Runs on the server. */
export function validateContact(formData: FormData): ContactValidation {
  const values: ContactValues = {
    // Collapse line breaks so the name can never reach a mail header raw.
    name: readText(formData, "name").replace(/[\r\n]+/g, " "),
    email: readText(formData, "email"),
    message: readText(formData, "message"),
  };

  const fieldErrors: Partial<Record<ContactField, ContactFieldError>> = {};

  const nameError = checkLength(values.name, contactLimits.name);
  if (nameError) fieldErrors.name = nameError;

  const emailError = checkLength(values.email, contactLimits.email);
  if (emailError) fieldErrors.email = emailError;
  else if (!EMAIL_PATTERN.test(values.email)) fieldErrors.email = "invalid";

  const messageError = checkLength(values.message, contactLimits.message);
  if (messageError) fieldErrors.message = messageError;

  return Object.keys(fieldErrors).length > 0
    ? { ok: false, values, fieldErrors }
    : { ok: true, values };
}
