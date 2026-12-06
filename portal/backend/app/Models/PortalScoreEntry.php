<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PortalScoreEntry extends Model
{
    protected $fillable = [
        'school_id',
        'score_key',
        'item_no',
        'score',
        'updated_by',
    ];

    protected function casts(): array
    {
        return [
            'item_no' => 'integer',
            'score' => 'float',
        ];
    }
}
