# Bryan Oxley · Portfolio

Bilingual (Spanish / English) personal portfolio built with Next.js 16 (App Router, Cache Components), React 19 and Tailwind CSS 4. It also hosts legal pages for apps, such as the privacy policy for CGO.

## Features

- `/es` and `/en` routes under `app/[locale]`. Spanish is the default. Visitors are redirected from `/` by `proxy.ts`, based on their `Accept-Language` header.
- Typed dictionaries in `lib/i18n/`. There is no i18n library.
- "Console & cartridges" design: a classic (light) and a modern (dark) theme, switched from the header. The choice is saved in `localStorage`; the default follows `prefers-color-scheme`. An inline script in `<head>` applies it before the first paint (`lib/theme.ts`).
- A single page per locale: hero, an interactive console and a contact section (`#contact`). Picking a project cartridge (classic) or cover (modern) loads it on the console screen, including its links, without navigating. Project data, copy and accent colors live in `lib/projects.ts`.
- A contact form that uses a Server Action and Nodemailer over Gmail SMTP, with server-side validation and a honeypot field.
- A CGO privacy policy at `/[locale]/cgo/privacy`, a standalone page because Google Play requires a policy URL. It is rendered from `content/legal/cgo/*.md` at build time.
- Metadata for each locale, with `hreflang` alternates, OpenGraph, `sitemap.xml` and `robots.txt`.

## Getting started

Requirements: Node.js 20.9 or newer, and npm.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # works without any env vars
npm start
```

## Environment variables

Create a `.env.local` file in the project root. Never commit it, because `.env*` is git-ignored.

```bash
# Public base URL for metadata, sitemap.xml and robots.txt.
# Optional on Vercel (falls back to the production domain).
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Gmail account that sends the contact form emails.
SMTP_USER=your-account@gmail.com
# Gmail App Password (16 characters). Never commit it.
SMTP_PASS=abcdabcdabcdabcd
# Inbox that receives the messages. Defaults to SMTP_USER when empty.
CONTACT_TO=your-account@gmail.com
```

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | No | Canonical base URL. Falls back to `VERCEL_PROJECT_PRODUCTION_URL`, then to `http://localhost:3000`. |
| `SMTP_USER` | For the contact form | Gmail address used to authenticate and send. |
| `SMTP_PASS` | For the contact form | Gmail App Password, not your normal password. |
| `CONTACT_TO` | No | Destination inbox. Defaults to `SMTP_USER`. |

If `SMTP_USER` or `SMTP_PASS` is missing, the site still builds and runs. The form then shows a localized "unavailable" message, and nothing is sent.

### Creating a Gmail App Password

1. Turn on **2-Step Verification** for the Google account: <https://myaccount.google.com/security>.
2. Open **App passwords**: <https://myaccount.google.com/apppasswords>.
3. Enter a name (for example, `portfolio`) and click **Create**.
4. Copy the 16-character password (without spaces) into `SMTP_PASS`.
5. To revoke access later, delete the App Password from the same page.

Gmail always sends from the authenticated account. The visitor's address is set as `Reply-To`, so replying from your inbox answers them directly.

## Deploying on Vercel

1. Push the repository to GitHub and import it at <https://vercel.com/new>. The framework is detected automatically.
2. In **Settings → Environment Variables**, add `SMTP_USER`, `SMTP_PASS` and `CONTACT_TO`. If you use a custom domain, also add `NEXT_PUBLIC_SITE_URL`.
3. Deploy. If you change environment variables later, redeploy so they take effect.

## Project structure

```text
app/
  [locale]/            # root layout, home page, cgo/privacy
  global-not-found.tsx # 404 for URLs that match no route
  sitemap.ts, robots.ts
components/            # header, footer, console, theme and language switches, contact form
content/legal/cgo/     # privacy policy markdown (en / es)
lib/
  i18n/                # locale config, Accept-Language negotiation, dictionaries
  contact/             # Server Action, validation and Gmail mailer
  projects.ts, seo.ts, site.ts, legal.ts
proxy.ts               # locale redirect (Next.js 16 replacement for middleware)
```

## Updating content

- **Copy:** edit `lib/i18n/dictionaries/es.ts` and `en.ts`. Both must satisfy the `Dictionary` type.
- **Projects:** edit `lib/projects.ts`.
- **CGO privacy policy:** replace the files in `content/legal/cgo/`. The source of truth is the CGO repository (`docs/legal/`).
