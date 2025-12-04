import React, { useEffect, useState } from 'react';
import { usePage } from '@inertiajs/react';

export default function FlashToaster() {
  const { props }: any = usePage();
  const success = props?.flash?.success as string | undefined;
  const error = props?.flash?.error as string | undefined;

  const [open, setOpen] = useState<boolean>(false);
  const [msg, setMsg] = useState<string>('');
  const [type, setType] = useState<'success' | 'error'>('success');

  useEffect(() => {
    if (success) {
      setMsg(success);
      setType('success');
      setOpen(true);
    } else if (error) {
      setMsg(error);
      setType('error');
      setOpen(true);
    }
  }, [success, error]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setOpen(false), 2800);
    return () => clearTimeout(t);
  }, [open]);

  if (!open || !msg) return null;

  return (
    <div className="fixed right-4 top-4 z-[1000]">
      <div
        className={`min-w-[260px] max-w-[420px] rounded-md px-4 py-3 text-sm shadow-lg ring-1 transition-all ${
          type === 'success'
            ? 'bg-green-600 text-white ring-green-700'
            : 'bg-red-600 text-white ring-red-700'
        }`}
        role="alert"
      >
        <div className="flex items-start gap-3">
          <span className="font-semibold capitalize">{type}</span>
          <span className="opacity-90">{msg}</span>
          <button
            className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded hover:bg-white/15"
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
