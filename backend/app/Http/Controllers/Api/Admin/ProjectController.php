<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Project;
use App\Support\HandlesUploads;
use App\Support\Present;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    use HandlesUploads;

    public function index(Request $request): JsonResponse
    {
        $projects = Project::with('category')
            ->when($request->string('q')->trim()->value(), fn ($q, $term) => $q->where(
                fn ($w) => $w->where('title', 'like', "%{$term}%")
                    ->orWhere('location', 'like', "%{$term}%")
            ))
            ->when($request->filled('category'), fn ($q) => $q->where('category_id', $request->integer('category')))
            ->when($request->filled('state'), fn ($q) => $q->where('is_published', $request->input('state') === 'published'))
            ->ordered()
            ->paginate(20);

        return response()->json([
            'data' => $projects->getCollection()->map(Present::project(...))->all(),
            'meta' => [
                'pagination' => Present::pagination($projects),
                'categories' => $this->categories(),
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlug('projects', $data['title'], $request->input('slug'));
        $data['image'] = $this->syncImage($request->input('image'));

        $project = Project::create($data);

        return response()->json([
            'data' => Present::project($project->fresh('category')),
            'message' => "“{$project->title}” created.",
        ], 201);
    }

    public function show(Project $project): JsonResponse
    {
        return response()->json([
            'data' => Present::project($project->load('category')),
            'meta' => ['categories' => $this->categories()],
        ]);
    }

    public function update(Request $request, Project $project): JsonResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlug('projects', $data['title'], $request->input('slug'), $project->id);
        $data['image'] = $this->syncImage($request->input('image'), $project->image);

        $project->update($data);

        return response()->json([
            'data' => Present::project($project->fresh('category')),
            'message' => 'Saved.',
        ]);
    }

    public function destroy(Project $project): JsonResponse
    {
        $this->deleteUpload($project->image);
        $title = $project->title;
        $project->delete();

        return response()->json(['message' => "“{$title}” deleted."]);
    }

    private function categories(): array
    {
        return Category::kind('project')->ordered()->get()->map(Present::category(...))->all();
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:160'],
            'slug' => ['nullable', 'string', 'max:160'],
            'category_id' => ['nullable', 'exists:categories,id'],
            'location' => ['nullable', 'string', 'max:160'],
            'spec' => ['nullable', 'string', 'max:160'],
            'body' => ['nullable', 'string', 'max:6000'],
            'position' => ['nullable', 'integer', 'min:0', 'max:9999'],
            'image' => ['nullable', 'string', 'max:255'],
        ]);

        unset($validated['image']);

        $validated['position'] = (int) ($validated['position'] ?? 0);
        $validated['is_published'] = $request->boolean('is_published');

        return $validated;
    }
}
