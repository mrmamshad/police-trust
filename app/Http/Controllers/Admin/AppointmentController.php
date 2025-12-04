<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class AppointmentController extends Controller
{
    public function index(Request $request)
    {
        $appointments = Appointment::query()
            ->orderByDesc('created_at')
            ->paginate(20)
            ->through(function ($a) {
                return [
                    'id' => $a->id,
                    'name' => $a->name,
                    'address' => $a->address,
                    'mobile_number' => $a->mobile_number,
                    'reason' => $a->reason,
                    'appointment_date' => optional($a->appointment_date)->toDateString(),
                    'status' => $a->status,
                    'created_at' => $a->created_at->toDateTimeString(),
                ];
            });

        return Inertia::render('admin/appointments/index', [
            'appointments' => $appointments,
        ]);
    }

    public function show($id)
    {
        $a = Appointment::findOrFail($id);
        return Inertia::render('admin/appointments/show', [
            'appointment' => [
                'id' => $a->id,
                'name' => $a->name,
                'address' => $a->address,
                'mobile_number' => $a->mobile_number,
                'reason' => $a->reason,
                'appointment_date' => optional($a->appointment_date)->toDateString(),
                'status' => $a->status,
                'created_at' => $a->created_at->toDateTimeString(),
            ],
        ]);
    }

    public function destroy($id)
    {
        $a = Appointment::findOrFail($id);
        $a->delete();
        return redirect()->route('admin.appointments.index')->with('success', 'Appointment deleted');
    }

    public function update(Request $request, $id)
    {
        $a = Appointment::findOrFail($id);
        $data = $request->validate([
            'status' => ['required','in:pending,approved,rejected'],
        ]);
        $a->status = $data['status'];
        $a->save();
        return redirect()->route('admin.appointments.show', $a->id)->with('success', 'Appointment status updated');
    }
}
