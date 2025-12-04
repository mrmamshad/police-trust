import React from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, router } from '@inertiajs/react';

interface AppointmentRow {
  id: number;
  name: string;
  address?: string | null;
  mobile_number: string;
  reason?: string | null;
  appointment_date?: string | null;
  status: string;
  created_at: string;
}

interface PageProps {
  appointments: {
    data: AppointmentRow[];
    links: { url: string | null; label: string; active: boolean }[];
    total: number;
    from: number;
    to: number;
  };
}

export default function AdminAppointmentsIndex({ appointments }: PageProps) {
  function destroy(id: number) {
    if (!confirm('Delete this appointment?')) return;
    router.delete(`/admin/appointments/${id}`);
  }

  return (
    <AppLayout breadcrumbs={[{ title: 'Admin', href: '/dashboard' }, { title: 'Appointments', href: '' }]}> 
      <Head title="Appointments" />

      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Appointments</h1>
      </div>

      <div className="overflow-x-auto rounded border bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-600">
            <tr>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">Mobile</th>
              <th className="px-3 py-2">Date</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Created</th>
              <th className="px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.data.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-6 text-center text-gray-500">No appointments.</td>
              </tr>
            )}
            {appointments.data.map((a) => (
              <tr key={a.id} className="border-t">
                <td className="px-3 py-2">
                  <div className="font-medium text-gray-900">{a.name}</div>
                  {a.address && <div className="text-xs text-gray-500">{a.address}</div>}
                </td>
                <td className="px-3 py-2">{a.mobile_number}</td>
                <td className="px-3 py-2">{a.appointment_date || '-'}</td>
                <td className="px-3 py-2">
                  <span className="rounded bg-gray-100 px-2 py-1 text-xs font-medium capitalize text-gray-700">{a.status}</span>
                </td>
                <td className="px-3 py-2">{a.created_at}</td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/appointments/${a.id}`} className="rounded border px-2 py-1 text-xs">View</Link>
                    <button onClick={() => destroy(a.id)} className="rounded border px-2 py-1 text-xs text-red-600">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {appointments.links?.map((l, i) => (
          <Link key={i} href={l.url || '#'} className={`rounded border px-2 py-1 text-xs ${l.active ? 'bg-gray-800 text-white' : 'bg-white'}`} dangerouslySetInnerHTML={{ __html: l.label }} />
        ))}
      </div>
    </AppLayout>
  );
}
