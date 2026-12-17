<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\TeamMember;
use App\Support\HandlesUploads;
use App\Support\Present;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TeamMemberController extends Controller
{
    use HandlesUploads;

    public function index(Request $request): JsonResponse
    {
        $members = TeamMember::ordered()->paginate(40);

        return response()->json([
            'data' => $members->getCollection()->map(Present::teamMember(...))->all(),
            'meta' => [
                'pagination' => Present::pagination($members),
                'departments' => $this->departments(),
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlug('team_members', $data['name'], $request->input('slug'));
        $data['photo'] = $this->syncImage($request->input('photo'));

        $member = TeamMember::create($data);

        return response()->json([
            'data' => Present::teamMember($member),
            'message' => "“{$member->name}” added.",
        ], 201);
    }

    public function show(TeamMember $team): JsonResponse
    {
        return response()->json([
            'data' => Present::teamMember($team),
            'meta' => ['departments' => $this->departments()],
        ]);
    }

    public function update(Request $request, TeamMember $team): JsonResponse
    {
        $data = $this->validated($request);
        $data['slug'] = $this->uniqueSlug('team_members', $data['name'], $request->input('slug'), $team->id);
        $data['photo'] = $this->syncImage($request->input('photo'), $team->photo);

        $team->update($data);

        return response()->json([
            'data' => Present::teamMember($team->fresh()),
            'message' => 'Saved.',
        ]);
    }

    public function destroy(TeamMember $team): JsonResponse
    {
        $this->deleteUpload($team->photo);
        $name = $team->name;
        $team->delete();

        return response()->json(['message' => "“{$name}” removed."]);
    }

    /** Existing departments, so the form can offer them rather than invite typos. */
    private function departments(): array
    {
        return TeamMember::query()
            ->whereNotNull('dept')
            ->distinct()
            ->orderBy('dept')
            ->pluck('dept')
            ->all();
    }

    /** @return array<string, mixed> */
    private function validated(Request $request): array
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'slug' => ['nullable', 'string', 'max:160'],
            'role' => ['nullable', 'string', 'max:160'],
            'dept' => ['nullable', 'string', 'max:160'],
            'bio' => ['nullable', 'string', 'max:2000'],
            'position' => ['nullable', 'integer', 'min:0', 'max:9999'],
            'photo' => ['nullable', 'string', 'max:255'],
        ]);

        unset($validated['photo']);

        $validated['position'] = (int) ($validated['position'] ?? 0);
        $validated['is_published'] = $request->boolean('is_published');

        return $validated;
    }
}
