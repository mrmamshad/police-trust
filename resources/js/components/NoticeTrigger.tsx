import React, { useEffect, useState } from 'react';

export default function NoticeTrigger({ className = '' }: { className?: string }) {
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    let active = true;
    fetch('/api/notices')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((json) => {
        if (!active) return;
        if (Array.isArray(json)) setCount(json.length);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <a
      href="/circulars"
      className={`relative inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-100 ${className}`}
      aria-label="Open circulars"
      title="Circular"
    >
      Circular
      {count > 0 && (
        <span className="absolute -top-1 -right-1 rounded-full bg-red-600 px-1.5 py-0.5 text-[10px] font-bold text-white">{count}</span>
      )}
    </a>
  );
}
