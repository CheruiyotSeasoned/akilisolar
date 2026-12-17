<?php

namespace App\Support;

use App\Models\Category;
use App\Models\Enquiry;
use App\Models\Post;
use App\Models\Product;
use App\Models\Project;
use App\Models\Setting;
use App\Models\Solution;
use App\Models\TeamMember;
use App\Models\User;

/**
 * How records look on the wire.
 *
 * The admin lives in the Next.js codebase and talks to this app over JSON, so
 * these shapes are the contract between the two. Keeping them in one class
 * means the admin screens and the tests agree about field names, and that a
 * renamed column is a one-line change here rather than a hunt through
 * controllers.
 *
 * Every image column is sent twice: `image` is the stored path, which is what
 * a form edits and what the site stores, and `imageUrl` is something a browser
 * can actually load. They differ because the admin now runs on the site's
 * origin, not this one.
 */
class Present
{
    /** @return array<string, mixed> */
    public static function product(Product $p): array
    {
        return [
            'id' => $p->id,
            'name' => $p->name,
            'slug' => $p->slug,
            'categoryId' => $p->category_id,
            'category' => $p->category?->name,
            'variant' => $p->variant,
            'description' => $p->description,
            'price' => $p->price,
            'position' => $p->position,
            'image' => $p->image,
            'imageUrl' => Media::url($p->image),
            'isFeatured' => (bool) $p->is_featured,
            'isPublished' => (bool) $p->is_published,
            'updatedAt' => $p->updated_at?->toIso8601String(),
        ];
    }

    /** @return array<string, mixed> */
    public static function solution(Solution $s): array
    {
        return [
            'id' => $s->id,
            'title' => $s->title,
            'slug' => $s->slug,
            'blurb' => $s->blurb,
            'href' => $s->href,
            'position' => $s->position,
            'image' => $s->image,
            'imageUrl' => Media::url($s->image),
            'isPublished' => (bool) $s->is_published,
            'updatedAt' => $s->updated_at?->toIso8601String(),
        ];
    }

    /** @return array<string, mixed> */
    public static function project(Project $p): array
    {
        return [
            'id' => $p->id,
            'title' => $p->title,
            'slug' => $p->slug,
            'categoryId' => $p->category_id,
            'category' => $p->category?->name,
            'location' => $p->location,
            'spec' => $p->spec,
            'body' => $p->body,
            'position' => $p->position,
            'image' => $p->image,
            'imageUrl' => Media::url($p->image),
            'isPublished' => (bool) $p->is_published,
            'updatedAt' => $p->updated_at?->toIso8601String(),
        ];
    }

    /** @return array<string, mixed> */
    public static function post(Post $p): array
    {
        return [
            'id' => $p->id,
            'title' => $p->title,
            'slug' => $p->slug,
            'categoryId' => $p->category_id,
            'category' => $p->category?->name,
            'label' => $p->label,
            'dateLabel' => $p->date_label,
            'excerpt' => $p->excerpt,
            'body' => $p->body,
            'image' => $p->image,
            'imageUrl' => Media::url($p->image),
            // Local time, because the form field is a datetime-local input.
            'publishedAt' => $p->published_at?->format('Y-m-d\TH:i'),
            'isPublished' => $p->is_published,
            'updatedAt' => $p->updated_at?->toIso8601String(),
        ];
    }

    /** @return array<string, mixed> */
    public static function category(Category $c): array
    {
        return [
            'id' => $c->id,
            'kind' => $c->kind,
            'kindLabel' => Category::KINDS[$c->kind] ?? $c->kind,
            'name' => $c->name,
            'slug' => $c->slug,
            'body' => $c->body,
            'position' => $c->position,
            'isPublished' => (bool) $c->is_published,
            // Only present when the query asked for the counts.
            'useCount' => isset($c->products_count)
                ? (int) $c->products_count + (int) $c->projects_count + (int) $c->posts_count
                : null,
        ];
    }

    /** @return array<string, mixed> */
    public static function teamMember(TeamMember $m): array
    {
        return [
            'id' => $m->id,
            'name' => $m->name,
            'slug' => $m->slug,
            'role' => $m->role,
            'dept' => $m->dept,
            'bio' => $m->bio,
            'position' => $m->position,
            'photo' => $m->photo,
            'photoUrl' => Media::url($m->photo),
            'isPublished' => (bool) $m->is_published,
            'updatedAt' => $m->updated_at?->toIso8601String(),
        ];
    }

    /** @return array<string, mixed> */
    public static function enquiry(Enquiry $e): array
    {
        return [
            'id' => $e->id,
            'name' => $e->name,
            'email' => $e->email,
            'phone' => $e->phone,
            'service' => $e->service,
            'location' => $e->location,
            'message' => $e->message,
            'source' => $e->source,
            'status' => $e->status,
            'statusLabel' => $e->status_label,
            'notes' => $e->notes,
            'ip' => $e->ip,
            'isRead' => $e->read_at !== null,
            'readAt' => $e->read_at?->toIso8601String(),
            'receivedAt' => $e->created_at?->toIso8601String(),
        ];
    }

    /** @return array<string, mixed> */
    public static function setting(Setting $s): array
    {
        return [
            'key' => $s->key,
            'group' => $s->group,
            'label' => $s->label,
            'value' => $s->value,
            'type' => $s->type,
            'position' => $s->position,
        ];
    }

    /** @return array<string, mixed> */
    public static function user(User $u): array
    {
        return [
            'id' => $u->id,
            'name' => $u->name,
            'email' => $u->email,
            'role' => $u->role,
            'roleLabel' => $u->role_label,
            'initials' => $u->initials,
            'isAdmin' => $u->isAdmin(),
            'lastLoginAt' => $u->last_login_at?->toIso8601String(),
            'createdAt' => $u->created_at?->toIso8601String(),
        ];
    }

    /**
     * Paginator state in the shape the admin's pager expects.
     *
     * @return array<string, int>
     */
    public static function pagination(\Illuminate\Contracts\Pagination\LengthAwarePaginator $p): array
    {
        return [
            'page' => $p->currentPage(),
            'perPage' => $p->perPage(),
            'total' => $p->total(),
            'lastPage' => $p->lastPage(),
        ];
    }
}
