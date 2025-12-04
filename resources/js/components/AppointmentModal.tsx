import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function AppointmentModal({ open, onClose }: Props) {
  const { data, setData, post, processing, errors, reset } = useForm({
    name: '',
    address: '',
    mobile_number: '',
    reason: '',
    appointment_date: '',
  });

  useEffect(() => {
    if (!open) {
      reset();
    }
  }, [open]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    post('/appointments', {
      onSuccess: () => {
        onClose();
      },
    });
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-xl rounded-lg bg-white shadow-xl">
        <div className="flex items-center justify-between border-b px-5 py-3">
          <h3 className="text-lg font-semibold">Book an Appointment</h3>
          <button onClick={onClose} className="rounded p-1 hover:bg-gray-100" aria-label="Close">×</button>
        </div>
        <form onSubmit={submit} className="space-y-4 p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium">Your Name</label>
              <input className="mt-1 w-full rounded border px-3 py-2" value={data.name} onChange={(e) => setData('name', e.target.value)} />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium">Mobile Number</label>
              <input className="mt-1 w-full rounded border px-3 py-2" value={data.mobile_number} onChange={(e) => setData('mobile_number', e.target.value)} />
              {errors.mobile_number && <p className="mt-1 text-sm text-red-600">{errors.mobile_number}</p>}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium">Address</label>
            <input className="mt-1 w-full rounded border px-3 py-2" value={data.address} onChange={(e) => setData('address', e.target.value)} />
            {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Reason for Appointment</label>
            <textarea className="mt-1 w-full rounded border px-3 py-2" rows={3} value={data.reason} onChange={(e) => setData('reason', e.target.value)} />
            {errors.reason && <p className="mt-1 text-sm text-red-600">{errors.reason}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium">Preferred Date</label>
            <input type="date" className="mt-1 w-full rounded border px-3 py-2" value={data.appointment_date} onChange={(e) => setData('appointment_date', e.target.value)} />
            {errors.appointment_date && <p className="mt-1 text-sm text-red-600">{errors.appointment_date}</p>}
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="rounded border px-4 py-2">Cancel</button>
            <button disabled={processing} className="rounded bg-blue-700 px-4 py-2 text-white disabled:opacity-50">Send</button>
          </div>
        </form>
      </div>
    </div>
  );
}
