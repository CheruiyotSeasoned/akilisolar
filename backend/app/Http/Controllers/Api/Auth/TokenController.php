<?php

namespace App\Http\Controllers\Api\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\Present;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Validation\ValidationException;

/**
 * Sign-in for the admin, which lives in the Next.js app.
 *
 * The browser never sees this endpoint. The admin's own server calls it, keeps
 * the returned token in an httpOnly cookie and sends it as a bearer token on
 * every later request, so the token is never readable from client JavaScript.
 */
class TokenController extends Controller
{
    /** How long a sign-in lasts before the editor has to type their password again. */
    private const TOKEN_DAYS = 7;

    public function store(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        // Throttle by email + IP so a password guesser cannot work through one
        // account from many requests, or many accounts from one address.
        $key = 'login:'.mb_strtolower($credentials['email']).'|'.$request->ip();

        if (RateLimiter::tooManyAttempts($key, 5)) {
            throw ValidationException::withMessages([
                'email' => __('Too many attempts. Try again in :seconds seconds.', [
                    'seconds' => RateLimiter::availableIn($key),
                ]),
            ]);
        }

        $user = User::where('email', $credentials['email'])->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            RateLimiter::hit($key, 300);

            throw ValidationException::withMessages([
                'email' => __('Those credentials do not match our records.'),
            ]);
        }

        RateLimiter::clear($key);

        $expiresAt = now()->addDays(self::TOKEN_DAYS);
        $token = $user->createToken('admin', ['*'], $expiresAt);

        $user->forceFill(['last_login_at' => now()])->save();

        return response()->json([
            'data' => [
                'token' => $token->plainTextToken,
                'expiresAt' => $expiresAt->toIso8601String(),
                'user' => Present::user($user->fresh()),
            ],
        ]);
    }

    /** Who the current token belongs to — the admin shell asks on every load. */
    public function show(Request $request): JsonResponse
    {
        return response()->json(['data' => Present::user($request->user())]);
    }

    /** Signing out revokes this token only, not the editor's other sessions. */
    public function destroy(Request $request): JsonResponse
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Signed out.']);
    }
}
