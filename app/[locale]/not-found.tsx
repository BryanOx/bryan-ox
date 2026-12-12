import Link from "next/link";
import { locale as rootLocale } from "next/root-params";
import { defaultLocale, hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function NotFound() {
  const value = await rootLocale();
  const locale = value && hasLocale(value) ? value : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <div className="flex flex-col items-start py-28">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {dict.notFound.title}
      </h1>
      <p className="mt-3 text-muted">{dict.notFound.description}</p>
      <Link
        href={`/${locale}`}
        className="mt-8 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent/60"
      >
        {dict.notFound.backHome}
      </Link>
    </div>
  );
}
