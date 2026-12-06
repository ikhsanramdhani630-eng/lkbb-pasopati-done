<?php

namespace App\Services;

use App\Models\PortalAccount;
use App\Models\PortalScoreEntry;
use App\Models\PortalScoreSubmission;
use App\Models\PortalState;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Symfony\Component\HttpKernel\Exception\ConflictHttpException;

class PortalScoringService
{
    private const CATEGORY_KEYS = [
        'juri1' => ['pbbJ1', 'komandanJ1'],
        'juri2' => ['pbbJ2', 'komandanJ2'],
        'varfor' => ['varfor'],
        'kostum' => ['kostum'],
        'makeup' => ['makeup'],
    ];

    private const CATEGORY_LABELS = [
        'juri1' => 'JURI 1 - PAKDE SUROTO',
        'juri2' => 'JURI 2 - PAKDE AGUS',
        'varfor' => 'JURI VARFOR - KANG HANIF',
        'kostum' => 'JURI KOSTUM & MAKEUP - TEH MANDA',
        'makeup' => 'JURI KOSTUM & MAKEUP - TEH MANDA',
    ];

    private const DETAILS_KEYS = [
        'juri1' => ['PBB', 'KOMANDAN'],
        'juri2' => ['PBB', 'KOMANDAN'],
        'varfor' => ['VARFOR'],
        'kostum' => ['KOSTUM'],
        'makeup' => ['MAKEUP'],
    ];

    /**
     * Persist one changed item without replacing another judge's draft.
     */
    public function saveDraft(
        PortalAccount $account,
        string $schoolId,
        string $scoreKey,
        int $itemNo,
        float $score,
    ): void {
        $this->assertCanWriteKey($account, $scoreKey);

        DB::transaction(function () use ($account, $schoolId, $scoreKey, $itemNo, $score): void {
            $state = $this->currentState();
            $school = $this->school($state, $schoolId);
            $this->validateScore($state, $school, $scoreKey, $itemNo, $score);

            $category = $this->categoryForKey($scoreKey);
            $lock = $this->lockCategory($schoolId, $category);
            if ($lock->submitted_at !== null) {
                throw new ConflictHttpException('Kategori ini sudah dikunci. Minta admin membuka kunci sebelum mengubah nilai.');
            }

            $now = now();
            PortalScoreEntry::query()->upsert(
                [[
                    'school_id' => $schoolId,
                    'score_key' => $scoreKey,
                    'item_no' => $itemNo,
                    'score' => $score,
                    'updated_by' => $account->id,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]],
                ['school_id', 'score_key', 'item_no'],
                ['score', 'updated_by', 'updated_at'],
            );
        });
    }

    /**
     * Replace only the draft buckets named by the caller.
     *
     * @param  list<string>  $scoreKeys
     */
    public function clearDraftBuckets(PortalAccount $account, string $schoolId, array $scoreKeys): void
    {
        DB::transaction(function () use ($account, $schoolId, $scoreKeys): void {
            $state = $this->currentState();
            $this->school($state, $schoolId);

            foreach (array_values(array_unique($scoreKeys)) as $scoreKey) {
                $this->assertCanWriteKey($account, $scoreKey);
                $lock = $this->lockCategory($schoolId, $this->categoryForKey($scoreKey));
                if ($lock->submitted_at !== null) {
                    throw new ConflictHttpException('Kategori ini sudah dikunci. Minta admin membuka kunci sebelum mereset nilai.');
                }

                PortalScoreEntry::query()
                    ->where('school_id', $schoolId)
                    ->where('score_key', $scoreKey)
                    ->delete();
            }
        });
    }

