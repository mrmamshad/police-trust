<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Appointment extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'address',
        'mobile_number',
        'reason',
        'appointment_date',
        'status',
        'meta',
    ];

    protected $casts = [
        'appointment_date' => 'date',
        'meta' => 'array',
    ];
}
