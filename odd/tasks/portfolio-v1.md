# Feature: portfolio-v1

Locator: `odd/tasks/portfolio-v1.md` · Engram mirror: `odd/portfolio-v1/tasks`
Branch: `feat/portfolio-v1`

## Objective

Replace the dead 2021 Django/Heroku portfolio (BryanOx/PortafoliosBryan) with a modern bilingual (es/en) Next.js 16 portfolio deployed on Vercel.

## Problem / Why

Old site stopped working after Heroku dropped its free tier and its content is outdated ("Junior, Python, Bootstrap"). Also needs to host legal pages (privacy policies) for apps like CGO.

## Scope

- Bilingual routes `/es` and `/en` (Spanish default), locale detection.
- Single page per locale (since T10): header (wordmark, ES/EN, theme switch), hero with stack chips and the project console (links on the screen), compact contact section `#contact`.
- Projects: PreviApp (primary link: Google Play `https://play.google.com/store/apps/details?id=com.bryanox.previapp`, secondary web `https://previapp-web-eight.vercel.app`), Scheduler UY (`https://scheduler-uy.vercel.app`), PrintCost 3D (`https://printcost3d-puce.vercel.app`), KH Growshop client work (`https://www.kushazegrowshop.com`, client permission granted), CGO "coming soon" (Godot game).
- Contact form: Server Action + Nodemailer over Gmail SMTP (App Password via env), validation, honeypot.
- Legal: `/[locale]/cgo/privacy` rendered from CGO's `docs/legal/privacy-policy.md` / `.es.md`.

## Constraints

- Next 16.5.1 / React 19.3 / Tailwind 4 — read `node_modules/next/dist/docs/` before code.
- No paid services. Secrets only via env (`.env.local`, `.env.example` documented).
- English for code/UI copy keys; UI copy provided in both languages.

## Open items

- `.env.example` not created: writing it was denied by local permission settings; the env template is documented in README instead (also `.gitignore` ignores `.env*`, so it would need `git add -f` or a `!.env.example` rule).
- None for legal pages: owner approved `<developer name>` -> Bryan Oxley and `<support email>` -> bryanoxley1999@gmail.com.

## Tasks

- [x] T1 i18n foundation, layout, design system, home page (hero/about/stack)
- [x] T2 Projects section with data module
- [x] T3 Contact form (Server Action + Nodemailer/Gmail SMTP)
- [x] T4 CGO privacy pages (es/en)
- [x] T5 SEO metadata, sitemap/robots, README + `.env.example`
- [x] T6 Content fixes: PreviApp = cocktail recipes app (Android primary), Scheduler UY = online booking for barbershops/professionals, KH Growshop URL -> `https://www.kushazegrowshop.com` (site currently returns 502/503)
- [x] T7 Design system "Console & cartridges": tokens for classic (light) and modern (dark) themes, fonts (Big Shoulders Display, Silkscreen, Instrument Sans), theme switch with persisted choice, no flash, joke copy es/en
- [x] T8 Home hero: stack chips + interactive console (retro console in light, modern console in dark) with project cartridges / digital covers that load the selected project on screen
- [x] T9 Restyle projects, contact, CGO privacy, not-found pages to the new system; reduced motion + a11y pass

- [x] T10 Single-page minimal layout: one page per locale (hero + console + compact contact), project links rendered inside the console screen, remove separate projects/contact pages (no redirects: site never deployed, they 404), remove "About" section and the links panel; CGO privacy stays a standalone route (Play Store requirement)
- [x] T11 Brand assets: favicon, app icons, manifest, localized OG image

Design reference (approved by owner 2026-12-12): canvas artboard "Consola y cartuchos" — local copy `/tmp/claude-1000/s/705000690461/scratchpad/canvas/project/Cartuchos.dc.html`.

## Route declaration

All tasks: delegated direct (writer trigger: 2+ non-trivial files per task).

## Checks

`npm run lint`, `npm run build`. No test runner in project → test-first exception; functional check via build + rendered routes.

## Delivery

Forecast ~1200 authored lines (> 400). Strategy: ask-on-risk; chain strategy asked before PR creation.

## Progress / Evidence

