'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export function Toast({ message, ok, onDone }: { message: string; ok: boolean; onDone: () => void }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setShow(true), 10);
    const t2 = window.setTimeout(() => setShow(false), 3200);
    const t3 = window.setTimeout(onDone, 3600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onDone]);

  return (
    <div
      className={`fixed left-1/2 top-24 z-[1200] flex -translate-x-1/2 items-center gap-2 rounded-xl border bg-white px-6 py-4 text-sm font-semibold shadow-2xl transition-all duration-300 dark:bg-neutral-900 ${
        ok ? 'border-green-500/30' : 'border-red-500/30'
      } ${show ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'}`}
    >
      {ok ? <CheckCircle2 className="text-green-500" size={18} /> : <XCircle className="text-red-500" size={18} />}
      {message}
    </div>
  );
}
