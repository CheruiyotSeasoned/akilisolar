<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Support\HandlesUploads;
use App\Support\Present;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    use HandlesUploads;

    public function index(Request $request): JsonResponse
    {
        $products = Product::with('category')
            ->when($request->string('q')->trim()->value(), fn ($q, $term) => $q->where(
                fn ($w) => $w->where('name', 'like', "%{$term}%")
                    ->orWhere('description', 'like', "%{$term}%")
            ))
            ->when($request->filled('category'), fn ($q) => $q->where('category_id', $request->integer('category')))
            ->when($request->filled('state'), fn ($q) => $q->where('is_published', $request->input('state') === 'published'))
            ->ordered()
            ->paginate(20);

        return response()->json([
            'data' => $products->getCollection()->map(Present::product(...))->all(),
            'meta' => [
                'pagination' => Present::pagination($products),
                'categories' => $this->categories(),
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->validated($request);

        $data['slug'] = $this->uniqueSlug('products', $data['name'], $request->input('slug'));
        $data['image'] = $this->syncImage($request->input('image'));

        $product = Product::create($data);

        return response()->json([
            'data' => Present::product($product->fresh('category')),
            'message' => "“{$product->name}” created.",
        ], 201);
    }

    public function show(Product $product): JsonResponse
    {
        return response()->json([
            'data' => Present::product($product->load('category')),
            'meta' => ['categories' => $this->categories()],
        ]);
    }

    public function update(Request $request, Product $product): JsonResponse
    {
        $data = $this->validated($request);

        $data['slug'] = $this->uniqueSlug('products', $data['name'], $request->input('slug'), $product->id);
        $data['image'] = $this->syncImage($request->input('image'), $product->image);

        $product->update($data);

        return response()->json([
            'data' => Present::product($product->fresh('category')),
            'message' => 'Saved.',
        ]);
    }

    public function destroy(Product $product): JsonResponse
    {
        $this->deleteUpload($product->image);
        $name = $product->name;
        $product->delete();

        return response()->json(['message' => "“{$name}” deleted."]);
    }

    /** The shop categories a product may belong to, for the form's select. */
    private function categories(): array
    {
        return Category::kind('product')->ordered()->get()->map(Present::category(...))->all();
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'slug' => ['nullable', 'string', 'max:160'],
            'category_id' => ['nullable', 'exists:categories,id'],
            'variant' => ['nullable', 'string', 'max:160'],
            'description' => ['nullable', 'string', 'max:4000'],
            'price' => ['nullable', 'string', 'max:80'],
            'position' => ['nullable', 'integer', 'min:0', 'max:9999'],
            'image' => ['nullable', 'string', 'max:255'],
        ]);

        unset($validated['image']);

        $validated['position'] = (int) ($validated['position'] ?? 0);
        $validated['is_featured'] = $request->boolean('is_featured');
        $validated['is_published'] = $request->boolean('is_published');

        return $validated;
    }
}
