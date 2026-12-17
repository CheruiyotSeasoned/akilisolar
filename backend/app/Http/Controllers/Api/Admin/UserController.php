<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Support\Present;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;

class UserController extends Controller
{
    public function index(): JsonResponse
    {
        $users = User::orderBy('name')->paginate(30);

        return response()->json([
            'data' => $users->getCollection()->map(Present::user(...))->all(),
            'meta' => [
                'pagination' => Present::pagination($users),
                'roles' => User::ROLES,
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'email' => ['required', 'email', 'max:190', 'unique:users,email'],
            'role' => ['required', Rule::in(array_keys(User::ROLES))],
            'password' => ['required', 'confirmed', Password::min(10)],
        ]);

        $user = User::create($data);

        return response()->json([
            'data' => Present::user($user),
            'message' => "Account created for {$user->name}.",
        ], 201);
    }

    public function show(User $user): JsonResponse
    {
        return response()->json([
            'data' => Present::user($user),
            'meta' => ['roles' => User::ROLES],
        ]);
    }

    public function update(Request $request, User $user): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160'],
            'email' => ['required', 'email', 'max:190', Rule::unique('users', 'email')->ignore($user->id)],
            'role' => ['required', Rule::in(array_keys(User::ROLES))],
            'password' => ['nullable', 'confirmed', Password::min(10)],
        ]);

        // Never let the last administrator demote themselves out of the admin.
        if ($user->isAdmin() && $data['role'] !== 'admin' && User::where('role', 'admin')->count() === 1) {
            throw ValidationException::withMessages([
                'role' => 'This is the only administrator — promote someone else first.',
            ]);
        }

        if (blank($data['password'] ?? null)) {
            unset($data['password']);
        }

        $user->update($data);

        return response()->json([
            'data' => Present::user($user->fresh()),
            'message' => 'Account updated.',
        ]);
    }

    public function destroy(Request $request, User $user): JsonResponse
    {
        if ($user->is($request->user())) {
            throw ValidationException::withMessages([
                'user' => 'You cannot delete your own account.',
            ]);
        }

        if ($user->isAdmin() && User::where('role', 'admin')->count() === 1) {
            throw ValidationException::withMessages([
                'user' => 'This is the only administrator.',
            ]);
        }

        $name = $user->name;
        $user->delete();

        return response()->json(['message' => "{$name}'s account was deleted."]);
    }
}
