<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Enquiry;
use App\Models\Post;
use App\Models\Product;
use App\Models\Project;
use App\Models\Solution;
use App\Models\TeamMember;
use App\Support\Present;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function __invoke(): JsonResponse
    {
        // Fourteen-day sparkline of incoming enquiries, oldest day first.
        $since = now()->subDays(13)->startOfDay();
        $byDay = Enquiry::query()
            ->where('created_at', '>=', $since)
            ->get(['created_at'])
            ->groupBy(fn ($e) => $e->created_at->toDateString())
            ->map->count();

        $trend = collect(range(13, 0))->map(function (int $back) use ($byDay) {
            $date = now()->subDays($back);

            return [
                'date' => $date->format('D j M'),
                'count' => (int) ($byDay[$date->toDateString()] ?? 0),
            ];
        })->all();

        return response()->json([
            'data' => [
                // `key` tells the admin which of its own screens to link to;
                // this app no longer knows the site's URLs.
                'stats' => [
                    [
                        'key' => 'enquiries-new',
                        'label' => 'New enquiries',
                        'value' => Enquiry::unread()->count(),
                        'hint' => 'Unread',
                        'accent' => true,
                    ],
                    [
                        'key' => 'enquiries',
                        'label' => 'Open pipeline',
                        'value' => Enquiry::open()->count(),
                        'hint' => 'Not yet won or closed',
                    ],
                    [
                        'key' => 'products',
                        'label' => 'Products',
                        'value' => Product::count(),
                        'hint' => Product::published()->count().' published',
                    ],
                    [
                        'key' => 'projects',
                        'label' => 'Projects',
                        'value' => Project::count(),
                        'hint' => Project::published()->count().' published',
                    ],
                    [
                        'key' => 'posts',
                        'label' => 'News posts',
                        'value' => Post::count(),
                        'hint' => Post::published()->count().' live',
                    ],
                    [
                        'key' => 'solutions',
                        'label' => 'Solutions',
                        'value' => Solution::count(),
                        'hint' => Solution::published()->count().' published',
                    ],
                    [
                        'key' => 'team',
                        'label' => 'Team members',
                        'value' => TeamMember::count(),
                        'hint' => TeamMember::published()->count().' published',
                    ],
                    [
                        'key' => 'categories',
                        'label' => 'Categories',
                        'value' => Category::count(),
                        'hint' => 'Shop, projects and news',
                    ],
                ],
                'trend' => $trend,
                'recent' => Enquiry::query()->latest()->limit(8)->get()
                    ->map(Present::enquiry(...))->all(),
                'drafts' => [
                    'products' => Product::where('is_published', false)->count(),
                    'projects' => Project::where('is_published', false)->count(),
                    'posts' => Post::whereNull('published_at')->count(),
                    'solutions' => Solution::where('is_published', false)->count(),
                ],
            ],
        ]);
    }
}
