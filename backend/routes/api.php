<?php

use App\Http\Controllers\Api\Admin\CategoryController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\EnquiryController as AdminEnquiryController;
use App\Http\Controllers\Api\Admin\PostController;
use App\Http\Controllers\Api\Admin\ProductController;
use App\Http\Controllers\Api\Admin\ProfileController;
use App\Http\Controllers\Api\Admin\ProjectController;
use App\Http\Controllers\Api\Admin\SettingController;
use App\Http\Controllers\Api\Admin\SolutionController;
use App\Http\Controllers\Api\Admin\TeamMemberController;
use App\Http\Controllers\Api\Admin\UploadController;
use App\Http\Controllers\Api\Admin\UserController;
use App\Http\Controllers\Api\Auth\TokenController;
use App\Http\Controllers\Api\ContentController;
use App\Http\Controllers\Api\EnquiryController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| The whole application
|--------------------------------------------------------------------------
| This app is an API and nothing else. The public half serves published
| content to the Next.js site and takes its form submissions; the /admin half
| is what the admin screens in that same Next.js codebase talk to, over a
| bearer token.
|
| CORS (config/cors.php) only covers the public half, because the admin's
| requests come from its own server rather than from a browser.
*/

Route::prefix('v1')->group(function () {
    /*
     * Public: published content for the site.
     */
    Route::get('/products', [ContentController::class, 'products']);
    Route::get('/solutions', [ContentController::class, 'solutions']);
    Route::get('/projects', [ContentController::class, 'projects']);
    Route::get('/posts', [ContentController::class, 'posts']);
    Route::get('/posts/{slug}', [ContentController::class, 'post']);
    Route::get('/team', [ContentController::class, 'team']);
    Route::get('/categories', [ContentController::class, 'categories']);
    Route::get('/settings', [ContentController::class, 'settings']);

    // Rate limited: this one writes, and it is open to the public internet.
    Route::post('/enquiries', [EnquiryController::class, 'store'])
        ->middleware('throttle:12,1');

    /*
     * Signing in to the admin.
     */
    Route::post('/auth/login', [TokenController::class, 'store'])
        ->middleware('throttle:10,1');

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/auth/me', [TokenController::class, 'show']);
        Route::post('/auth/logout', [TokenController::class, 'destroy']);
    });

    /*
     * The admin itself.
     */
    Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
        Route::get('/dashboard', DashboardController::class);

        Route::post('/uploads', [UploadController::class, 'store']);

        Route::put('/profile', [ProfileController::class, 'update']);
        Route::put('/profile/password', [ProfileController::class, 'password']);

        // Enquiries are never created here — they arrive from the site.
        Route::get('/enquiries/unread-count', [AdminEnquiryController::class, 'unreadCount']);
        Route::get('/enquiries/export', [AdminEnquiryController::class, 'export']);
        Route::apiResource('enquiries', AdminEnquiryController::class)
            ->only(['index', 'show', 'update', 'destroy']);

        Route::apiResource('products', ProductController::class);
        Route::apiResource('solutions', SolutionController::class);
        Route::apiResource('projects', ProjectController::class);
        Route::apiResource('posts', PostController::class);
        Route::apiResource('categories', CategoryController::class);
        Route::apiResource('team', TeamMemberController::class)
            ->parameters(['team' => 'team']);

        // Who can sign in, and what the site says about itself.
        Route::middleware('admin')->group(function () {
            Route::get('/settings', [SettingController::class, 'index']);
            Route::put('/settings', [SettingController::class, 'update']);
            Route::apiResource('users', UserController::class);
        });
    });
});
