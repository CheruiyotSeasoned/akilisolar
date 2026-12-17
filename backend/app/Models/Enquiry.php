<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Enquiry extends Model
{
    use HasFactory;

    /** Pipeline stages, in the order the admin shows them. */
    public const STATUSES = [
        'new' => 'New',
        'in_progress' => 'In progress',
        'quoted' => 'Quoted',
        'won' => 'Won',
        'closed' => 'Closed',
    ];

    protected $fillable = [
        'name', 'email', 'phone', 'service', 'location',
        'message', 'source', 'status', 'notes', 'read_at', 'ip',
    ];

    protected function casts(): array
    {
        return ['read_at' => 'datetime'];
    }

    public function scopeUnread($query)
    {
        return $query->whereNull('read_at');
    }

    public function scopeOpen($query)
    {
        return $query->whereIn('status', ['new', 'in_progress', 'quoted']);
    }

    public function getStatusLabelAttribute(): string
    {
        return self::STATUSES[$this->status] ?? ucfirst($this->status);
    }

    /** The admin badge modifier for this status. */
    public function getBadgeClassAttribute(): string
    {
        return match ($this->status) {
            "new" => "badge--new",
            "in_progress" => "badge--progress",
            "quoted" => "badge--quoted",
            "won" => "badge--won",
            default => "badge--closed",
        };
    }
}
