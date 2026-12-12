import type { MetadataRoute } from "next";
import { defaultLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  const dict = getDictionary(defaultLocale);
  return {
    name: dict.meta.title,
    short_name: site.name,
    description: dict.meta.description,
    lang: defaultLocale,
    start_url: "/",
    display: "browser",
    background_color: "#cbc8c2",
    theme_color: "#cbc8c2",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
