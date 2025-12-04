import React, { useEffect, useMemo, useState } from 'react';
import { Bell, AlertTriangle, Info } from 'lucide-react';

export type Notice = {
  id: number | string;
  message: string;
  created_at?: string;
  type?: 'info' | 'warning' | 'urgent';
};

interface NoticeTickerProps {
  notices?: Notice[];
  className?: string;
}

export default function NoticeTicker({ notices: initial, className = '' }: NoticeTickerProps) {
  const [remote, setRemote] = useState<Notice[]>([]);

  useEffect(() => {
    let active = true;
    fetch('/api/notices')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((json) => {
        if (!active) return;
        if (Array.isArray(json)) setRemote(json as Notice[]);
      })
      .catch(() => {
        // ignore if endpoint not available
      });
    return () => {
      active = false;
    };
  }, []);

  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  const notices = useMemo(() => {
    const source = (initial && initial.length ? initial : remote) || [];
    return source
      .filter((n) => {
        if (!n?.created_at) return true;
        const t = Date.parse(n.created_at);
        return !Number.isNaN(t) && now - t <= dayMs;
      })
      .map((n) => ({
        ...n,
        type: n.type || 'urgent',
      }));
  }, [initial, remote, now]);

  if (!notices.length) return null;

  // Determine an overall style by the most severe notice
  const severityOrder: Record<NonNullable<Notice['type']>, number> = {
    urgent: 3,
    warning: 2,
    info: 1,
  };
  const dominantType = notices.reduce<NonNullable<Notice['type']>>((acc, n) => {
    return severityOrder[n.type || 'urgent'] > severityOrder[acc] ? (n.type as any) : acc;
  }, 'info');

  const typeStyles = {
    info: {
      border: 'border-blue-200',
      bg: 'from-blue-50 to-blue-100',
      text: 'text-blue-900',
      badgeBg: 'bg-blue-600',
      Icon: Info,
      label: 'Info',
    },
    warning: {
      border: 'border-amber-300',
      bg: 'from-amber-50 to-amber-100',
      text: 'text-amber-900',
      badgeBg: 'bg-amber-600',
      Icon: AlertTriangle,
      label: 'Warning',
    },
    urgent: {
      border: 'border-red-300',
      bg: 'from-red-50 to-red-100',
      text: 'text-red-900',
      badgeBg: 'bg-red-600',
      Icon: Bell,
      label: 'Notice',
    },
  } as const;

  const S = typeStyles[dominantType];

  return (
    <div className={`relative inline-block pt-1 w-[150px] ${className}`}>
      <span className={`pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full z-10 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white ${S.badgeBg} shadow-sm animate-[pulseImportant_1.6s_ease-in-out_infinite]`}>
        {S.Icon ? <S.Icon className="h-3.5 w-3.5" /> : null}
        {S.label}
      </span>
      <div
        role="status"
        aria-live="polite"
        className={`overflow-hidden rounded-md border ${S.border} bg-gradient-to-r ${S.bg} px-3 py-2 shadow-sm`}
      >
      <style>{`
        @keyframes tickerScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes pulseImportant { 0%, 100% { opacity: 1; } 50% { opacity: .5; } }
        .ticker:hover .ticker-track { animation-play-state: paused; }
      `}</style>

      <div className={`whitespace-nowrap ticker ${S.text}`}>
        <div className="ticker-track inline-flex min-w-[200%] items-center gap-8 animate-[tickerScroll_26s_linear_infinite]">
          {[...notices, ...notices].map((n, i) => (
            <span key={`${n.id}-${i}`} className="text-xs sm:text-sm md:text-[15px] font-semibold">
              {n.message}
              <span className="mx-6 opacity-40">•</span>
            </span>
          ))}
        </div>
      </div>
      </div>
    </div>

  );
}
