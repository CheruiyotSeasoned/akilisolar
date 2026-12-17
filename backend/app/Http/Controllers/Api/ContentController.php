<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Post;
use App\Models\Product;
use App\Models\Project;
use App\Models\Setting;
use App\Models\Solution;
use App\Models\TeamMember;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * Read-only content for the Next.js front end. Everything here is published
 * content only — drafts never leave the admin.
 */
class ContentController extends Controller
{
    public function products(Request $request): JsonResponse
    {
        $products = Product::with('category')
            ->published()
            ->when($request->filled('category'), fn ($q) => $q->whereHas(
                'category',
                fn ($c) => $c->where('slug', $request->string('category'))
            ))
            ->when($request->boolean('featured'), fn ($q) => $q->where('is_featured', true))
            ->ordered()
            ->get()
            ->map(fn (Product $p) => [
                'slug' => $p->slug,
                'name' => $p->name,
                'category' => $p->category?->name,
                'categorySlug' => $p->category?->slug,
                'variant' => $p->variant,
                'description' => $p->description,
                'price' => $p->price,
                'image' => $p->image,
                'featured' => $p->is_featured,
            ]);

        return response()->json(['data' => $products]);
    }

    public function solutions(): JsonResponse
    {
        $solutions = Solution::published()->ordered()->get()
            ->map(fn (Solution $s) => [
                'slug' => $s->slug,
                'title' => $s->title,
                'blurb' => $s->blurb,
                'href' => $s->href,
                'image' => $s->image,
            ]);

        return response()->json(['data' => $solutions]);
    }

    public function projects(Request $request): JsonResponse
    {
        $projects = Project::with('category')
            ->published()
            ->when($request->filled('category'), fn ($q) => $q->whereHas(
                'category',
                fn ($c) => $c->where('slug', $request->string('category'))
            ))
            ->ordered()
            ->get()
            ->map(fn (Project $p) => [
                'slug' => $p->slug,
                'title' => $p->title,
                'location' => $p->location,
                'spec' => $p->spec,
                'body' => $p->body,
                'category' => $p->category?->name,
                'image' => $p->image,
            ]);

        return response()->json(['data' => $projects]);
    }

    public function posts(Request $request): JsonResponse
    {
        $posts = Post::with('category')
            ->published()
            ->ordered()
            ->limit((int) $request->integer('limit', 50) ?: 50)
            ->get()
            ->map(fn (Post $p) => [
                'slug' => $p->slug,
                'title' => $p->title,
                'label' => $p->label ?? $p->category?->name,
                'date' => $p->date_label ?? $p->published_at?->format('M y'),
                'publishedAt' => $p->published_at?->toIso8601String(),
                'excerpt' => $p->excerpt,
                'body' => $p->body,
                'image' => $p->image,
            ]);

        return response()->json(['data' => $posts]);
    }

    public function post(string $slug): JsonResponse
    {
        $post = Post::with('category')->published()->where('slug', $slug)->firstOrFail();

        return response()->json([
            'data' => [
                'slug' => $post->slug,
                'title' => $post->title,
                'label' => $post->label ?? $post->category?->name,
                'date' => $post->date_label ?? $post->published_at?->format('M y'),
                'publishedAt' => $post->published_at?->toIso8601String(),
                'excerpt' => $post->excerpt,
                'body' => $post->body,
                'image' => $post->image,
            ],
        ]);
    }

    public function team(): JsonResponse
    {
        $members = TeamMember::published()->ordered()->get()
            ->map(fn (TeamMember $m) => [
                'slug' => $m->slug,
                'name' => $m->name,
                'role' => $m->role,
                'dept' => $m->dept,
                'bio' => $m->bio,
                'photo' => $m->photo,
            ]);

        return response()->json(['data' => $members]);
    }

    public function categories(Request $request): JsonResponse
    {
        $categories = Category::query()
            ->where('is_published', true)
            ->when($request->filled('kind'), fn ($q) => $q->where('kind', $request->string('kind')))
            ->ordered()
            ->get()
            ->map(fn (Category $c) => [
                'kind' => $c->kind,
                'slug' => $c->slug,
                'name' => $c->name,
                'body' => $c->body,
            ]);

        return response()->json(['data' => $categories]);
    }

    public function settings(): JsonResponse
    {
        return response()->json(['data' => Setting::map()]);
    }
}
