import { readFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";
import type { Locale } from "./i18n/config";

const CGO_PRIVACY_FILES: Record<Locale, string> = {
  es: "privacy-policy.es.md",
  en: "privacy-policy.en.md",
};

/**
 * Renders the CGO privacy policy (stored in `content/legal/cgo`) to HTML.
 * Cached so the markdown is read and parsed at build time only.
 */
export async function getCgoPrivacyHtml(locale: Locale): Promise<string> {
  "use cache";
  const file = path.join(
    process.cwd(),
    "content",
    "legal",
    "cgo",
    CGO_PRIVACY_FILES[locale],
  );
  const markdown = await readFile(file, "utf8");
  return marked.parse(markdown, { gfm: true, async: false });
}
