/**
 * Public base URL used for metadata, the sitemap and robots.txt.
 * Priority: NEXT_PUBLIC_SITE_URL, then Vercel's production domain, then localhost.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const site = {
  name: "Bryan Oxley",
  url: resolveSiteUrl(),
  githubUrl: "https://github.com/BryanOx",
  githubHandle: "BryanOx",
} as const;

/** Technologies shown as chips in the hero; the first one is highlighted. */
export const stack = [
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Node.js",
  "Python",
  "Go",
  "Godot",
] as const;
