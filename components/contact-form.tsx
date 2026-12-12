"use client";

import { useActionState } from "react";
import {
  submitContact,
  type ContactState,
} from "@/app/[locale]/contact/actions";
import {
  contactLimits,
  type ContactField,
  type ContactFieldError,
} from "@/lib/contact/validation";
import type { Dictionary } from "@/lib/i18n/types";

const initialState: ContactState = { status: "idle" };

const inputClass =
  "mt-2 block w-full rounded-lg border-2 border-transparent bg-chip px-4 py-3 text-foreground placeholder:text-placeholder focus-visible:border-focus focus-visible:outline-none aria-[invalid=true]:border-danger";

type ContactLabels = Dictionary["contact"];

function errorText(
  labels: ContactLabels,
  field: ContactField,
  error: ContactFieldError,
) {
  const limits = contactLimits[field] as { min?: number; max: number };
  return labels.fieldErrors[error]
    .replace("{min}", String(limits.min ?? ""))
    .replace("{max}", String(limits.max));
}

export function ContactForm({ labels }: { labels: ContactLabels }) {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );

  if (state.status === "success") {
    return (
      <div
        role="status"
        className="rounded-[20px] border-2 border-success bg-panel p-6"
      >
        <p className="font-display text-3xl font-black text-foreground">
          {labels.success.title}
        </p>
        <p className="mt-1 text-muted">{labels.success.description}</p>
      </div>
    );
  }

  const fieldError = (field: ContactField) => {
    const error = state.fieldErrors?.[field];
    return error ? errorText(labels, field, error) : undefined;
  };

  const fields: {
    name: ContactField;
    type: "text" | "email" | "textarea";
    autoComplete?: string;
  }[] = [
    { name: "name", type: "text", autoComplete: "name" },
    { name: "email", type: "email", autoComplete: "email" },
    { name: "message", type: "textarea" },
  ];

  return (
    <form action={formAction} noValidate className="space-y-5">
      {/* Honeypot: hidden from people and assistive tech, tempting for bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      {fields.map((field) => {
        const id = `contact-${field.name}`;
        const error = fieldError(field.name);
        const errorId = `${id}-error`;
        const common = {
          id,
          name: field.name,
          required: true,
          maxLength: contactLimits[field.name].max,
          defaultValue: state.values?.[field.name] ?? "",
          placeholder: labels.fields[field.name].placeholder,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
          className: inputClass,
        };
        return (
          <div key={field.name}>
            <label htmlFor={id} className="text-sm font-semibold text-foreground">
              {labels.fields[field.name].label}
            </label>
            {field.type === "textarea" ? (
              <textarea {...common} rows={6} className={`${inputClass} resize-y`} />
            ) : (
              <input {...common} type={field.type} autoComplete={field.autoComplete} />
            )}
            {error ? (
              <p id={errorId} className="mt-2 text-sm font-medium text-danger">
                {error}
              </p>
            ) : null}
          </div>
        );
      })}

      <div aria-live="polite">
        {state.status === "error" && state.error !== "validation" ? (
          <p
            role="alert"
            className="rounded-lg border-2 border-danger bg-chip px-4 py-3 text-sm text-foreground"
          >
            {state.error === "unavailable"
              ? labels.errors.unavailable
              : labels.errors.sendFailed}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={pending}
        aria-disabled={pending}
        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-solid px-6 text-[15px] font-semibold text-on-solid hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? (
          <span
            aria-hidden="true"
            className="size-4 animate-spin rounded-full border-2 border-on-solid/40 border-t-on-solid motion-reduce:animate-none"
          />
        ) : null}
        {pending ? labels.submitting : labels.submit}
      </button>
    </form>
  );
}
