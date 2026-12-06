<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PortalScoreSubmission extends Model
{
    protected $fillable = [
        'school_id',
        'category',
        'submitted_by',
        'submitted_at',
    ];

    protected function casts(): array
    {
        return [
            'submitted_at' => 'datetime',
        ];
    }
}
