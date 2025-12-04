<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SignatureProject extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'location',
        'status',
        'description',
        'image_url',
        'image_path',
        'gallery_paths',
        'order',
        'is_active',
    ];

    protected $casts = [
        'gallery_paths' => 'array',
        'is_active' => 'boolean',
        'order' => 'integer',
    ];

    /**
     * Get the image URL (local storage or external URL)
     */
    public function getImageUrlAttribute()
    {
        if ($this->image_path) {
            return asset('storage/' . $this->image_path);
        }
        
        return $this->attributes['image_url'] ?? null;
    }

    /**
     * Scope for active projects
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    /**
     * Scope for ordering
     */
    public function scopeOrdered($query)
    {
        return $query->orderBy('order');
    }
}