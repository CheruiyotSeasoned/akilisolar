# Chagika

Solar and clean-energy site for Chagika (Nairobi, Kenya), built with Next.js 15
(App Router), React 19 and Tailwind CSS v4.

All site copy was carried over from the previous site at
`akili-nova-solar.vercel.app` and lives in one place: [`src/lib/content.ts`](src/lib/content.ts).
Edit that file to change wording, stats, team members, projects or navigation —
the pages read from it.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About, mission and vision |
| `/residential` | Residential solar |
| `/commercial` | Commercial, industrial and water pumping |
| `/financing` | KCB financing + loan calculator |
| `/portfolio` | Projects, filterable by category |
| `/portfolio/chagika` | Chagika Booths project detail + launch video |
| `/news` | Solar Pulse |
| `/team` | Team, grouped by department |
| `/shop` | Hardware categories |
| `/contact` | Contact details and survey request form |
| `/career` | Open roles |
| `/policy`, `/terms` | Legal |
| `/login` | Client portal sign-in |

## Design system

Tokens are defined CSS-first in the `@theme` block of
[`src/app/globals.css`](src/app/globals.css):

- **mint** (`mint-50…300`) — the pale green panels
- **brand** (`brand-400…700`) — primary green
- **lime-accent** — the high-voltage accent used on dark backgrounds
- **forest** (`forest-700…900`) — dark sections, footer, hero overlays

Shared pieces live in [`src/components/`](src/components/): `ui.tsx` (pill
buttons with the circular arrow badge, eyebrows, split headings), `sections.tsx`
(page hero, CTA band, stat grid), plus `Header`, `Footer` and `Photo`.

`Photo` wraps `next/image` and falls back to a brand gradient if an image fails
to load.

## Images

All photography is **self-hosted** in [`public/images/`](public/images/) (29
files, ~7 MB) rather than hotlinked, so pages render identically offline and in
production. Swap in real project photography by replacing the files and keeping
the names, or by editing the paths in `src/lib/content.ts`.

Licensing of the placeholder photography — all of it chosen to need **no
attribution** and to allow commercial use:

| Files | Source | Licence |
| --- | --- | --- |
| `profile-*.jpg` (USDA REAP / Webb Farm set, "Technicians working on a solar panel installation") | Wikimedia Commons | Public domain |
| `profile-africa-install.jpg`, `profile-community-water.jpg` (Innovation Africa) | Wikimedia Commons | CC0 |
| everything else | Unsplash | Unsplash Licence |

Commons also has strong Kenya-specific shots (`Solar Installation in Kenya`,
`3.6 Kw Solar System Installation In Kenya`) under **CC BY-SA 4.0**. They are a
better fit for the brand but carry attribution and share-alike obligations, so
they are deliberately not used here — add them only with a visible credit.

`chagika-logo.jpg` is the supplied brand lockup (green on white), so `Wordmark`
places it on a white chip on dark surfaces such as the header. The favicon
([`src/app/icon.png`](src/app/icon.png)) is the emblem cropped from it.

The Chagika launch video is embedded from YouTube via
[`YouTubeEmbed`](src/components/YouTubeEmbed.tsx), which uses
`youtube-nocookie.com` so viewers are not tracked before pressing play.

## SEO

- The site URL defaults to `https://www.chagika.co.ke` ([`src/lib/seo.ts`](src/lib/seo.ts));
  set `NEXT_PUBLIC_SITE_URL` to override it for previews or a domain change.
- Every page builds its metadata with `pageMeta()`, which sets the canonical URL
  and Open Graph / Twitter tags. Use it for new pages.
- [`robots.ts`](src/app/robots.ts) and [`sitemap.ts`](src/app/sitemap.ts) generate
  `/robots.txt` and `/sitemap.xml`. Add new routes to the sitemap list.
- The root layout emits `LocalBusiness` JSON-LD (name, logo, phone, address).
- `/login` is `noindex` and excluded from the sitemap.
- The social share card is `public/images/og-image.png` (1200×630).

## Notes before going live

- **Contact email.** The site lives at `www.chagika.co.ke`, but the contact email
  carried over from the old site is still `info@akilinova.co.ke` (in
  [`src/lib/content.ts`](src/lib/content.ts)). Update it once a Chagika mailbox exists.
- **Forms are markup only.** The contact, newsletter and portal login forms have
  no submit handler or backend wired up yet.
- **Legal copy is placeholder.** `/policy` and `/terms` are drafted templates and
  need review by counsel.
- **The loan calculator is indicative.** It uses the standard amortising formula
  at the published 13.5% p.a.; at KES 500,000 over 36 months it returns
  KES 16,967.64/month, matching the figure quoted on the previous site.
- **Photography is stock.** Replace the files in `public/images/` with real
  installation photos.
- **Verify the Chagika details.** The facts on `/portfolio/chagika` (launch date,
  first site, six seats, triangular solar roof, sockets beneath the seats, the
  Uhuru Park expansion line) come from press coverage of the launch, not from
  internal records — confirm them before publishing.
