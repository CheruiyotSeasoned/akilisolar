# Chagika

Solar and clean-energy site for Chagika (Nairobi, Kenya), built with Next.js 15
(App Router), React 19 and Tailwind CSS v4.

All site copy was carried over from the previous site at
`akili-nova-solar.vercel.app` and lives in one place: [`src/lib/content.ts`](src/lib/content.ts).
Edit that file to change wording, stats, team members, projects or navigation —
the pages read from it.

## Two halves

```
src/app/(site)    the public website      → Vercel, www.chagika.co.ke
src/app/admin     the content admin       → Vercel, www.chagika.co.ke/admin
backend/          the Laravel JSON API    → api.chagika.akilinova.co.ke
```

Everything a person looks at is in this codebase, on one design system and one
deploy. [`backend/`](backend/) is a JSON API with no screens of its own; it owns
the content and the enquiries, and it is deployed separately. See
[`backend/README.md`](backend/README.md).

The admin at [`/admin`](src/app/admin) signs in against that API and keeps the
token in an httpOnly cookie. Every call to the API is made by this app's server,
so the token never reaches the browser — which is also why the admin needs no
CORS entry on the API.

Page content still comes from `content.ts`; the CMS is seeded from exactly that
copy, so the two agree, and sections can move to the API one at a time.

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

### Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Overrides the canonical host. Defaults to `https://www.chagika.co.ke`. |
| `CMS_URL` | The [API](backend/) origin, read on the server only — the admin at `/admin` needs it. Unset, the admin shows a setup notice. |
| `NEXT_PUBLIC_CMS_URL` | The same API as the browser sees it. Only the public contact and survey forms use it; unset, those forms post nowhere. |

Copy [`.env.example`](.env.example) to `.env.local` to work locally. On Vercel
all three are set for production, preview and development.

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About, mission and vision |
| `/residential` | Residential solar |
| `/commercial` | Commercial, industrial and water pumping |
| `/cold-rooms` | Chagika cold rooms and market storage |
| `/power-backup` | Backup power — Itel Power Go and Itel Power Tanks |
| `/appliances` | Solar appliances — fridges, freezers and more |
| `/financing` | KCB financing + loan calculator |
| `/portfolio` | Projects, filterable by category |
| `/portfolio/chagika` | Chagika Booths project detail + launch video |
| `/news` | Solar Pulse |
| `/team` | Team, grouped by department |
| `/shop` | Hardware categories |
| `/contact` | Contact details and survey request form |
| `/career` | Open roles |
| `/policy`, `/terms` | Legal |
| `/login` | Client portal sign-in (marketing mock-up, not the admin) |
| `/admin` | The content admin — sign in at `/admin/login` |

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
- **The forms are live.** The contact form and
  the survey dialog post to the CMS's `/api/v1/enquiries` endpoint, and the
  submissions appear under Enquiries in the admin. Without `NEXT_PUBLIC_CMS_URL`
  there is nowhere to send them: the survey dialog still hands off to WhatsApp
  exactly as before, and the contact form says plainly that it is not connected
  rather than pretending to have sent the message. The newsletter and portal
  login forms are still markup only.
- **Legal copy is placeholder.** `/policy` and `/terms` are drafted templates and
  need review by counsel.
- **The loan calculator is indicative.** It uses the standard amortising formula
  at the published 13.5% p.a.; at KES 500,000 over 36 months it returns
  KES 16,967.64/month, matching the figure quoted on the previous site.
- **Five product pictures are deliberately missing.** Every battery photograph
  in `public/images/` carries another manufacturer's branding (solarmust, SRNE,
  felicitysolar), so using one as the picture of an *Itel Power Go* would
  misrepresent the product. The product cards instead point at filenames that do
  not exist yet, which `Photo` renders as the brand gradient. Drop the real
  photographs in at these exact paths and they appear with no code change:

  | File to add | Used by |
  | --- | --- |
  | `public/images/product-chagika-cold-room.jpg` | Chagika Market Cold Room |
  | `public/images/product-itel-power-go.jpg` | Itel Power Go (shop card + `/power-backup`) |
  | `public/images/product-itel-power-tanks.jpg` | Itel Power Tanks (shop card + `/power-backup`) |
  | `public/images/product-solar-chest-freezer.jpg` | Solar Chest Freezer |
  | `public/images/product-solar-fridge.jpg` | Solar Fridge |

  Page heroes and solution cards still use the existing installation
  photography, which is contextual background rather than a claim about a
  particular product.
- **The new product lines carry no prices or specifications.** Cold rooms,
  the Itel Power ranges and the solar appliances all read "Price on request",
  and the copy deliberately avoids quoting capacities, run-times or
  temperatures, because none were supplied. Add the real figures in the CMS
  (Shop products) once sales confirm them.
- **Verify the Chagika details.** The facts on `/portfolio/chagika` (launch date,
  first site, six seats, triangular solar roof, sockets beneath the seats, the
  Uhuru Park expansion line) come from press coverage of the launch, not from
  internal records — confirm them before publishing.
