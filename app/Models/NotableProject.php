<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class NotableProject extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'image_url',
        'image_path',
        'gallery_paths',
        'stats',
        'order',
        'is_active',
    ];

    protected $casts = [
        'stats' => 'array',
        'gallery_paths' => 'array',
        'is_active' => 'boolean',
    ];
}
