<?php

namespace App\Console\Commands;

use App\Models\PortalScoreEntry;
use App\Models\PortalScoreSubmission;
use App\Models\PortalState;
use App\Services\PortalScoringService;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class ImportLegacyPortalData extends Command
{
    protected $signature = 'portal:import-legacy-data
        {--from-sqlite= : Path to the existing Laravel SQLite database}
        {--dry-run : Inspect counts and conflicts without importing data}';

    protected $description = 'Import existing portal accounts and state from SQLite into the configured MySQL database';

    public function handle(PortalScoringService $scoring): int
    {
        if (config('database.default') !== 'mysql') {
            $this->error('Set DB_CONNECTION=mysql and configure the separate portal database before importing.');

            return self::FAILURE;
        }

        $databaseName = config('database.connections.mysql.database');
        if (! is_string($databaseName) || strcasecmp($databaseName, 'lkbb_voting') === 0) {
            $this->error('The portal importer must target a database separate from lkbb_voting.');

            return self::FAILURE;
        }

        $sourcePath = $this->option('from-sqlite') ?: database_path('database.sqlite');
        if (! is_file($sourcePath)) {
            $this->error('The source SQLite database file was not found.');

            return self::FAILURE;
        }

        config([
            'database.connections.portal_legacy_sqlite' => [
                'driver' => 'sqlite',
                'database' => $sourcePath,
                'prefix' => '',
                'foreign_key_constraints' => false,
            ],
        ]);
        DB::purge('portal_legacy_sqlite');
        $source = DB::connection('portal_legacy_sqlite');

        if (! $source->getSchemaBuilder()->hasTable('portal_accounts')
            || ! $source->getSchemaBuilder()->hasTable('portal_states')) {
            $this->error('The source SQLite file does not contain the expected portal tables.');

            return self::FAILURE;
        }

        $accounts = $source->table('portal_accounts')->orderBy('id')->get();
        $stateRow = $source->table('portal_states')->where('key', PortalState::DEFAULT_KEY)->first();
        if (! $stateRow || ! is_string($stateRow->payload)) {
            $this->error('The source portal state is missing or invalid.');

            return self::FAILURE;
        }

        $state = json_decode($stateRow->payload, true);
        if (! is_array($state)) {
            $this->error('The source portal state is not valid JSON.');

            return self::FAILURE;
        }

        $state['schools'] = is_array($state['schools'] ?? null) ? $state['schools'] : [];
        $state['matrix'] = is_array($state['matrix'] ?? null) ? $state['matrix'] : [];
        $state['rekap'] = is_array($state['rekap'] ?? null) ? $state['rekap'] : [];
        $state['temp'] = is_array($state['temp'] ?? null) ? $state['temp'] : [];
        unset($state['admin_pin'], $state['juri1_pin'], $state['juri2_pin']);
        $state['schools'] = array_map(function ($school) {
            if (is_array($school)) {
                unset($school['username'], $school['password']);
            }

            return $school;
        }, $state['schools']);

        $existingState = PortalState::query()->where('key', PortalState::DEFAULT_KEY)->exists();
        $existingScores = PortalScoreEntry::query()->exists() || PortalScoreSubmission::query()->exists();
        $conflictingAccounts = false;
        foreach ($accounts as $account) {
            $existing = DB::table('portal_accounts')->where('username', $account->username)->first();
            if ($existing && (
                $existing->password !== $account->password
                || $existing->role !== $account->role
                || $existing->school_id !== $account->school_id
            )) {
                $conflictingAccounts = true;
                break;
            }
        }

        $this->line('Source accounts: '.$accounts->count());
        $this->line('Source schools: '.count($state['schools']));
        $this->line('Source submitted records: '.count($state['rekap']));
        $this->line('Source draft schools: '.count($state['temp']));

        if ($existingState || $existingScores || $conflictingAccounts) {
            $this->error('Import would overwrite existing portal state or conflicting data; no changes were made.');

            return self::FAILURE;
        }

        if ($this->option('dry-run')) {
            $this->info('Dry run passed. No data was written.');

            return self::SUCCESS;
        }

        DB::transaction(function () use ($accounts, $state, $scoring): void {
            $accountIds = [];
            foreach ($accounts as $account) {
                $existing = DB::table('portal_accounts')->where('username', $account->username)->first();
                if ($existing) {
                    $accountIds[(int) $account->id] = (int) $existing->id;
                    continue;
                }

                $now = now();
                $id = DB::table('portal_accounts')->insertGetId([
                    'username' => $account->username,
                    'password' => $account->password,
                    'role' => $account->role,
                    'school_id' => $account->school_id,
                    'created_at' => $account->created_at ?? $now,
                    'updated_at' => $account->updated_at ?? $now,
                ]);
                $accountIds[(int) $account->id] = (int) $id;
            }

            $payload = $state;
            PortalState::query()->create([
                'key' => PortalState::DEFAULT_KEY,
                'payload' => $payload,
            ]);
            $scoring->importLegacyScores($payload);
        });

        $this->info('Accounts and portal state imported. Existing login sessions were intentionally not copied.');
        $this->line('Imported score items: '.PortalScoreEntry::query()->count());
        $this->line('Imported submitted categories: '.PortalScoreSubmission::query()->whereNotNull('submitted_at')->count());

        return self::SUCCESS;
    }
}
