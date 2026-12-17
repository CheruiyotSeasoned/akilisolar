<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Enquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * The write half of the API: the contact form and the survey-request dialog
 * on the Next.js site post here.
 */
class EnquiryController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        // A bot that fills every field it finds trips the honeypot; a person
        // never sees it. Answered => drop it, but report success, so the bot
        // has nothing to learn from the response.
        if (filled($request->input('website'))) {
            return response()->json(['message' => 'Thanks — we will be in touch.'], 201);
        }

        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'email' => ['nullable', 'email', 'max:190'],
            'phone' => ['nullable', 'string', 'max:40'],
            'service' => ['nullable', 'string', 'max:160'],
            'location' => ['nullable', 'string', 'max:190'],
            'message' => ['nullable', 'string', 'max:5000'],
            'source' => ['nullable', 'string', 'max:60'],
        ]);

        // One of the two has to be there, or there is no way to reply.
        if (blank($data['email'] ?? null) && blank($data['phone'] ?? null)) {
            return response()->json([
                'message' => 'Give us an email address or a phone number so we can reply.',
                'errors' => ['email' => ['An email address or phone number is required.']],
            ], 422);
        }

        $enquiry = Enquiry::create([
            ...$data,
            'source' => $data['source'] ?? 'website',
            'status' => 'new',
            'ip' => $request->ip(),
        ]);

        return response()->json([
            'message' => 'Thanks — we will be in touch.',
            'data' => ['id' => $enquiry->id],
        ], 201);
    }
}