    /**
     * Save a complete category and lock it atomically.
     *
     * @param  array<string, mixed>  $scores
     * @param  array<string, mixed>  $details
     * @return array<string, mixed>
     */
    public function submitCategory(
        PortalAccount $account,
        string $schoolId,
        string $category,
        array $scores,
        array $details,
        ?string $signature = null,
    ): array {
        $this->assertCategoryAccess($account, $category);

        return DB::transaction(function () use ($account, $schoolId, $category, $scores, $details, $signature): array {
            $record = $this->lockedRecord();
            $state = $this->payload($record);
            $schoolIndex = $this->schoolIndex($state, $schoolId);
            $school = $state['schools'][$schoolIndex];
            $normalizedScores = $this->validateCategoryScores($state, $school, $category, $scores);
            $normalizedDetails = $this->validateAndNormalizeDetails($school, $category, $normalizedScores, $details);

            $lock = $this->lockCategory($schoolId, $category);
            if ($lock->submitted_at !== null) {
                throw new ConflictHttpException('Kategori ini sudah tersimpan dan terkunci.');
            }

            foreach ($normalizedScores as $scoreKey => $items) {
                PortalScoreEntry::query()
                    ->where('school_id', $schoolId)
                    ->where('score_key', $scoreKey)
                    ->delete();

                foreach ($items as $itemNo => $score) {
                    PortalScoreEntry::query()->create([
                        'school_id' => $schoolId,
                        'score_key' => $scoreKey,
                        'item_no' => $itemNo,
                        'score' => $score,
                        'updated_by' => $account->id,
                    ]);
                }
            }

            $lock->submitted_by = $account->id;
            $lock->submitted_at = now();
            $lock->save();

            $state['schools'][$schoolIndex] = $this->applyCategoryToSchool(
                $school,
                $category,
                $normalizedScores,
                $normalizedDetails,
            );
            $state['rekap'] = $this->upsertRecord($state['rekap'] ?? [], $state['schools'][$schoolIndex], $schoolId, $category, $signature);
            $record->payload = $state;
            $record->save();

            return $this->projectState($state);
        });
    }

    /**
     * Admin unlocks a complete school record or all records, retaining drafts.
     */
    public function unlockSubmissions(?string $schoolId = null): void
    {
        DB::transaction(function () use ($schoolId): void {
            $record = $this->lockedRecord();
            $state = $this->payload($record);

            $query = PortalScoreSubmission::query();
            if ($schoolId !== null) {
                $query->where('school_id', $schoolId);
            }
            $query->delete();

            $state['rekap'] = array_values(array_filter(
                is_array($state['rekap'] ?? null) ? $state['rekap'] : [],
                fn ($row) => ! is_array($row) || ($schoolId !== null && ($row['schoolId'] ?? null) !== $schoolId),
            ));

            $record->payload = $state;
            $record->save();
        });
    }

    /**
     * @param  array<string, mixed>  $state
     * @return array<string, mixed>
     */
    public function projectState(array $state): array
    {
        $entries = PortalScoreEntry::query()
            ->orderBy('school_id')
            ->orderBy('score_key')
            ->orderBy('item_no')
            ->get();

        $temp = [];
        foreach ($entries as $entry) {
            $temp[$entry->school_id][$entry->score_key][$entry->item_no] = $entry->score;
        }
        $state['temp'] = $temp === [] ? new \stdClass : $temp;

        $submitted = PortalScoreSubmission::query()
            ->whereNotNull('submitted_at')
            ->orderByDesc('submitted_at')
            ->orderByDesc('id')
            ->get()
            ->groupBy('school_id');

        if (is_array($state['rekap'] ?? null)) {
            $state['rekap'] = array_map(function ($row) use ($submitted) {
                if (! is_array($row) || ! isset($row['schoolId'])) {
                    return $row;
                }

                $schoolSubmissions = $submitted->get($row['schoolId'], collect());
                $locks = array_fill_keys(array_keys(self::CATEGORY_KEYS), false);
                foreach ($schoolSubmissions as $submission) {
                    $locks[$submission->category] = true;
                }
                $row['lockedCats'] = $locks;

                $signatures = $row['signatures'] ?? [];
                if (is_array($signatures) && count($signatures) === 1 && isset($signatures['makeup'])) {
                    $latestSubmission = $schoolSubmissions->first();
                    $signatureCategory = $latestSubmission->category ?? null;
                    if ($signatureCategory !== null && isset(self::CATEGORY_KEYS[$signatureCategory])) {
                        $row['signatures'] = [$signatureCategory => $signatures['makeup']];
                    }
                }

                return $row;
            }, $state['rekap']);
        }

        return $state;
    }

