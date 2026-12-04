import { NextRequest, NextResponse, NextFetchEvent } from 'next/server';
import { randomUUID } from 'crypto';

const COOKIE = 'smre_live_visitor';

export function middleware(request: NextRequest, event: NextFetchEvent) {
  const pathname = request.nextUrl.pathname;

  // Admin, API, Next assets and file requests are not visitor page activity.
  if (
    pathname.startsWith('/admin') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.includes('.')
  ) return NextResponse.next();

  // Avoid counting speculative route prefetches as visits.
  if (request.headers.has('next-router-prefetch') || request.headers.get('purpose') === 'prefetch') {
    return NextResponse.next();
  }

  const existingId = request.cookies.get(COOKIE)?.value;
  const visitorId = existingId && /^[a-f0-9-]{36}$/i.test(existingId) ? existingId : randomUUID();
  const response = NextResponse.next();

  if (!existingId) {
    response.cookies.set(COOKIE, visitorId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 12,
    });
  }

  // Record activity server-side. No client script, GPS prompt or visible UI is added.
  const geoHeaders = [
    'x-vercel-ip-latitude',
    'x-vercel-ip-longitude',
    'x-vercel-ip-city',
    'x-vercel-ip-country-region',
    'x-vercel-ip-country',
  ];
  const headers = new Headers({ 'content-type': 'application/json', 'x-smre-visitor-id': visitorId });
  for (const name of geoHeaders) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  const activityUrl = new URL('/api/visitor-activity', request.url);
  event.waitUntil(fetch(activityUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({ page: pathname }),
    cache: 'no-store',
  }).catch(error => {
    console.warn('Visitor activity middleware request failed:', error);
  }));

  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|icon.svg).*)'],
};
