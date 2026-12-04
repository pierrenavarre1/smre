'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function VisitorActivityTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin') || pathname.startsWith('/api')) return;

    let stopped = false;
    let busy = false;
    const send = async () => {
      if (stopped || busy || document.visibilityState === 'hidden') return;
      busy = true;
      try {
        await fetch('/api/visitor-activity', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ page: pathname }),
          keepalive: true,
          cache: 'no-store',
        });
      } catch {
        // Visitor activity is optional and must never affect site browsing.
      } finally {
        busy = false;
      }
    };

    void send();
    const interval = window.setInterval(send, 30_000);
    const onVisible = () => { if (document.visibilityState === 'visible') void send(); };
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      stopped = true;
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [pathname]);

  return null;
}
