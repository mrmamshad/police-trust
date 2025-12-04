<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class Setting extends Model
{
    use HasFactory;

    protected $fillable = ['key','value','type','meta'];

    protected $casts = [
        'meta' => 'array',
    ];

    public $timestamps = true;

    protected $table = 'settings';

    public static function get(string $key, $default = null)
    {
        $record = static::query()->where('key', $key)->first();
        return $record?->value ?? $default;
    }

    public static function set(string $key, $value, ?array $meta = null): self
    {
        $record = static::query()->firstOrNew(['key' => $key]);
        $record->value = $value;
        if ($meta !== null) {
            $record->meta = $meta;
        }
        $record->save();
        return $record;
    }
}
