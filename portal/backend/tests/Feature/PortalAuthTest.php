<?php

namespace Tests\Feature;

use App\Models\PortalAccount;
use App\Models\PortalScoreSubmission;
use App\Models\PortalState;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class PortalAuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_portal_state_requires_authentication(): void
    {
        $this->getJson('/api/state')->assertUnauthorized();
        $this->postJson('/api/state', ['state' => []])->assertUnauthorized();
    }

    public function test_public_live_score_uses_server_scores_only_when_enabled(): void
    {
        PortalState::create([
            'key' => PortalState::DEFAULT_KEY,
            'payload' => [
                'live_visible' => true,
                'schools' => [[
                    'id' => 'SD-01',
                    'name' => 'Sekolah Satu',
                    'username' => 'secret-user',
                    'password' => 'secret-password',
                    'juaraUtama' => 0,
                    'pbb' => 0,
                ]],
            ],
        ]);

        $this->getJson('/api/public/live-score')
            ->assertOk()
            ->assertJsonPath('live_visible', true)
            ->assertJsonPath('schools.0.juaraUtama', 0)
            ->assertJsonPath('schools.0.hasSubmittedScores', false)
            ->assertJsonMissingPath('schools.0.username')
            ->assertJsonMissingPath('schools.0.password');

        PortalScoreSubmission::query()->create([
            'school_id' => 'SD-01',
            'category' => 'juri1',
            'submitted_at' => now(),
        ]);
        $this->getJson('/api/public/live-score')
            ->assertOk()
            ->assertJsonPath('schools.0.hasSubmittedScores', true);

        PortalState::query()->where('key', PortalState::DEFAULT_KEY)->update([
            'payload' => ['live_visible' => false, 'schools' => [['id' => 'SD-01', 'juaraUtama' => 500]]],
        ]);

        $this->getJson('/api/public/live-score')->assertForbidden();
    }

    public function test_admin_can_access_state_but_judges_cannot_change_it(): void
    {
        $admin = $this->createAccount('admin-user', 'admin');
        $judge = $this->createAccount('judge-user', 'judge1');

        $this->postJson('/api/auth/login', [
            'username' => $admin->username,
            'password' => 'a-strong-password',
        ])->assertOk();

        $this->postJson('/api/state', [
            'state' => ['schools' => [['id' => 'SD-01', 'password' => 'must-not-be-saved']]],
        ])->assertOk();

        $state = $this->getJson('/api/state')->assertOk()->json('state');
        self::assertArrayNotHasKey('password', $state['schools'][0]);
        self::assertArrayNotHasKey('admin_pin', $state);

        $schoolsResponse = $this->putJson('/api/schools', [
            'schools' => [['id' => 'SD-01', 'password' => 'must-not-be-returned']],
        ])->assertOk();
        self::assertArrayNotHasKey('password', $schoolsResponse->json('schools.0'));

        $this->postJson('/api/auth/logout')->assertOk();
        $this->postJson('/api/auth/login', [
            'username' => $judge->username,
            'password' => 'a-strong-password',
        ])->assertOk();

        $this->getJson('/api/state')->assertOk();
        $this->postJson('/api/state', ['state' => ['schools' => []]])->assertForbidden();
    }

    public function test_category_judges_can_read_state_but_cannot_change_admin_state(): void
    {
        foreach (['judge_varfor', 'judge_kostum_makeup'] as $index => $role) {
            $account = $this->createAccount('category-judge-'.$index, $role);

            $this->postJson('/api/auth/login', [
                'username' => $account->username,
                'password' => 'a-strong-password',
            ])->assertOk();

            $this->getJson('/api/state')->assertOk();
            $this->postJson('/api/state', ['state' => ['schools' => []]])->assertForbidden();
            $this->postJson('/api/auth/logout')->assertOk();
        }
    }

    public function test_category_judge_can_submit_only_its_scores_and_submission_locks_drafts(): void
    {
        $judge = $this->createAccount('varfor-judge', 'judge_varfor');
        PortalState::create([
            'key' => PortalState::DEFAULT_KEY,
            'payload' => [
                'schools' => [['id' => 'SD-01', 'level' => 'SD', 'name' => 'Sekolah Satu']],
                'matrix' => ['VARFOR' => [1 => [0, 2]]],
            ],
        ]);

        $this->postJson('/api/auth/login', [
            'username' => $judge->username,
            'password' => 'a-strong-password',
        ])->assertOk();

        $this->postJson('/api/scores/draft', [
            'schoolId' => 'SD-01',
            'scoreKey' => 'varfor',
            'itemNo' => 1,
            'score' => 2,
        ])->assertOk();

        $this->postJson('/api/scores/draft', [
            'schoolId' => 'SD-01',
            'scoreKey' => 'kostum',
            'itemNo' => 1,
            'score' => 2,
        ])->assertUnprocessable();

        $submission = [
            'schoolId' => 'SD-01',
            'category' => 'varfor',
            'scores' => ['varfor' => [1 => 2]],
            'details' => ['VARFOR' => [['no' => 1, 'name' => 'Variasi']]],
        ];

        $this->postJson('/api/scores/submit', $submission)->assertUnprocessable();

        $response = $this->postJson('/api/scores/submit', array_merge($submission, [
            'signature' => 'data:image/png;base64,abc',
        ]))->assertOk();
        $response
            ->assertJsonPath('state.schools.0.varfor', 2)
            ->assertJsonPath('state.rekap.0.lockedCats.varfor', true)
            ->assertJsonPath('state.rekap.0.signatures.varfor', 'data:image/png;base64,abc');

        $this->postJson('/api/scores/draft', [
            'schoolId' => 'SD-01',
            'scoreKey' => 'varfor',
            'itemNo' => 1,
            'score' => 0,
        ])->assertStatus(409);
    }

    public function test_legacy_signature_is_projected_to_its_latest_submitted_category(): void
    {
        $admin = $this->createAccount('admin-user', 'admin');
        PortalState::create([
            'key' => PortalState::DEFAULT_KEY,
            'payload' => [
                'schools' => [['id' => 'SD-01', 'level' => 'SD', 'name' => 'Sekolah Satu']],
                'rekap' => [[
                    'schoolId' => 'SD-01',
                    'signatures' => ['makeup' => 'data:image/png;base64,abc'],
                ]],
            ],
        ]);
        PortalScoreSubmission::query()->create([
            'school_id' => 'SD-01',
            'category' => 'juri1',
            'submitted_by' => $admin->id,
            'submitted_at' => now(),
        ]);

        $this->postJson('/api/auth/login', [
            'username' => $admin->username,
            'password' => 'a-strong-password',
        ])->assertOk();

        $this->getJson('/api/state')
            ->assertOk()
            ->assertJsonPath('state.rekap.0.signatures.juri1', 'data:image/png;base64,abc')
            ->assertJsonMissingPath('state.rekap.0.signatures.makeup');
    }

    public function test_school_account_can_only_read_its_own_report(): void
    {
        $this->createAccount('school-one', 'school', 'SD-01');
        PortalState::create([
            'key' => PortalState::DEFAULT_KEY,
            'payload' => [
                'schools' => [
                    ['id' => 'SD-01', 'name' => 'Sekolah Satu', 'password' => 'legacy-secret'],
                    ['id' => 'SD-02', 'name' => 'Sekolah Dua'],
                ],
            ],
        ]);

        $this->postJson('/api/auth/login', [
            'username' => 'school-one',
            'password' => 'a-strong-password',
        ])->assertOk();

        $this->getJson('/api/school/report')
            ->assertOk()
            ->assertJsonPath('school.id', 'SD-01')
            ->assertJsonMissing(['name' => 'Sekolah Dua'])
            ->assertJsonMissing(['password' => 'legacy-secret']);

        $this->getJson('/api/state')->assertForbidden();
        $this->postJson('/api/state', ['state' => []])->assertForbidden();
    }

    public function test_invalid_credentials_do_not_create_a_session(): void
    {
        $this->createAccount('admin-user', 'admin');

        $this->postJson('/api/auth/login', [
            'username' => 'admin-user',
            'password' => 'wrong-password',
        ])->assertUnauthorized();

        $this->getJson('/api/auth/me')->assertUnauthorized();
    }

    private function createAccount(string $username, string $role, ?string $schoolId = null): PortalAccount
    {
        return PortalAccount::create([
            'username' => $username,
            'password' => Hash::make('a-strong-password'),
            'role' => $role,
            'school_id' => $schoolId,
        ]);
    }
}
