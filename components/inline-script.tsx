"use client";

/**
 * Renders a script that runs while the HTML is parsed, before hydration.
 * The client render switches the type to `text/plain` so React does not warn
 * about rendering scripts; `suppressHydrationWarning` covers that mismatch.
 */
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
