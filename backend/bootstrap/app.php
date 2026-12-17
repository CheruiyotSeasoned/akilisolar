<?php

use App\Http\Middleware\EnsureUserIsAdmin;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

/*
 * This application is a JSON API. The admin's screens live in the Next.js
 * codebase alongside the public site, so there are no web routes and no
 * session — requests arrive with a bearer token.
 */
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias([
            'admin' => EnsureUserIsAdmin::class,
        ]);

        // There is no login page to send anyone to. Laravel's default points
        // unauthenticated requests at a route named 'login', and asking for
        // one that does not exist turns a clean 401 into a 500 — inside the
        // middleware, before any exception handler can help. Returning null
        // means the request is simply refused.
        $middleware->redirectGuestsTo(fn () => null);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // This app answers in JSON and nothing else. Without this, a request
        // that does not ask for JSON gets redirected to a 'login' route that
        // no longer exists here, and a clean 401 turns into a 500.
        $exceptions->shouldRenderJsonWhen(fn () => true);
    })->create();