    /**
     * @param  array<string, mixed>  $state
     * @return array<string, mixed>
     */
    public function importLegacyScores(array $state): void
    {
        $schools = is_array($state['schools'] ?? null) ? $state['schools'] : [];
        $temp = is_array($state['temp'] ?? null) ? $state['temp'] : [];
        $records = is_array($state['rekap'] ?? null) ? $state['rekap'] : [];
        $recordsBySchool = [];

        foreach ($records as $record) {
            if (is_array($record) && isset($record['schoolId'])) {
                $recordsBySchool[$record['schoolId']] = $record;
            }
        }

        foreach ($schools as $school) {
            if (! is_array($school) || ! isset($school['id'])) {
                continue;
            }

            $schoolId = (string) $school['id'];
            $draft = is_array($temp[$schoolId] ?? null) ? $temp[$schoolId] : [];
            $details = is_array($school['details'] ?? null) ? $school['details'] : [];
            $this->importScoreMap($schoolId, 'pbbJ1', $draft['pbbJ1'] ?? $this->detailScores($details['PBB'] ?? [], 'j1'));
            $this->importScoreMap($schoolId, 'pbbJ2', $draft['pbbJ2'] ?? $this->detailScores($details['PBB'] ?? [], 'j2'));
            $this->importScoreMap($schoolId, 'komandanJ1', $draft['komandanJ1'] ?? $this->detailScores($details['KOMANDAN'] ?? [], 'j1'));
            $this->importScoreMap($schoolId, 'komandanJ2', $draft['komandanJ2'] ?? $this->detailScores($details['KOMANDAN'] ?? [], 'j2'));
            $this->importScoreMap($schoolId, 'varfor', $draft['varfor'] ?? $this->detailScores($details['VARFOR'] ?? [], 'score'));
            $this->importScoreMap($schoolId, 'kostum', $draft['kostum'] ?? $this->detailScores($details['KOSTUM'] ?? [], 'score'));
            $this->importScoreMap($schoolId, 'makeup', $draft['makeup'] ?? $this->detailScores($details['MAKEUP'] ?? [], 'score'));

            $legacyRecord = $recordsBySchool[$schoolId] ?? null;
            if (! is_array($legacyRecord)) {
                continue;
            }

            $locks = is_array($legacyRecord['lockedCats'] ?? null)
                ? $legacyRecord['lockedCats']
                : array_fill_keys(array_keys(self::CATEGORY_KEYS), true);

            foreach ($locks as $category => $isLocked) {
                if (! isset(self::CATEGORY_KEYS[$category]) || ! $isLocked) {
                    continue;
                }

                $this->ensureCategoryExists($schoolId, $category, (int) ($legacyRecord['_submitted_by'] ?? 0) ?: null);
            }
        }
    }

    private function importScoreMap(string $schoolId, string $scoreKey, mixed $scoreMap): void
    {
        if (! is_array($scoreMap)) {
            return;
        }

        foreach ($scoreMap as $itemNo => $score) {
            if (! is_numeric($itemNo) || ! is_numeric($score)) {
                continue;
            }

            PortalScoreEntry::query()->updateOrCreate(
                [
                    'school_id' => $schoolId,
                    'score_key' => $scoreKey,
                    'item_no' => (int) $itemNo,
                ],
                ['score' => (float) $score, 'updated_by' => null],
            );
        }
    }

    /**
     * @param  list<array<string, mixed>>  $details
     * @return array<int, mixed>
     */
    private function detailScores(array $details, string $field): array
    {
        $scores = [];
        foreach ($details as $row) {
            if (is_array($row) && isset($row['no']) && isset($row[$field]) && is_numeric($row[$field])) {
                $scores[(int) $row['no']] = (float) $row[$field];
            }
        }

        return $scores;
    }

    private function ensureCategoryExists(string $schoolId, string $category, ?int $accountId): void
    {
        $submission = $this->lockCategory($schoolId, $category);
        $submission->submitted_by = $accountId;
        $submission->submitted_at = $submission->submitted_at ?? now();
        $submission->save();
    }

