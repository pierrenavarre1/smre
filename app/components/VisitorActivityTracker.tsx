'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Invisible heartbeat only. It renders no UI and never requests browser location permission.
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
        // Optional analytics must never interfere with public site browsing.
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
