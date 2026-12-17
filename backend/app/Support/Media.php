<?php

namespace App\Support;

use Illuminate\Support\Str;

class Media
{
    /**
     * A browser-usable URL for a stored image path.
     *
     * Three kinds of value end up in an image column:
     *   - an absolute URL, used as-is;
     *   - /storage/… , uploaded through the CMS and served by this app;
     *   - /images/… , a file in the Next.js site's own public folder, which
     *     this app does not host.
     *
     * Both relative forms are made absolute, because the admin that renders
     * them runs on the site's origin rather than this one — a bare /storage/…
     * path would resolve against the wrong host and show a broken image.
     */
    public static function url(?string $path): ?string
    {
        if (blank($path)) {
            return null;
        }

        if (Str::startsWith($path, ['http://', 'https://', 'data:'])) {
            return $path;
        }

        if (Str::startsWith($path, '/storage/')) {
            return rtrim((string) config('app.url'), '/').$path;
        }

        $site = static::frontendUrl();

        return $site ? rtrim($site, '/').'/'.ltrim($path, '/') : null;
    }

    /** The first origin in FRONTEND_URL — the site these paths belong to. */
    public static function frontendUrl(): ?string
    {
        $origins = array_filter(array_map('trim', explode(',', (string) config('cms.frontend_url'))));

        return $origins[0] ?? null;
    }
}