    private function lockCategory(string $schoolId, string $category): PortalScoreSubmission
    {
        DB::table('portal_score_submissions')->insertOrIgnore([
            'school_id' => $schoolId,
            'category' => $category,
            'submitted_by' => null,
            'submitted_at' => null,
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        return PortalScoreSubmission::query()
            ->where('school_id', $schoolId)
            ->where('category', $category)
            ->lockForUpdate()
            ->firstOrFail();
    }

    private function assertCanWriteKey(PortalAccount $account, string $scoreKey): void
    {
        if (! in_array($scoreKey, array_merge(...array_values(self::CATEGORY_KEYS)), true)) {
            throw ValidationException::withMessages(['scoreKey' => 'Jenis nilai tidak dikenal.']);
        }

        $allowedKeys = match ($account->role) {
            'admin' => array_merge(...array_values(self::CATEGORY_KEYS)),
            'judge1' => ['pbbJ1', 'komandanJ1'],
            'judge2' => ['pbbJ2', 'komandanJ2'],
            'judge_varfor' => ['varfor'],
            'judge_kostum_makeup' => ['kostum', 'makeup'],
            default => [],
        };

        if (in_array($scoreKey, $allowedKeys, true)) {
            return;
        }

        throw ValidationException::withMessages(['scoreKey' => 'Akun ini tidak berwenang mengubah kolom nilai tersebut.']);
    }

    private function assertCategoryAccess(PortalAccount $account, string $category): void
    {
        if (! isset(self::CATEGORY_KEYS[$category])) {
            throw ValidationException::withMessages(['category' => 'Kategori penilaian tidak dikenal.']);
        }

        $requiredRole = match ($category) {
            'juri1' => 'judge1',
            'juri2' => 'judge2',
            'varfor' => 'judge_varfor',
            'kostum', 'makeup' => 'judge_kostum_makeup',
            default => null,
        };

        if ($account->role !== 'admin' && $requiredRole !== null && $account->role !== $requiredRole) {
            throw ValidationException::withMessages(['category' => 'Akun ini tidak berwenang menyimpan kategori tersebut.']);
        }

        if ($account->role !== 'admin' && ! in_array($account->role, [
            'judge1',
            'judge2',
            'judge_varfor',
            'judge_kostum_makeup',
        ], true)) {
            throw ValidationException::withMessages(['category' => 'Akun ini tidak berwenang menyimpan nilai juri.']);
        }
    }

    private function categoryForKey(string $scoreKey): string
    {
        foreach (self::CATEGORY_KEYS as $category => $keys) {
            if (in_array($scoreKey, $keys, true)) {
                return $category;
            }
        }

        throw ValidationException::withMessages(['scoreKey' => 'Jenis nilai tidak dikenal.']);
    }

    private function lockedRecord(): PortalState
    {
        return PortalState::query()
            ->where('key', PortalState::DEFAULT_KEY)
            ->lockForUpdate()
            ->firstOrFail();
    }

    /**
     * @return array<string, mixed>
     */
    private function currentState(): array
    {
        $record = PortalState::query()
            ->where('key', PortalState::DEFAULT_KEY)
            ->firstOrFail();

        return $this->payload($record);
    }

    /**
     * @return array<string, mixed>
     */
    private function payload(PortalState $record): array
    {
        return is_array($record->payload) ? $record->payload : [];
    }

    /**
     * @param  array<string, mixed>  $state
     * @return array<string, mixed>
     */
    private function school(array $state, string $schoolId): array
    {
        return $state['schools'][$this->schoolIndex($state, $schoolId)];
    }

    /**
     * @param  array<string, mixed>  $state
     */
    private function schoolIndex(array $state, string $schoolId): int
    {
        foreach (($state['schools'] ?? []) as $index => $school) {
            if (is_array($school) && ($school['id'] ?? null) === $schoolId) {
                return (int) $index;
            }
        }

        throw ValidationException::withMessages(['schoolId' => 'Sekolah tidak ditemukan.']);
    }

    /**
     * @param  array<string, mixed>  $state
     * @param  array<string, mixed>  $school
     */
    private function validateScore(array $state, array $school, string $scoreKey, int $itemNo, float $score): void
    {
        $matrixKey = match ($scoreKey) {
            'pbbJ1', 'pbbJ2' => ($school['level'] ?? null) === 'SD' ? 'SD' : 'SMP_SMA',
            'komandanJ1', 'komandanJ2' => 'KOMANDAN',
            'varfor' => 'VARFOR',
            'kostum' => 'KOSTUM',
            'makeup' => 'MAKEUP',
            default => throw ValidationException::withMessages(['scoreKey' => 'Jenis nilai tidak dikenal.']),
        };

        $options = $state['matrix'][$matrixKey][$itemNo] ?? null;
        if (! is_array($options) || ! in_array($score, array_map('floatval', $options), true)) {
            throw ValidationException::withMessages(['score' => 'Nilai tidak sesuai dengan matriks penilaian aktif.']);
        }
    }

    /**
     * @param  array<string, mixed>  $state
     * @param  array<string, mixed>  $school
     * @param  array<string, mixed>  $scores
     * @return array<string, array<int, float>>
     */
    private function validateCategoryScores(array $state, array $school, string $category, array $scores): array
    {
        $normalized = [];
        foreach (self::CATEGORY_KEYS[$category] as $scoreKey) {
            $scoreMap = $scores[$scoreKey] ?? null;
            if (! is_array($scoreMap)) {
                throw ValidationException::withMessages(['scores' => 'Nilai kategori belum lengkap.']);
            }

            $matrixKey = match ($scoreKey) {
                'pbbJ1', 'pbbJ2' => ($school['level'] ?? null) === 'SD' ? 'SD' : 'SMP_SMA',
                'komandanJ1', 'komandanJ2' => 'KOMANDAN',
                'varfor' => 'VARFOR',
                'kostum' => 'KOSTUM',
                'makeup' => 'MAKEUP',
            };
            $matrixRows = $state['matrix'][$matrixKey] ?? null;
            if (! is_array($matrixRows) || $matrixRows === []) {
                throw ValidationException::withMessages(['scores' => 'Matriks kategori belum tersedia di server.']);
            }

            $expected = array_map('intval', array_keys($matrixRows));
            sort($expected);
            $received = array_map('intval', array_keys($scoreMap));
            sort($received);
            if ($expected !== $received) {
                throw ValidationException::withMessages(['scores' => 'Seluruh butir pada kategori harus terisi sebelum disimpan.']);
            }

            foreach ($scoreMap as $itemNo => $score) {
                if (! is_numeric($itemNo) || ! is_numeric($score)) {
                    throw ValidationException::withMessages(['scores' => 'Format nilai tidak valid.']);
                }
                $number = (float) $score;
                $this->validateScore($state, $school, $scoreKey, (int) $itemNo, $number);
                $normalized[$scoreKey][(int) $itemNo] = $number;
            }
            ksort($normalized[$scoreKey]);
        }

        return $normalized;
    }

    /**
     * @param  array<string, mixed>  $school
     * @param  array<string, array<int, float>>  $scores
     * @param  array<string, mixed>  $details
     * @return array<string, list<array<string, mixed>>>
     */
    private function validateAndNormalizeDetails(array $school, string $category, array $scores, array $details): array
    {
        $normalized = [];
        foreach (self::DETAILS_KEYS[$category] as $detailsKey) {
            $rows = $details[$detailsKey] ?? null;
            if (! is_array($rows)) {
                throw ValidationException::withMessages(['details' => 'Rincian nilai tidak lengkap.']);
            }

            $scoreKey = match ([$category, $detailsKey]) {
                ['juri1', 'PBB'] => 'pbbJ1',
                ['juri1', 'KOMANDAN'] => 'komandanJ1',
                ['juri2', 'PBB'] => 'pbbJ2',
                ['juri2', 'KOMANDAN'] => 'komandanJ2',
                ['varfor', 'VARFOR'] => 'varfor',
                ['kostum', 'KOSTUM'] => 'kostum',
                ['makeup', 'MAKEUP'] => 'makeup',
            };
            $expectedScores = $scores[$scoreKey];
            $existingRows = $school['details'][$detailsKey] ?? [];
            $existingByNo = [];
            foreach (is_array($existingRows) ? $existingRows : [] as $row) {
                if (is_array($row) && isset($row['no'])) {
                    $existingByNo[(int) $row['no']] = $row;
                }
            }

            $incomingByNo = [];
            foreach ($rows as $row) {
                if (! is_array($row) || ! isset($row['no']) || ! is_numeric($row['no'])) {
                    throw ValidationException::withMessages(['details' => 'Rincian butir nilai tidak valid.']);
                }
                $no = (int) $row['no'];
                if (! array_key_exists($no, $expectedScores) || isset($incomingByNo[$no])) {
                    throw ValidationException::withMessages(['details' => 'Rincian butir tidak sesuai dengan nilai yang dikirim.']);
                }
                $incomingByNo[$no] = $row;
            }
            $incomingNumbers = array_keys($incomingByNo);
            sort($incomingNumbers);
            $expectedNumbers = array_keys($expectedScores);
            sort($expectedNumbers);
            if ($incomingNumbers !== $expectedNumbers) {
                throw ValidationException::withMessages(['details' => 'Rincian seluruh butir kategori harus disertakan.']);
            }

            $normalizedRows = [];
            foreach ($expectedScores as $no => $score) {
                $incoming = $incomingByNo[$no];
                $old = $existingByNo[$no] ?? [];
                $name = $incoming['name'] ?? $old['name'] ?? ('Butir '.$no);
                if (! is_string($name) || mb_strlen($name) > 255) {
                    throw ValidationException::withMessages(['details' => 'Nama butir tidak valid.']);
                }

                if (in_array($category, ['juri1', 'juri2'], true)) {
                    $j1 = $category === 'juri1' ? $score : (float) ($old['j1'] ?? 0);
                    $j2 = $category === 'juri2' ? $score : (float) ($old['j2'] ?? 0);
                    $normalizedRows[] = ['no' => $no, 'name' => $name, 'j1' => $j1, 'j2' => $j2, 'score' => $j1 + $j2];
                } else {
                    $normalizedRows[] = ['no' => $no, 'name' => $name, 'score' => $score];
                }
            }

            $normalized[$detailsKey] = $normalizedRows;
        }

        return $normalized;
    }

    /**
     * @param  array<string, mixed>  $school
     * @param  array<string, array<int, float>>  $scores
     * @param  array<string, list<array<string, mixed>>>  $details
     * @return array<string, mixed>
     */
    private function applyCategoryToSchool(array $school, string $category, array $scores, array $details): array
    {
        $school['details'] = is_array($school['details'] ?? null) ? $school['details'] : [];
        foreach ($details as $key => $rows) {
            $school['details'][$key] = $rows;
        }

        $total = fn (array $map): float => array_sum($map);

        if ($category === 'juri1') {
            $school['pbbJ1'] = $total($scores['pbbJ1']);
            $school['komandanJ1'] = $total($scores['komandanJ1']);
        } elseif ($category === 'juri2') {
            $school['pbbJ2'] = $total($scores['pbbJ2']);
            $school['komandanJ2'] = $total($scores['komandanJ2']);
        } else {
            $school[$category] = $total($scores[$category]);
        }

        $school['pbbJ1'] = (float) ($school['pbbJ1'] ?? 0);
        $school['pbbJ2'] = (float) ($school['pbbJ2'] ?? 0);
        $school['komandanJ1'] = (float) ($school['komandanJ1'] ?? 0);
        $school['komandanJ2'] = (float) ($school['komandanJ2'] ?? 0);
        $school['pbb'] = $school['pbbJ1'] + $school['pbbJ2'];
        $school['komandan'] = $school['komandanJ1'] + $school['komandanJ2'];
        $school['varfor'] = (float) ($school['varfor'] ?? 0);
        $school['kostum'] = (float) ($school['kostum'] ?? 0);
        $school['makeup'] = (float) ($school['makeup'] ?? 0);
        $school['pengurangan'] = (float) ($school['pengurangan'] ?? 0);
        $school['juaraUtama'] = $school['pbb'] + $school['komandan'];
        $school['juaraUmum'] = max(0, $school['juaraUtama'] + $school['varfor'] - $school['pengurangan']);

        return $school;
    }

    /**
     * @param  mixed  $records
     * @param  array<string, mixed>  $school
     * @return list<array<string, mixed>>
     */
    private function upsertRecord(mixed $records, array $school, string $schoolId, ?string $category = null, ?string $signature = null): array
    {
        $records = is_array($records) ? array_values(array_filter($records, 'is_array')) : [];
        $index = null;
        foreach ($records as $candidateIndex => $record) {
            if (($record['schoolId'] ?? null) === $schoolId) {
                $index = $candidateIndex;
                break;
            }
        }
        $record = $index === null ? [] : $records[$index];
        $signatures = $record['signatures'] ?? [];
        if ($category !== null && is_array($signatures) && count($signatures) === 1 && isset($signatures['makeup'])) {
            $previousCategory = PortalScoreSubmission::query()
                ->where('school_id', $schoolId)
                ->whereNotNull('submitted_at')
                ->where('category', '!=', $category)
                ->orderByDesc('submitted_at')
                ->orderByDesc('id')
                ->value('category');
            if ($previousCategory !== null && isset(self::CATEGORY_KEYS[$previousCategory])) {
                $record['signatures'] = [$previousCategory => $signatures['makeup']];
            }
        }
        $locks = array_fill_keys(array_keys(self::CATEGORY_KEYS), false);
        foreach (PortalScoreSubmission::query()
            ->where('school_id', $schoolId)
            ->whereNotNull('submitted_at')
            ->get() as $submission) {
            $locks[$submission->category] = true;
        }

        $labels = [];
        foreach (self::CATEGORY_LABELS as $labelCategory => $label) {
            if ($locks[$labelCategory] && ! in_array($label, $labels, true)) {
                $labels[] = $label;
            }
        }
        $latestSubmission = PortalScoreSubmission::query()
            ->where('school_id', $schoolId)
            ->whereNotNull('submitted_at')
            ->max('submitted_at');

        $record = array_merge($record, [
            'schoolId' => $schoolId,
            'schoolNo' => $school['no'] ?? '',
            'schoolName' => $school['name'] ?? '',
            'levelLabel' => $school['levelLabel'] ?? '',
            'judgeName' => implode(' • ', $labels),
            'judgesList' => $labels,
            'lockedCats' => $locks,
            'pbbJ1Total' => (float) ($school['pbbJ1'] ?? 0),
            'pbbJ2Total' => (float) ($school['pbbJ2'] ?? 0),
            'pbbTotal' => (float) ($school['pbb'] ?? 0),
            'komJ1Total' => (float) ($school['komandanJ1'] ?? 0),
            'komJ2Total' => (float) ($school['komandanJ2'] ?? 0),
            'komandanTotal' => (float) ($school['komandan'] ?? 0),
            'varforTotal' => (float) ($school['varfor'] ?? 0),
            'kostumTotal' => (float) ($school['kostum'] ?? 0),
            'makeupTotal' => (float) ($school['makeup'] ?? 0),
            'grandTotal' => (float) ($school['pbb'] ?? 0)
                + (float) ($school['komandan'] ?? 0)
                + (float) ($school['varfor'] ?? 0)
                + (float) ($school['kostum'] ?? 0)
                + (float) ($school['makeup'] ?? 0),
            'savedAt' => $latestSubmission ? date('H:i', strtotime((string) $latestSubmission)) : '',
        ]);

        if ($signature !== null && $signature !== '' && $category !== null) {
            $signatures = is_array($record['signatures'] ?? null) ? $record['signatures'] : [];
            $signatures[$category] = $signature;
            $record['signatures'] = $signatures;
        }

        if ($index === null) {
            $records[] = $record;
        } else {
            $records[$index] = $record;
        }

        return $records;
    }
}
