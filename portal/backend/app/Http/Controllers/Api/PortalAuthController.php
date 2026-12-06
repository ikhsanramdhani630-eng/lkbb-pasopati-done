<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PortalAccount;
use App\Services\PortalStatePayload;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Str;

class PortalAuthController extends Controller
{
    public function csrf(Request $request): JsonResponse
    {
        return response()->json(['token' => csrf_token()])
            ->header('Cache-Control', 'no-store');
    }

    public function login(Request $request, PortalStatePayload $statePayload): JsonResponse
    {
        $validated = $request->validate([
            'username' => ['nullable', 'string', 'max:64'],
            'password' => ['required', 'string', 'max:255'],
        ]);

        $username = Str::lower(trim($validated['username'] ?? ''));
        if ($username === '' && ! preg_match('/\A[0-9]{8}\z/', $validated['password'])) {
            return response()->json([
                'message' => 'PIN Admin/Juri harus tepat 8 digit angka.',
            ], 422);
        }

        $identity = $username === '' ? 'pin' : $username;
        $key = 'portal-login:'.hash('sha256', $request->ip().'|'.$identity);
        $maxAttempts = $username === '' ? 20 : 5;

        if (RateLimiter::tooManyAttempts($key, $maxAttempts)) {
            return response()->json([
                'message' => 'Terlalu banyak percobaan masuk. Coba lagi nanti.',
            ], 429)->header('Retry-After', (string) RateLimiter::availableIn($key));
        }

        $accounts = PortalAccount::query()
            ->when($username !== '', fn ($query) => $query->where('username', $username))
            ->when($username === '', fn ($query) => $query->whereIn('role', [
                'admin',
                'judge1',
                'judge2',
                'judge_varfor',
                'judge_kostum_makeup',
            ]))
            ->get();

        $account = $accounts->first(
            fn (PortalAccount $candidate) => Hash::check($validated['password'], $candidate->password),
        );

        if (! $account) {
            RateLimiter::hit($key, 60);

            return response()->json(['message' => 'Nama pengguna atau kata sandi salah.'], 401);
        }

        RateLimiter::clear($key);
        $request->session()->regenerate();
        $request->session()->put('portal_account_id', $account->id);

        $data = [
            'account' => [
                'username' => $account->username,
                'role' => $account->role,
                'school_id' => $account->school_id,
            ],
        ];

        if ($account->role === 'school') {
            $school = $statePayload->school((string) $account->school_id);
            if ($school) {
                $data['school'] = $school;
            }
        } else {
            $data['state'] = $statePayload->state();
        }

        $data['csrf_token'] = csrf_token();

        return response()->json($data)->header('Cache-Control', 'no-store');
    }

    public function current(Request $request): JsonResponse
    {
        $account = $request->attributes->get('portalAccount');

        return response()->json([
            'account' => [
                'username' => $account->username,
                'role' => $account->role,
                'school_id' => $account->school_id,
            ],
        ])->header('Cache-Control', 'no-store');
    }

    public function logout(Request $request): JsonResponse
    {
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['ok' => true]);
    }

    public function schoolReport(Request $request, PortalStatePayload $statePayload): JsonResponse
    {
        $account = $request->attributes->get('portalAccount');
        $school = $statePayload->school((string) $account->school_id);

        if (! $school) {
            return response()->json(['message' => 'Data rapor belum tersedia.'], 404);
        }

        $signatures = [];
        foreach ($statePayload->state()['rekap'] ?? [] as $record) {
            if (is_array($record) && ($record['schoolId'] ?? null) === $account->school_id
                && is_array($record['signatures'] ?? null)) {
                $signatures = $record['signatures'];
                break;
            }
        }

        return response()->json(['school' => $school, 'signatures' => $signatures])->header('Cache-Control', 'no-store');
    }
}
