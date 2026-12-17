<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Enquiry;
use App\Support\Present;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\StreamedResponse;

class EnquiryController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $enquiries = Enquiry::query()
            ->when($request->string('q')->trim()->value(), fn ($q, $term) => $q->where(
                fn ($w) => $w->where('name', 'like', "%{$term}%")
                    ->orWhere('email', 'like', "%{$term}%")
                    ->orWhere('phone', 'like', "%{$term}%")
                    ->orWhere('message', 'like', "%{$term}%")
            ))
            ->when($request->filled('status'), fn ($q) => $q->where('status', $request->input('status')))
            ->when($request->input('unread') === '1', fn ($q) => $q->unread())
            ->latest()
            ->paginate(25);

        return response()->json([
            'data' => $enquiries->getCollection()->map(Present::enquiry(...))->all(),
            'meta' => [
                'pagination' => Present::pagination($enquiries),
                'statuses' => Enquiry::STATUSES,
                'counts' => Enquiry::query()
                    ->selectRaw('status, count(*) as total')
                    ->groupBy('status')
                    ->pluck('total', 'status')
                    ->all(),
                'unread' => Enquiry::unread()->count(),
                'total' => Enquiry::count(),
            ],
        ]);
    }

    public function show(Enquiry $enquiry): JsonResponse
    {
        // Opening one marks it read; that is the whole point of the badge.
        if (! $enquiry->read_at) {
            $enquiry->forceFill(['read_at' => now()])->save();
        }

        return response()->json([
            'data' => Present::enquiry($enquiry),
            'meta' => ['statuses' => Enquiry::STATUSES],
        ]);
    }

    public function update(Request $request, Enquiry $enquiry): JsonResponse
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(array_keys(Enquiry::STATUSES))],
            'notes' => ['nullable', 'string', 'max:5000'],
        ]);

        $enquiry->update($data);

        return response()->json([
            'data' => Present::enquiry($enquiry->fresh()),
            'message' => 'Enquiry updated.',
        ]);
    }

    public function destroy(Enquiry $enquiry): JsonResponse
    {
        $enquiry->delete();

        return response()->json(['message' => 'Enquiry deleted.']);
    }

    /** How many are unread — the sidebar badge asks for this on every page. */
    public function unreadCount(): JsonResponse
    {
        return response()->json(['data' => ['unread' => Enquiry::unread()->count()]]);
    }

    /** Everything currently filtered, as CSV, for the sales team's own tooling. */
    public function export(Request $request): StreamedResponse
    {
        $query = Enquiry::query()
            ->when($request->filled('status'), fn ($q) => $q->where('status', $request->input('status')))
            ->latest();

        $filename = 'chagika-enquiries-'.now()->format('Y-m-d').'.csv';

        return response()->streamDownload(function () use ($query) {
            $out = fopen('php://output', 'w');

            fputcsv($out, [
                'Received', 'Name', 'Email', 'Phone', 'Service',
                'Location', 'Status', 'Source', 'Message', 'Notes',
            ]);

            $query->chunk(200, function ($rows) use ($out) {
                foreach ($rows as $row) {
                    fputcsv($out, [
                        $row->created_at?->toDateTimeString(),
                        $row->name,
                        $row->email,
                        $row->phone,
                        $row->service,
                        $row->location,
                        $row->status_label,
                        $row->source,
                        $row->message,
                        $row->notes,
                    ]);
                }
            });

            fclose($out);
        }, $filename, ['Content-Type' => 'text/csv']);
    }
}
