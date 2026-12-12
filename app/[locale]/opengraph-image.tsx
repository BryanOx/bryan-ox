import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/logo-mark";
import { classicMarkPalette } from "@/lib/brand/mark";
import { hasLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { site } from "@/lib/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// ImageResponse needs TTF/OTF/WOFF data (no WOFF2), so the faces used by the
// site are vendored as static TTF instances. They never depend on the request,
// so they are read once at module scope.
const fontDir = join(process.cwd(), "lib/og/fonts");
const [displayFont, pixelFont] = await Promise.all([
  readFile(join(fontDir, "BigShoulders-Black.ttf")),
  readFile(join(fontDir, "Silkscreen-Regular.ttf")),
]);

const ink = "#16161a";

// Image routes do not inherit the layout's static params; list the locales
// here so every card is generated at build time.
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * Share card per locale: the localized headline beside a large pixel
 * cartridge, on the concrete background of the classic theme.
 */
export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: "64px 72px",
          background: "#cbc8c2",
          color: ink,
        }}
      >
        <div
          style={{
            width: 640,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              fontFamily: "Big Shoulders",
              fontSize: 44,
              letterSpacing: 2,
              lineHeight: 1,
            }}
          >
            BRYAN OXLEY
          </div>
          <div
            style={{
              fontFamily: "Big Shoulders",
              fontSize: 92,
              lineHeight: 1,
            }}
          >
            {dict.hero.title}
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Silkscreen",
              fontSize: 24,
              lineHeight: 1.4,
            }}
          >
            <span>{dict.hero.role}</span>
            <span style={{ color: "#33333a" }}>
              github.com/{site.githubHandle}
            </span>
          </div>
        </div>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          {/* 22px per grid cell keeps every pixel of the mark the same size. */}
          <LogoMark size={352} palette={classicMarkPalette} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Big Shoulders", data: displayFont, weight: 900, style: "normal" },
        { name: "Silkscreen", data: pixelFont, weight: 400, style: "normal" },
      ],
    },
  );
}
