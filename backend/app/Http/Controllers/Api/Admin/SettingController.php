<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\Present;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Setting::ordered()->get()->map(Present::setting(...))->all(),
        ]);
    }

    public function update(Request $request): JsonResponse
    {
        $values = $request->validate([
            'values' => ['required', 'array'],
            'values.*' => ['nullable', 'string', 'max:2000'],
        ])['values'];

        $settings = Setting::whereIn('key', array_keys($values))->get()->keyBy('key');

        // Check the typed fields before writing any of them, so one bad value
        // cannot leave the form half-saved.
        $rules = [];

        foreach ($values as $key => $value) {
            $setting = $settings->get($key);

            if (! $setting || $value === null || $value === '') {
                continue;
            }

            $rule = match ($setting->type) {
                'email' => 'email',
                'url' => 'url',
                default => null,
            };

            if ($rule) {
                $rules['values.'.$key] = $rule;
            }
        }

        if ($rules !== []) {
            validator(
                ['values' => $values],
                $rules,
                [],
                collect($rules)->keys()
                    ->mapWithKeys(fn (string $field) => [
                        $field => $settings->get(substr($field, strlen('values.')))->label,
                    ])
                    ->all(),
            )->validate();
        }

        foreach ($values as $key => $value) {
            $settings->get($key)?->update(['value' => $value]);
        }

        return response()->json([
            'data' => Setting::ordered()->get()->map(Present::setting(...))->all(),
            'message' => 'Settings saved.',
        ]);
    }
}
