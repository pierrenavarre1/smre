'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Invisible page heartbeat. No UI and no browser GPS permission request.
export function VisitorActivityTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin') || pathname.startsWith('/api')) return;
    let stopped = false;
    let sending = false;

    const heartbeat = async () => {
      if (stopped || sending || document.visibilityState === 'hidden') return;
      sending = true;
      try {
        await fetch('/api/visitor-activity', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ page: pathname }),
          cache: 'no-store',
          keepalive: true,
        });
      } catch {
        // Analytics must never interrupt normal website use.
      } finally {
        sending = false;
      }
    };

    void heartbeat();
    const timer = window.setInterval(heartbeat, 30_000);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') void heartbeat();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stopped = true;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [pathname]);

  return null;
}
