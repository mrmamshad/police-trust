<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Illuminate\Http\Request;

class AppointmentController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => ['required','string','max:255'],
            'address' => ['nullable','string','max:500'],
            'mobile_number' => ['required','string','max:50'],
            'reason' => ['nullable','string','max:2000'],
            'appointment_date' => ['required','date'],
        ]);

        Appointment::create([
            'name' => $data['name'],
            'address' => $data['address'] ?? null,
            'mobile_number' => $data['mobile_number'],
            'reason' => $data['reason'] ?? null,
            'appointment_date' => $data['appointment_date'],
            'status' => 'pending',
            'meta' => [
                'ip' => $request->ip(),
                'ua' => $request->userAgent(),
            ],
        ]);

        return back()->with('success', 'We have sent your appointment application to admin.');
    }
}
