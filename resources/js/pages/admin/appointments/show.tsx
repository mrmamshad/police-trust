import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';

interface AppointmentView {
  id: number;
  name: string;
  address?: string | null;
  mobile_number: string;
  reason?: string | null;
  appointment_date?: string | null;
  status: string;
  created_at: string;
}

export default function AdminAppointmentsShow({ appointment }: { appointment: AppointmentView }) {
  function destroy() {
    if (!confirm('Delete this appointment?')) return;
    router.delete(`/admin/appointments/${appointment.id}`);
  }

  function setStatus(status: 'pending' | 'approved' | 'rejected') {
    router.patch(`/admin/appointments/${appointment.id}`, { status });
  }

  const badgeColor =
    appointment.status === 'approved'
      ? 'bg-green-100 text-green-700'
      : appointment.status === 'rejected'
      ? 'bg-red-100 text-red-700'
      : 'bg-amber-100 text-amber-700';

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Appointments', href: '/admin/appointments' }, { title: `Application #${appointment.id}`, href: '' }]}> 
      <Head title={`Appointment Application #${appointment.id}`} />

      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Appointment Application</h1>
          <div className="mt-1 text-sm text-gray-500">Application ID: #{appointment.id}</div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`rounded px-2 py-1 text-xs font-semibold capitalize ${badgeColor}`}>{appointment.status}</span>
          <Link href={'/admin/appointments'} className="rounded border px-3 py-2 text-sm">Back</Link>
          <button onClick={destroy} className="rounded border px-3 py-2 text-sm text-red-600">Delete</button>
        </div>
      </div>

      {/* Application form-like layout */}
      <div className="overflow-hidden rounded-lg border bg-white">
        <div className="border-b bg-gray-50 px-4 py-3 text-sm font-semibold">Applicant Information</div>
        <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
          <div className="border-b md:border-r p-4">
            <div className="grid grid-cols-[140px_1fr] items-start gap-y-2 text-sm">
              <div className="text-gray-500">Full Name</div>
              <div className="font-medium text-gray-900">{appointment.name}</div>
              <div className="text-gray-500">Mobile Number</div>
              <div className="font-medium text-gray-900">{appointment.mobile_number}</div>
              <div className="text-gray-500">Address</div>
              <div className="text-gray-900">{appointment.address || '-'}</div>
            </div>
          </div>
          <div className="border-b p-4 md:border-b-0">
            <div className="grid grid-cols-[140px_1fr] items-start gap-y-2 text-sm">
              <div className="text-gray-500">Preferred Date</div>
              <div className="font-medium text-gray-900">{appointment.appointment_date || '-'}</div>
              <div className="text-gray-500">Created At</div>
              <div className="text-gray-900">{appointment.created_at}</div>
              <div className="text-gray-500">Status</div>
              <div>
                <span className={`rounded px-2 py-1 text-xs font-semibold capitalize ${badgeColor}`}>{appointment.status}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t bg-gray-50 px-4 py-3 text-sm font-semibold">Reason for Appointment</div>
        <div className="p-4">
          <div className="whitespace-pre-wrap rounded border bg-white p-3 text-sm text-gray-900">{appointment.reason || '-'}</div>
        </div>

        <div className="border-t bg-gray-50 px-4 py-3 text-sm font-semibold">Actions</div>
        <div className="flex flex-wrap items-center gap-2 p-4">
          <button onClick={() => setStatus('approved')} className="rounded bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700">Approve</button>
          <button onClick={() => setStatus('rejected')} className="rounded bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700">Reject</button>
          <button onClick={() => setStatus('pending')} className="rounded border px-3 py-2 text-sm">Mark Pending</button>
        </div>
      </div>
    </AppLayout>
  );
}
