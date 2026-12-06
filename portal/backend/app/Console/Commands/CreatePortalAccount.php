<?php

namespace App\Console\Commands;

use App\Models\PortalAccount;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Hash;

class CreatePortalAccount extends Command
{
    protected $signature = 'portal:account {username} {role} {--school=}';

    protected $description = 'Create or reset a portal account without storing a plaintext password';

    public function handle(): int
    {
        $username = strtolower(trim((string) $this->argument('username')));
        $role = (string) $this->argument('role');
        $schoolId = $this->option('school');

        if (! preg_match('/^[a-z0-9._-]{3,64}$/', $username)) {
            $this->error('Username harus 3-64 karakter: huruf kecil, angka, titik, garis bawah, atau strip.');

            return self::FAILURE;
        }

        if (! in_array($role, ['admin', 'judge1', 'judge2', 'judge_varfor', 'judge_kostum_makeup', 'school'], true)) {
            $this->error('Role tidak valid. Gunakan admin, judge1, judge2, judge_varfor, judge_kostum_makeup, atau school.');

            return self::FAILURE;
        }

        if (($role === 'school') !== is_string($schoolId) || ($role === 'school' && $schoolId === '')) {
            $this->error('Akun school harus memakai --school=ID sekolah; role lain tidak boleh memakai opsi tersebut.');

            return self::FAILURE;
        }

        if ($role === 'school' && ! preg_match('/^(SD|SMP|SMA)-\d{2}$/', (string) $schoolId)) {
            $this->error('ID sekolah harus berupa kode seperti SD-01, SMP-01, atau SMA-01.');

            return self::FAILURE;
        }

        $isJudgeOrAdmin = $role !== 'school';
        $prompt = $isJudgeOrAdmin
            ? 'Masukkan PIN baru (tepat 8 digit angka)'
            : 'Masukkan kata sandi baru (minimal 12 karakter)';
        $password = $this->secret($prompt);

        if ($isJudgeOrAdmin && (! is_string($password) || ! preg_match('/\A[0-9]{8}\z/', $password))) {
            $this->error('PIN Admin/Juri harus tepat 8 digit angka.');

            return self::FAILURE;
        }

        if (! $isJudgeOrAdmin && (
            ! is_string($password)
            || strlen($password) < 12
            || trim($password) !== $password
        )) {
            $this->error('Kata sandi sekolah harus minimal 12 karakter dan tanpa spasi di awal atau akhir.');

            return self::FAILURE;
        }

        PortalAccount::updateOrCreate(
            ['username' => $username],
            [
                'password' => Hash::make($password),
                'role' => $role,
                'school_id' => $role === 'school' ? $schoolId : null,
            ],
        );

        $this->info('Akun berhasil disimpan.');

        return self::SUCCESS;
    }
}
