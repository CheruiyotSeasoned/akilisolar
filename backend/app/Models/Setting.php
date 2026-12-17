<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Setting extends Model
{
    use HasFactory;

    protected $fillable = ['key', 'group', 'label', 'value', 'type', 'position'];

    protected static function booted(): void
    {
        // The API and the site read settings on nearly every request, so the
        // map is cached and busted whenever a row changes.
        static::saved(fn () => Cache::forget('settings.map'));
        static::deleted(fn () => Cache::forget('settings.map'));
    }

    /** @return array<string, string|null> */
    public static function map(): array
    {
        return Cache::rememberForever(
            'settings.map',
            fn () => static::query()->pluck('value', 'key')->all()
        );
    }

    public static function get(string $key, ?string $default = null): ?string
    {
        return static::map()[$key] ?? $default;
    }

    public function scopeOrdered($query)
    {
        return $query->orderBy('group')->orderBy('position')->orderBy('label');
    }
}
