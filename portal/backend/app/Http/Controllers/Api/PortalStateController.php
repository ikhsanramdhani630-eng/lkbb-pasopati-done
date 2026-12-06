<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PortalAccount;
use App\Models\PortalScoreSubmission;
use App\Models\PortalState;
use App\Services\PortalScoringService;
use App\Services\PortalStatePayload;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class PortalStateController extends Controller
{
    /**
     * @return array<string, mixed>
     */
    private function defaultState(): array
    {
        return [
            'schools' => [],
            'matrix' => [],
            'rekap' => [],
            'temp' => [],
            'live_visible' => false,
        ];
    }

    /**
     * @param  array<string, mixed>  $changes
     * @return array<string, mixed>
     */
    private function save(array $changes): array
    {
        return DB::transaction(function () use ($changes): array {
            $record = PortalState::query()
                ->where('key', PortalState::DEFAULT_KEY)
                ->lockForUpdate()
                ->first();

            if (! $record) {
                $record = new PortalState(['key' => PortalState::DEFAULT_KEY]);
            }

            $state = array_merge($this->defaultState(), is_array($record->payload) ? $record->payload : []);

            if (isset($changes['schools']) && is_array($changes['schools'])) {
                $changes['schools'] = $this->preserveScoringFields($state['schools'] ?? [], $changes['schools']);
            }

            foreach (['schools', 'matrix', 'live_visible'] as $key) {
                if (array_key_exists($key, $changes)) {
                    $state[$key] = $changes[$key];
                }
            }

            unset($state['admin_pin'], $state['juri1_pin'], $state['juri2_pin']);
            $record->payload = $state;
            $record->save();

            return $state;
        });
    }

    /**
     * Keep authoritative score results when an admin updates school metadata.
     *
     * @param  array<int, mixed>  $current
     * @param  array<int, mixed>  $incoming
     * @return array<int, mixed>
     */
    private function preserveScoringFields(array $current, array $incoming): array
    {
        $currentById = [];
        foreach ($current as $school) {
            if (is_array($school) && isset($school['id'])) {
                $currentById[$school['id']] = $school;
            }
        }

        return array_map(function ($school) use ($currentById) {
            if (! is_array($school) || ! isset($school['id'], $currentById[$school['id']])) {
                return $school;
            }

            $old = $currentById[$school['id']];
            foreach ([
                'pbbJ1', 'pbbJ2', 'pbb', 'komandanJ1', 'komandanJ2', 'komandan',
                'varfor', 'kostum', 'makeup', 'juaraUtama', 'juaraUmum',
            ] as $key) {
                if (array_key_exists($key, $old)) {
                    $school[$key] = $old[$key];
                }
            }

            $oldDetails = is_array($old['details'] ?? null) ? $old['details'] : [];
            $newDetails = is_array($school['details'] ?? null) ? $school['details'] : [];
            foreach (['PBB', 'KOMANDAN', 'VARFOR', 'KOSTUM', 'MAKEUP'] as $key) {
                if (array_key_exists($key, $oldDetails)) {
                    $newDetails[$key] = $oldDetails[$key];
                }
            }
            if ($newDetails !== []) {
                $school['details'] = $newDetails;
            }

            return $school;
        }, $incoming);
    }

    /**
     * @param  array<int, mixed>  $schools
     * @return array<int, mixed>
     */
    private function sanitizeSchools(array $schools): array
    {
        return array_map(function ($school) {
            if (is_array($school)) {
                unset($school['username'], $school['password']);
            }

            return $school;
        }, $schools);
    }

    private function noStore(JsonResponse $response): JsonResponse
    {
        return $response->header('Cache-Control', 'private, no-store');
    }

    public function health(): JsonResponse
    {
        return response()->json([
            'ok' => true,
            'service' => 'portal-api',
        ])->header('Cache-Control', 'no-store');
    }

    public function show(PortalStatePayload $payload): JsonResponse
    {
        return $this->noStore(response()->json([
            'state' => $payload->state(),
        ]));
    }

    public function store(Request $request, PortalStatePayload $payload): JsonResponse
    {
        $validated = $request->validate([
            'state' => ['required', 'array'],
            'state.schools' => ['sometimes', 'array', 'max:1000'],
            'state.matrix' => ['sometimes', 'array'],
            'state.rekap' => ['sometimes', 'array', 'max:5000'],
            'state.temp' => ['sometimes', 'array'],
            'state.live_visible' => ['sometimes', 'boolean'],
        ]);
        if (isset($validated['state']['schools']) && is_array($validated['state']['schools'])) {
            $validated['state']['schools'] = $this->sanitizeSchools($validated['state']['schools']);
        }

        $this->save($validated['state']);

        return $this->noStore(response()->json([
            'ok' => true,
            'state' => $payload->state(),
        ]));
    }

    public function schools(PortalStatePayload $payload): JsonResponse
    {
        return $this->noStore(response()->json($payload->state()['schools']));
    }

    public function updateSchools(Request $request, PortalStatePayload $payload): JsonResponse
    {
        $validated = $request->validate([
            'schools' => ['required', 'array', 'max:1000'],
        ]);
        $validated['schools'] = $this->sanitizeSchools($validated['schools']);
        $this->save(['schools' => $validated['schools']]);

        return $this->noStore(response()->json([
            'ok' => true,
            'schools' => $payload->state()['schools'],
        ]));
    }

    public function matrix(PortalStatePayload $payload): JsonResponse
    {
        return $this->noStore(response()->json($payload->state()['matrix']));
    }

    public function updateMatrix(Request $request, PortalStatePayload $payload): JsonResponse
    {
        $validated = $request->validate([
            'matrix' => ['required', 'array'],
        ]);
        $this->save(['matrix' => $validated['matrix']]);

        return $this->noStore(response()->json([
            'ok' => true,
            'matrix' => $payload->state()['matrix'],
        ]));
    }

    public function rekap(PortalStatePayload $payload): JsonResponse
    {
        return $this->noStore(response()->json($payload->state()['rekap']));
    }

    public function temp(PortalStatePayload $payload): JsonResponse
    {
        return $this->noStore(response()->json($payload->state()['temp']));
    }

    public function liveScore(PortalStatePayload $payload): JsonResponse
    {
        return $this->noStore(response()->json([
            'live_visible' => $payload->state()['live_visible'],
        ]));
    }

    public function publicLiveScore(PortalStatePayload $payload): JsonResponse
    {
        $state = $payload->state();
        abort_unless(($state['live_visible'] ?? false) === true, 403, 'Live score publik sedang ditutup.');

        $publicFields = [
            'id', 'no', 'level', 'levelLabel', 'name', 'perfMinutes', 'perfSeconds',
            'pbbJ1', 'pbbJ2', 'komandanJ1', 'komandanJ2', 'pbb', 'komandan',
            'varfor', 'kostum', 'makeup', 'pengurangan', 'juaraUtama', 'juaraUmum',
            'hasSubmittedScores',
        ];
        $submittedSchoolIds = PortalScoreSubmission::query()
            ->whereNotNull('submitted_at')
            ->distinct()
            ->pluck('school_id')
            ->all();
        $schools = array_values(array_map(
            fn (array $school) => array_intersect_key(array_merge($school, [
                'hasSubmittedScores' => in_array($school['id'] ?? null, $submittedSchoolIds, true),
            ]), array_flip($publicFields)),
            array_filter($state['schools'], 'is_array'),
        ));

        return $this->noStore(response()->json([
            'live_visible' => true,
            'schools' => $schools,
        ]));
    }

    public function updateLiveScore(Request $request, PortalStatePayload $payload): JsonResponse
    {
        $validated = $request->validate([
            'live_visible' => ['required', 'boolean'],
        ]);
        $this->save($validated);

        return $this->noStore(response()->json([
            'ok' => true,
            'live_visible' => $payload->state()['live_visible'],
        ]));
    }

    public function saveScoreDraft(Request $request, PortalScoringService $scoring): JsonResponse
    {
        $validated = $request->validate([
            'schoolId' => ['required', 'string', 'max:64'],
            'scoreKey' => ['required', 'string', 'max:32'],
            'itemNo' => ['required', 'integer', 'min:1', 'max:65535'],
            'score' => ['required', 'numeric', 'between:0,1000000'],
        ]);
        $account = $request->attributes->get('portalAccount');

        $scoring->saveDraft(
            $this->portalAccount($account),
            $validated['schoolId'],
            $validated['scoreKey'],
            $validated['itemNo'],
            (float) $validated['score'],
        );

        return $this->noStore(response()->json(['ok' => true]));
    }

    public function clearScoreDrafts(Request $request, PortalScoringService $scoring): JsonResponse
    {
        $validated = $request->validate([
            'schoolId' => ['required', 'string', 'max:64'],
            'scoreKeys' => ['required', 'array', 'min:1', 'max:7'],
            'scoreKeys.*' => ['required', 'string', 'max:32'],
        ]);
        $account = $request->attributes->get('portalAccount');

        $scoring->clearDraftBuckets(
            $this->portalAccount($account),
            $validated['schoolId'],
            $validated['scoreKeys'],
        );

        return $this->noStore(response()->json(['ok' => true]));
    }

    public function submitScoreCategory(Request $request, PortalScoringService $scoring): JsonResponse
    {
        $validated = $request->validate([
            'schoolId' => ['required', 'string', 'max:64'],
            'category' => ['required', 'string', 'max:32'],
            'scores' => ['required', 'array'],
            'details' => ['required', 'array'],
            'signature' => ['required', 'string', 'max:200000', 'regex:/\Adata:image\/png;base64,[A-Za-z0-9+\/=]+\z/'],
        ]);
        $account = $request->attributes->get('portalAccount');
        $state = $scoring->submitCategory(
            $this->portalAccount($account),
            $validated['schoolId'],
            $validated['category'],
            $validated['scores'],
            $validated['details'],
            $validated['signature'] ?? null,
        );

        return $this->noStore(response()->json([
            'ok' => true,
            'state' => $state,
        ]));
    }

    public function unlockScoreSubmissions(Request $request, PortalScoringService $scoring): JsonResponse
    {
        $validated = $request->validate([
            'schoolId' => ['nullable', 'string', 'max:64'],
        ]);
        $scoring->unlockSubmissions($validated['schoolId'] ?? null);

        return $this->noStore(response()->json(['ok' => true]));
    }

    private function portalAccount(mixed $account): PortalAccount
    {
        abort_unless($account instanceof PortalAccount, 401, 'Autentikasi diperlukan.');

        return $account;
    }
}
