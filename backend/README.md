# Chagika CMS

The PHP/Laravel API behind [chagika.co.ke](https://www.chagika.co.ke). It owns
the content — shop products, solutions, projects, news, team, categories,
settings — and the enquiries the website's forms send in.

**It has no screens.** The admin dashboard lives in the Next.js codebase in the
parent folder, at [`src/app/admin`](../src/app/admin), and talks to this app
over JSON with a bearer token. One codebase, one design system, one deploy for
anything a person looks at; this app is only the data.

The website still ships its own copy of the content in
[`src/lib/content.ts`](../src/lib/content.ts), and this CMS is seeded from
exactly that copy, so the two agree on day one and the public pages can be moved
over to the API one at a time rather than in one jump.

## Where it is deployed

Production lives on the akilinova cPanel host, as a subdomain of
`akilinova.co.ke` alongside the other APIs on that account:

| | |
| --- | --- |
| **API** | https://api.chagika.akilinova.co.ke |
| **App root** | `~/api.chagika.akilinova.co.ke` |
| **Document root** | `~/api.chagika.akilinova.co.ke/public` |
| **Database** | MySQL `treepass_chagika`, user `treepass_chagika` |
| **TLS** | cPanel AutoSSL (Let's Encrypt), renews itself |
| **PHP** | 8.2 |

`.env` sits one level above the document root, so it is not web-reachable.
Composer is not installed system-wide; a `composer.phar` lives in the app root.

The website on Vercel points at it through `CMS_URL` and
`NEXT_PUBLIC_CMS_URL`, both already set for production, preview and
development.

### Deploying a change

```bash
# from the repository root
cd backend
tar czf - --exclude=vendor --exclude=.env --exclude='storage/logs/*' \
  --exclude='storage/app/public/uploads/*' --exclude='bootstrap/cache/*.php' . \
  | ssh akilinova 'tar xzf - -C ~/api.chagika.akilinova.co.ke'

ssh akilinova 'cd ~/api.chagika.akilinova.co.ke \
  && php -d memory_limit=-1 composer.phar install --no-dev --optimize-autoloader \
  && php artisan migrate --force \
  && php artisan config:cache && php artisan route:cache'
```

`config:cache` and `route:cache` must be re-run after any change to
`.env`, `config/` or `routes/` — a cached config ignores the file.

### Moving it to api.chagika.co.ke

The API answers on `akilinova.co.ke` because that domain's DNS is on this
cPanel account and `chagika.co.ke` is not. To serve it from the site's own
domain instead, point `api.chagika.co.ke` at `15.235.183.163` with an A
record at the registrar, add it in cPanel as an alias of this subdomain, let
AutoSSL issue the certificate, then change `CMS_URL`,
`NEXT_PUBLIC_CMS_URL` and `APP_URL`. Nothing in the code assumes either
hostname.

## Requirements

- PHP 8.2+ with `pdo_sqlite` (or `pdo_mysql`), `mbstring`, `openssl`, `gd`,
  `fileinfo`, `zip`
- Composer 2
- No Node toolchain, and no front-end build: there is nothing here to compile.

## Getting started

```bash
cd backend
composer install
cp .env.example .env          # already done if you cloned with .env present
php artisan key:generate
php artisan migrate --seed    # creates the schema and loads the current content
php artisan storage:link      # so uploaded images are served
php artisan serve             # http://127.0.0.1:8000
```

Then point the website at it — in the repository root's `.env.local`:

```
CMS_URL=http://127.0.0.1:8000
```

…and open `/admin` on the site. Nothing in this app answers a browser directly;
`/` is not a page.

`migrate --seed` creates an administrator. The email comes from `ADMIN_EMAIL`;
if `ADMIN_PASSWORD` is blank the seeder generates a password and prints it
**once**. To set or reset one later:

```bash
php artisan chagika:admin                          # interactive
php artisan chagika:admin you@chagika.co.ke        # reset, prints a new password
php artisan chagika:admin new@chagika.co.ke --role=editor --name="Jane"
php artisan chagika:admin --list
```

### Using MySQL instead of SQLite

SQLite is the default because it needs no server. For MySQL, create the database
and set these in `.env`, then re-run `php artisan migrate --seed`:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=chagika_cms
DB_USERNAME=chagika
DB_PASSWORD=…
```

## How signing in works

```
browser ──cookie──▶ Next.js server ──bearer token──▶ this API
```

`POST /api/v1/auth/login` returns a Sanctum personal access token that expires
in seven days. The admin's own server keeps it in an httpOnly cookie and
forwards it as `Authorization: Bearer …` on every later request. The token is
never readable from client JavaScript, and the browser never speaks to this API
at all — which is also why the admin needs no CORS entry.

Sign-in attempts are throttled two ways: 5 failures per email + IP for five
minutes, and 10 requests a minute to the endpoint itself.

### Roles

- **Editor** — all content, and the enquiries inbox.
- **Administrator** — all of that, plus accounts and site settings.

The last remaining administrator cannot demote or delete themselves, and nobody
can delete their own account.

## API

Everything is under `/api/v1`, and every response is `{ "data": … }`, with
`{ "meta": … }` alongside it on the admin's list endpoints (pagination, and the
options a form needs, such as category choices).

### Public — the website

Read endpoints serve **published content only**: drafts, unpublished items and
future-dated posts never leave the admin.

| Method | Endpoint | Notes |
| --- | --- | --- |
| GET | `/products` | `?category=<slug>`, `?featured=1` |
| GET | `/solutions` | |
| GET | `/projects` | `?category=<slug>` |
| GET | `/posts` | `?limit=<n>` |
| GET | `/posts/{slug}` | 404 if unpublished |
| GET | `/team` | |
| GET | `/categories` | `?kind=product\|project\|post` |
| GET | `/settings` | Flat key/value map |
| POST | `/enquiries` | The site's contact and survey forms |

### Signing in

| Method | Endpoint | Notes |
| --- | --- | --- |
| POST | `/auth/login` | `{ email, password }` → `{ token, expiresAt, user }` |
| GET | `/auth/me` | The signed-in account |
| POST | `/auth/logout` | Revokes the token used to make the call |

### Admin — everything below needs a token

| Method | Endpoint | Notes |
| --- | --- | --- |
| GET | `/admin/dashboard` | Counts, 14-day trend, recent enquiries, draft counts |
| GET | `/admin/enquiries` | `?q=&status=&unread=1&page=` |
| GET | `/admin/enquiries/{id}` | Marks it read |
| PUT | `/admin/enquiries/{id}` | `{ status, notes }` |
| DELETE | `/admin/enquiries/{id}` | |
| GET | `/admin/enquiries/unread-count` | Feeds the sidebar badge |
| GET | `/admin/enquiries/export` | CSV; honours `?status=` |
| — | `/admin/products` | Full CRUD; `?q=&category=&state=&page=` |
| — | `/admin/solutions` | Full CRUD |
| — | `/admin/projects` | Full CRUD; `?q=&category=&state=&page=` |
| — | `/admin/posts` | Full CRUD; `?q=&state=&page=` |
| — | `/admin/categories` | Full CRUD |
| — | `/admin/team` | Full CRUD |
| POST | `/admin/uploads` | `file` + `folder`, returns the path to store |
| PUT | `/admin/profile` | Your own name and email |
| PUT | `/admin/profile/password` | Needs `current_password` |
| GET&nbsp;/&nbsp;PUT | `/admin/settings` | Administrators only |
| — | `/admin/users` | Full CRUD; administrators only |

“Full CRUD” means `GET`, `POST /`, `GET /{id}`, `PUT /{id}`, `DELETE /{id}`.

### Posting an enquiry

```bash
curl -X POST https://cms.chagika.co.ke/api/v1/enquiries \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "Mercy Wanjiru",
    "email": "mercy@example.com",
    "phone": "+254700111222",
    "service": "Cold Room / Market Storage",
    "location": "Gikomba, Nairobi",
    "message": "We need shared cold storage for about 40 traders."
  }'
```

`name` is required, and so is at least one of `email` or `phone` — otherwise
there is no way to reply. Submissions are rate limited to 12 a minute per
address. A `website` field acts as a honeypot: fill it and the request reports
success but stores nothing.

### Pictures

Image columns hold a **path**, and there are two kinds:

- `/storage/uploads/<type>/…` — uploaded through `POST /admin/uploads`, stored
  on the `public` disk, served by this app. Deleting or replacing the record
  deletes the file.
- `/images/…` — a file in the website's own `public/images` folder. This app
  does not host those and never deletes them; it only resolves them against
  `FRONTEND_URL` so the admin can show a preview.

Every record is sent with both the stored path (`image`) and a URL a browser can
load (`imageUrl`), because the admin runs on the website's origin rather than
this one.

### CORS

Browsers may only call the API from the origins in `FRONTEND_URL`
(comma-separated), enforced by [`config/cors.php`](config/cors.php). That covers
the public contact and survey forms, which post from the visitor's browser. The
admin is unaffected either way: its requests come from the website's server.

## Wiring the website's pages to the CMS

The public pages still import `src/lib/content.ts`. To move a section over,
fetch the endpoint in the server component and keep the static import as the
fallback:

```ts
// src/lib/cms.ts
const CMS = process.env.CMS_URL;

export async function cms<T>(path: string, fallback: T): Promise<T> {
  if (!CMS) return fallback;
  try {
    const res = await fetch(`${CMS}/api/v1${path}`, { next: { revalidate: 300 } });
    if (!res.ok) return fallback;
    return (await res.json()).data as T;
  } catch {
    return fallback; // the CMS being down must never take the site down
  }
}
```

Doing it that way means the site keeps rendering if the CMS is unreachable, and
each section can be migrated on its own.

## Tests

```bash
php artisan test
```

90 feature tests cover sign-in, throttling and token revocation, the role
boundary on every guarded endpoint, CRUD for all six content types including
uploads, slug collisions and picture replacement, draft and scheduled
visibility, the enquiries pipeline and its CSV, the dashboard's numbers, and the
public content API.

## Before going live

- **Set `APP_ENV=production` and `APP_DEBUG=false`.** Debug mode leaks stack
  traces.
- **Point the web server at `backend/public/`**, not at `backend/`.
- **Set `APP_URL`** to this app's real origin — uploaded pictures are previewed
  in the admin through it.
- **Set `FRONTEND_URL`** to the real site origin, not `localhost`.
- **Serve it over HTTPS.** Tokens travel on every admin request.
- **Change the seeded administrator password** and remove `ADMIN_PASSWORD` from
  `.env` once accounts exist.
- **Back up the database.** On SQLite that is `database/database.sqlite`; the
  uploads live in `storage/app/public/`.
- **Cache config and routes** on deploy: `php artisan config:cache` and
  `php artisan route:cache`.
