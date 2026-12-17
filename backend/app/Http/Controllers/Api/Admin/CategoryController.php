<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Support\Present;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class CategoryController extends Controller
{
    public function index(): JsonResponse
    {
        $categories = Category::ordered()
            ->withCount(['products', 'projects', 'posts'])
            ->get();

        return response()->json([
            'data' => $categories->map(Present::category(...))->all(),
            'meta' => ['kinds' => Category::KINDS],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlugForKind($data['kind'], $data['name'], $request->input('slug'));

        $category = Category::create($data);

        return response()->json([
            'data' => Present::category($category),
            'message' => "“{$category->name}” created.",
        ], 201);
    }

    public function show(Category $category): JsonResponse
    {
        return response()->json([
            'data' => Present::category($category),
            'meta' => ['kinds' => Category::KINDS],
        ]);
    }

    public function update(Request $request, Category $category): JsonResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlugForKind(
            $data['kind'],
            $data['name'],
            $request->input('slug'),
            $category->id,
        );

        $category->update($data);

        return response()->json([
            'data' => Present::category($category->fresh()),
            'message' => 'Saved.',
        ]);
    }

    public function destroy(Category $category): JsonResponse
    {
        // Content keeps its own row; the foreign key is nulled, so deleting a
        // category never takes products or posts down with it.
        $name = $category->name;
        $category->delete();

        return response()->json([
            'message' => "“{$name}” deleted. Content that used it is now uncategorised.",
        ]);
    }

    /** Slugs are unique per kind, not globally. */
    private function uniqueSlugForKind(string $kind, string $name, ?string $provided, ?int $ignoreId = null): string
    {
        $base = Str::slug($provided ?: $name) ?: 'category';
        $slug = $base;
        $n = 2;

        while (Category::where('kind', $kind)
            ->where('slug', $slug)
            ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
            ->exists()
        ) {
            $slug = "{$base}-{$n}";
            $n++;
        }

        return $slug;
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'kind' => ['required', Rule::in(array_keys(Category::KINDS))],
            'name' => ['required', 'string', 'max:160'],
            'slug' => ['nullable', 'string', 'max:160'],
            'body' => ['nullable', 'string', 'max:2000'],
            'position' => ['nullable', 'integer', 'min:0', 'max:9999'],
        ]);

        $validated['position'] = (int) ($validated['position'] ?? 0);
        $validated['is_published'] = $request->boolean('is_published');

        return $validated;
    }
}
