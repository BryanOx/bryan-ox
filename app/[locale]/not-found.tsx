import Link from "next/link";
import { locale as rootLocale } from "next/root-params";
import { defaultLocale, hasLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function NotFound() {
  const value = await rootLocale();
  const locale = value && hasLocale(value) ? value : defaultLocale;
  const dict = getDictionary(locale);

  return (
    <div className="flex flex-col items-start pb-16 pt-16 sm:pt-24">
      <p className="font-pixel text-sm text-muted">404</p>
      <h1 className="mt-3 font-display text-[clamp(3rem,8vw,5.5rem)] font-black leading-[0.9] text-foreground">
        {dict.notFound.title}
      </h1>
      <p className="mt-5 text-lg text-muted">{dict.notFound.description}</p>
      <Link
        href={`/${locale}`}
        className="mt-8 inline-flex min-h-11 items-center rounded-lg bg-solid px-5 text-[15px] font-semibold text-on-solid hover:opacity-90"
      >
        {dict.notFound.backHome}
      </Link>
    </div>
  );
}
