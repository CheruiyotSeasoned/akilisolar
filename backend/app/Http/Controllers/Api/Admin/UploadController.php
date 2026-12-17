<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Support\HandlesUploads;
use App\Support\Media;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/**
 * Image uploads for the admin's forms.
 *
 * Pictures are uploaded on their own rather than with the record, so a form
 * can show a preview before anything is saved, and so every resource endpoint
 * stays plain JSON. The response hands back the path to store on the record
 * and a URL the admin can render immediately.
 */
class UploadController extends Controller
{
    use HandlesUploads;

    /** Folders an upload may go to — not caller-chosen free text. */
    private const FOLDERS = ['products', 'solutions', 'projects', 'posts', 'team'];

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'file' => ['required', 'image', 'max:5120'],
            'folder' => ['required', Rule::in(self::FOLDERS)],
        ]);

        $path = $this->storeUpload($request->file('file'), $request->input('folder'));

        return response()->json([
            'data' => [
                'path' => $path,
                'url' => Media::url($path),
            ],
        ], 201);
    }
}
