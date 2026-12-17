<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Solution;
use App\Support\HandlesUploads;
use App\Support\Present;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SolutionController extends Controller
{
    use HandlesUploads;

    public function index(Request $request): JsonResponse
    {
        $solutions = Solution::ordered()->paginate(30);

        return response()->json([
            'data' => $solutions->getCollection()->map(Present::solution(...))->all(),
            'meta' => ['pagination' => Present::pagination($solutions)],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlug('solutions', $data['title'], $request->input('slug'));
        $data['image'] = $this->syncImage($request->input('image'));

        $solution = Solution::create($data);

        return response()->json([
            'data' => Present::solution($solution),
            'message' => "“{$solution->title}” created.",
        ], 201);
    }

    public function show(Solution $solution): JsonResponse
    {
        return response()->json(['data' => Present::solution($solution)]);
    }

    public function update(Request $request, Solution $solution): JsonResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlug('solutions', $data['title'], $request->input('slug'), $solution->id);
        $data['image'] = $this->syncImage($request->input('image'), $solution->image);

        $solution->update($data);

        return response()->json([
            'data' => Present::solution($solution->fresh()),
            'message' => 'Saved.',
        ]);
    }

    public function destroy(Solution $solution): JsonResponse
    {
        $this->deleteUpload($solution->image);
        $title = $solution->title;
        $solution->delete();

        return response()->json(['message' => "“{$title}” deleted."]);
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:160'],
            'slug' => ['nullable', 'string', 'max:160'],
            'blurb' => ['nullable', 'string', 'max:400'],
            'href' => ['nullable', 'string', 'max:255'],
            'position' => ['nullable', 'integer', 'min:0', 'max:9999'],
            'image' => ['nullable', 'string', 'max:255'],
        ]);

        unset($validated['image']);

        $validated['position'] = (int) ($validated['position'] ?? 0);
        $validated['is_published'] = $request->boolean('is_published');

        return $validated;
    }
}
