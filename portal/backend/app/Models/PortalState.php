<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PortalState extends Model
{
    public const DEFAULT_KEY = 'default';

    protected $fillable = [
        'key',
        'payload',
    ];

    protected $casts = [
        'payload' => 'array',
    ];
}
