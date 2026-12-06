<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PortalAccount extends Model
{
    protected $fillable = [
        'username',
        'password',
        'role',
        'school_id',
    ];

    protected $hidden = [
        'password',
    ];

    protected function casts(): array
    {
        return [
            'password' => 'hashed',
        ];
    }
}
