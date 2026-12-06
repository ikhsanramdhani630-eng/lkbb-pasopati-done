<?php

namespace App\Services;

use App\Models\PortalState;

class PortalStatePayload
{
    public function __construct(private readonly PortalScoringService $scoring)
    {
    }

    /**
     * @return array<string, mixed>
     */
    private function load(): array
    {
        $payload = PortalState::query()
            ->where('key', PortalState::DEFAULT_KEY)
            ->value('payload');

        $state = is_array($payload) ? $payload : json_decode((string) $payload, true);

        return is_array($state) ? $state : [];
    }

    /**
     * @return array<string, mixed>
     */
    public function state(): array
    {
        $state = array_merge([
            'schools' => [],
            'matrix' => [],
            'rekap' => [],
            'temp' => [],
            'live_visible' => false,
        ], $this->load());

        unset($state['admin_pin'], $state['juri1_pin'], $state['juri2_pin']);

        if (is_array($state['schools'])) {
            $state['schools'] = array_map(function ($school) {
                if (is_array($school)) {
                    unset($school['username'], $school['password']);
                }

                return $school;
            }, $state['schools']);
        }

        foreach (['matrix', 'temp'] as $key) {
            if (is_array($state[$key]) && $state[$key] === []) {
                $state[$key] = new \stdClass;
            }
        }

        return $this->scoring->projectState($state);
    }

    /**
     * @return array<string, mixed>|null
     */
    public function school(string $schoolId): ?array
    {
        $schools = $this->state()['schools'] ?? [];
        if (! is_array($schools)) {
            return null;
        }

        foreach ($schools as $school) {
            if (is_array($school) && ($school['id'] ?? null) === $schoolId) {
                unset($school['username'], $school['password']);

                return $school;
            }
        }

        return null;
    }
}
