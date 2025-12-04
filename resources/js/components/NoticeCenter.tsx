import React, { useEffect, useRef, useState } from 'react';
import { Bell, X, AlertTriangle, Info } from 'lucide-react';

export type Notice = {
  id: number | string;
  message: string;
  created_at?: string;
  type?: 'info' | 'warning' | 'urgent';
};

function cn(...cls: Array<string | false | null | undefined>) {
  return cls.filter(Boolean).join(' ');
}

export default function NoticeCenter() {
  const [items, setItems] = useState<Notice[]>([]);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/notices')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((json) => {
        if (!active) return;
        const list = Array.isArray(json) ? (json as Notice[]) : [];
        setItems(list);
        if (list.length) setOpen(true); // show on page load
      })
      .catch(() => {
        // ignore
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    function onOpen() { setOpen(true); }
    document.addEventListener('keydown', onKey);
    window.addEventListener('open-notices', onOpen as any);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('open-notices', onOpen as any);
    };
  }, []);

  if (!items.length) return null;

  const count = items.length;

  const typeChip = (t?: Notice['type']) => {
    const type = t || 'urgent';
    const map = {
      info: 'bg-blue-100 text-blue-800 border-blue-300',
      warning: 'bg-amber-100 text-amber-900 border-amber-300',
      urgent: 'bg-red-100 text-red-900 border-red-300',
    } as const;
    const label = type === 'info' ? 'Info' : type === 'warning' ? 'Warning' : 'Notice';
    const Icon = type === 'info' ? Info : type === 'warning' ? AlertTriangle : Bell;
    return (
      <span className={cn('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold', map[type])}>
        <Icon className="h-3.5 w-3.5" /> {label}
      </span>
    );
  };

  return (
    <>
      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          aria-modal="true"
          role="dialog"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div
            ref={dialogRef}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 mx-4 w-full max-w-2xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b px-5 py-3">
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-red-600" />
                <h3 className="text-lg font-bold">Notices</h3>
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-700">{count}</span>
              </div>
              <button
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-gray-600 hover:bg-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-5">
              <ul className="space-y-4">
                {items.map((n) => (
                  <li key={n.id} className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="mb-2 flex items-center gap-2">{typeChip(n.type)}</div>
                    <p className="text-gray-800 leading-relaxed">{n.message}</p>
                    {n.created_at && (
                      <div className="mt-2 text-xs text-gray-500">
                        {new Date(n.created_at).toLocaleString()}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-end gap-2 border-t bg-gray-50 px-5 py-3">
              <button
                onClick={() => setOpen(false)}
                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
