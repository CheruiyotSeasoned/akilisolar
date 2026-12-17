<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * Image and slug handling shared by the admin API controllers.
 *
 * Uploads land on the public disk under `uploads/<folder>/`, served through
 * the `storage` symlink. An editor may also store a path that already exists
 * in the Next.js site's own /public/images folder — those are kept verbatim,
 * so the CMS can describe existing photography without re-uploading it.
 */
trait HandlesUploads
{
    /** Store an uploaded image and return the path to save on the record. */
    protected function storeUpload(UploadedFile $file, string $folder): string
    {
        $name = Str::slug(pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME));
        $name = Str::limit($name ?: 'image', 60, '');
        $name .= '-'.Str::lower(Str::random(6)).'.'.$file->getClientOriginalExtension();

        return '/storage/'.$file->storeAs("uploads/{$folder}", $name, 'public');
    }

    /**
     * Take the path a form submitted and give back the one to store, cleaning
     * up the file it replaces. An empty value clears the image.
     */
    protected function syncImage(?string $incoming, ?string $current = null): ?string
    {
        $incoming = trim((string) $incoming) ?: null;

        if ($incoming !== $current) {
            $this->deleteUpload($current);
        }

        return $incoming;
    }

    /**
     * Remove a file we previously stored. Paths that point at the Next.js
     * site's own /images folder are left alone — they are not ours to delete.
     */
    protected function deleteUpload(?string $path): void
    {
        if (! $path || ! Str::startsWith($path, '/storage/')) {
            return;
        }

        Storage::disk('public')->delete(Str::after($path, '/storage/'));
    }

    /**
     * A slug that is unique for the given table, derived from $source unless
     * the editor typed one. $ignoreId keeps a record from colliding with itself.
     */
    protected function uniqueSlug(
        string $table,
        string $source,
        ?string $provided = null,
        ?int $ignoreId = null,
    ): string {
        $base = Str::slug($provided ?: $source) ?: Str::lower(Str::random(8));
        $slug = $base;
        $n = 2;

        while ($this->slugTaken($table, $slug, $ignoreId)) {
            $slug = "{$base}-{$n}";
            $n++;
        }

        return $slug;
    }

    private function slugTaken(string $table, string $slug, ?int $ignoreId): bool
    {
        return DB::table($table)
            ->where('slug', $slug)
            ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
            ->exists();
    }
}