- RDD: off (global) → ordinary checks only.
- T1: `npm run lint` clean; `npm run build` OK (routes /es, /en prerendered static; Proxy active). Root layout in `app/[locale]`, `generateStaticParams` required by Cache Components; `experimental.globalNotFound` + `app/global-not-found.tsx` for unmatched URLs.
- T2: lint clean; build OK (/es/projects, /en/projects static). Data in `lib/projects.ts` (localized summaries, no invented metrics). CGO card links to `/[locale]/cgo/privacy`, delivered in T4.
- T3: lint clean; build OK with no env vars (/es/contact, /en/contact static). Server Action returns error codes rendered by `useActionState` client form; honeypot `website`; missing SMTP env -> localized "unavailable" message, logs never include credentials or message body.
- T4: lint clean; build OK (/es/cgo/privacy, /en/cgo/privacy static). Policies copied to `content/legal/cgo/`, placeholders replaced per owner decision; rendered with `marked` inside a `'use cache'` loader; prerendered HTML has 3 tables and mailto links, no placeholders left.
- T5: lint clean; build OK (all pages + /robots.txt, /sitemap.xml static). `next start` smoke test: `/` -> 307 /en (Accept-Language en) or /es (es/fr/none); /es,/en,/es/projects,/en/contact,/es/cgo/privacy -> 200; /en/nope -> 404; canonical + hreflang es/en/x-default + og:locale present.
- T6: lint clean; build OK (all locale routes still prerendered static). `lib/projects.ts` gains `kind`, `color`, `ink`, `icon` per project (accent colors from the approved mockup); copy rewritten per owner (PreviApp cocktails, Scheduler UY bookings, PrintCost 3D FDM costs in UYU, KH -> kushazegrowshop.com, CGO card games in Godot). New `store` link label.
- T7: lint clean; build OK, 0 warnings (all locale routes static). Tokens as CSS vars on `:root` (classic) and `[data-theme="modern"]`, exposed via `@theme inline`; `modern:` custom variant. Theme init: inline `<head>` script (Next guide "Preventing flash before hydration", `InlineScript` helper) reads `localStorage.theme`, else `prefers-color-scheme`; `ThemeToggle` uses `useSyncExternalStore` + `aria-pressed`, labels/joke swap via CSS so server HTML is already correct. Fonts: Big Shoulders (Google renamed "Big Shoulders Display"; `adjustFontFallback: false` because next/font lacks its metrics), Silkscreen, Instrument Sans. `next start` smoke: theme script and joke copy present in /es and /en HTML.
- T8: lint clean; build OK, 0 warnings (/es, /en static, HTML contains both console variants and the shelf). `components/console/project-console.tsx` (client) holds the selection; classic console/cartridges and modern screen/covers are both rendered and swapped by the `modern:` variant (no theme-dependent markup, no hydration mismatch). Console geometry in CSS with a container-relative unit (`--u = 100cqw / 540`) so it scales on phones; shelf scrolls horizontally below 64rem. Selection: `aria-pressed` buttons + `aria-live` "In the console / Running" line with the project's links. Motion: screen boot (steps clip), cartridge insert, cover scale; all disabled under `prefers-reduced-motion`. Headless Chromium screenshots (1440 light/dark, 390 mobile) match the mockup. Home "about" kept below the shelf; the old stack grid was replaced by hero chips.
- T9: `npm run lint` exit 0; `npm run build` exit 0, 0 warnings, 8 locale routes prerendered static (no env vars). `next start` smoke: /es, /en, /es/projects, /en/contact, /es/cgo/privacy -> 200 with the theme init script; console markup on /es and /en; /en/nope -> 404. Projects page reuses cartridge/cover visuals (static) beside full details; contact form, legal prose (display headings, accent links 5:1 on classic bg), locale and global 404 restyled in both themes (global 404 also gets the theme script). Headless screenshots reviewed for projects (light/dark), contact (dark), privacy (light), 404 (dark). Legacy tokens/utilities and the unused `Section`/`ArrowRightIcon` removed; README features updated.
- T10: `npm run lint` exit 0; `npm run build` exit 0, 0 warnings, no env vars (prerendered: /es, /en, /es/cgo/privacy, /en/cgo/privacy, robots, sitemap; no projects/contact routes). `next start` smoke: /es, /en -> 200 with console, screen links (`cc-link`/`mc-link`) and the contact form (`#contact`); /es/projects, /en/contact -> 404 (coordinator change: no redirects, site never deployed); /es/cgo/privacy -> 200 with "Volver al inicio" link; /en/nope -> 404; sitemap lists only home + CGO privacy. Headless Chromium at 1440 and 390, both themes: no screen overflow (scrollHeight == clientHeight) for PreviApp and Scheduler UY, screen links 44px tall. Console geometry gains `--x` (extra screen height in `--u`, 30 by default, 170 below a 460px container) so links fit on phones; the container moved to `.console-frame` so `--u` can size the stage itself. Links: pixel buttons with notched-corner shadow edges on the classic screen (#16161a on #ffd400, #e8f0ff on #1b2a4a), white/outlined pills on the modern screen; white/cyan focus rings. Removed: About section, "In the console / Running" panel, `project-card`, `project-links`, `nav-links`, two decorative stickers, unused keys (`nav.projects`, `console.classicNow/modernNow`, `about`, `projects.heading/intro/clientWork/tagsLabel`) and project `type`/`tags`. Server Action moved to `lib/contact/actions.ts`. Header nav: "Contact" anchor + ES/EN + theme switch. Shelf scroller got inline padding + `scroll-padding-inline` so the scaled cover is not clipped.
- T10 follow-up (owner): header "Contact" link removed (nav now ES/EN + theme switch; unused `nav.label`/`nav.contact` keys dropped; hero CTA still targets `#contact`); hero h1 line-height 0.9 -> 1 (`leading-none`) so descenders clear the next line; modern stage height trimmed to `480 + --x` units, removing the empty band under the modern console. `npm run lint` exit 0; `npm run build` exit 0, 0 warnings; fresh headless screenshots at 1440/390 in both themes reviewed, no screen overflow, links 44px.
- Spanish tuteo sweep (owner): `hero.contactCta` "Escribime" -> "Escríbeme"; PreviApp summary "tenés a mano" -> "tienes a mano". Searched dictionaries, `lib/projects.ts`, app, components and `content/legal/cgo/privacy-policy.es.md` for voseo endings: no other occurrences (legal copy already tuteo). `npm run lint` exit 0; `npm run build` exit 0.
- T11: logo mark = 16x16 pixel cartridge (label with "BO" monogram, narrower connector with yellow contacts), single source `lib/brand/mark.ts` (grid, classic/modern palettes, `markPaths`, `markSvg`); `components/logo-mark.tsx` renders it themed (header, 32px beside the wordmark) or with a fixed palette (ImageResponse). `app/icon.svg` generated from `markSvg()` with a `prefers-color-scheme: dark` palette; default `app/favicon.ico` removed. `app/apple-icon.png` is a static 180px PNG (mark at 8px/cell on concrete): a generated `apple-icon.tsx` is served at extensionless `/apple-icon`, which the locale proxy matcher redirects (307 to `/es/apple-icon`), so static files with an extension are used. `app/manifest.ts` (es name/description, concrete theme/background, svg + png icons). `app/[locale]/opengraph-image.tsx` 1200x630: wordmark, localized `hero.title`, role, GitHub handle, 352px mark; Big Shoulders Black and Silkscreen vendored as TTF in `lib/og/fonts/` (ImageResponse rejects WOFF2), read at module scope; needs its own `generateStaticParams` (without it the route built as dynamic). Twitter card -> `summary_large_image` (falls back to the OG image). `npm run lint` exit 0; `npm run build` exit 0: `/es|en/opengraph-image` SSG, `/icon.svg`, `/apple-icon.png`, `/manifest.webmanifest` static. `next start` smoke: those routes 200 with image/svg+xml, image/png, application/manifest+json, image/png; /es and /en HTML carry `<link rel="icon" ... image/svg+xml>`, `apple-touch-icon`, manifest link, `og:image` + `twitter:image` 1200x630 (absolute URL from `site.url`, localhost without env). Previews reviewed: OG es/en, favicon at 16/32px on light/dark tabs, header in both themes.
- Commits: T1 c250524, T2 96491b6, T3 d90eb14, T4 5c31a58, T5 a82b890, T6 cabdc63, T7 31aa21c, T8 dc1e556, T9 9187225, T10 9a18b3a, T11 see `git log --grep "feat(brand)"` (branch `feat/portfolio-v1`, not pushed).
