<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Post;
use App\Support\HandlesUploads;
use App\Support\Present;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PostController extends Controller
{
    use HandlesUploads;

    public function index(Request $request): JsonResponse
    {
        $posts = Post::with('category')
            ->when($request->string('q')->trim()->value(), fn ($q, $term) => $q->where('title', 'like', "%{$term}%"))
            ->when($request->input('state') === 'draft', fn ($q) => $q->whereNull('published_at'))
            ->when($request->input('state') === 'published', fn ($q) => $q->published())
            ->ordered()
            ->paginate(20);

        return response()->json([
            'data' => $posts->getCollection()->map(Present::post(...))->all(),
            'meta' => [
                'pagination' => Present::pagination($posts),
                'categories' => $this->categories(),
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlug('posts', $data['title'], $request->input('slug'));
        $data['image'] = $this->syncImage($request->input('image'));

        $post = Post::create($data);

        return response()->json([
            'data' => Present::post($post->fresh('category')),
            'message' => "“{$post->title}” created.",
        ], 201);
    }

    public function show(Post $post): JsonResponse
    {
        return response()->json([
            'data' => Present::post($post->load('category')),
            'meta' => ['categories' => $this->categories()],
        ]);
    }

    public function update(Request $request, Post $post): JsonResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlug('posts', $data['title'], $request->input('slug'), $post->id);
        $data['image'] = $this->syncImage($request->input('image'), $post->image);

        $post->update($data);

        return response()->json([
            'data' => Present::post($post->fresh('category')),
            'message' => 'Saved.',
        ]);
    }

    public function destroy(Post $post): JsonResponse
    {
        $this->deleteUpload($post->image);
        $title = $post->title;
        $post->delete();

        return response()->json(['message' => "“{$title}” deleted."]);
    }

    private function categories(): array
    {
        return Category::kind('post')->ordered()->get()->map(Present::category(...))->all();
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:200'],
            'slug' => ['nullable', 'string', 'max:200'],
            'category_id' => ['nullable', 'exists:categories,id'],
            'label' => ['nullable', 'string', 'max:80'],
            'date_label' => ['nullable', 'string', 'max:40'],
            'excerpt' => ['nullable', 'string', 'max:1000'],
            'body' => ['nullable', 'string', 'max:40000'],
            'published_at' => ['nullable', 'date'],
            'image' => ['nullable', 'string', 'max:255'],
        ]);

        unset($validated['image']);

        // "Publish now" is the common case; the date field is there for
        // backdating an older piece or scheduling one ahead.
        if ($request->boolean('publish_now')) {
            $validated['published_at'] = now();
        }

        $validated['published_at'] = $validated['published_at'] ?? null;

        return $validated;
    }
}
