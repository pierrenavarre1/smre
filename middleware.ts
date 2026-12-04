import { NextRequest, NextResponse, NextFetchEvent } from 'next/server';

const COOKIE = 'smre_live_visitor';

export function middleware(request: NextRequest, event: NextFetchEvent) {
  const pathname = request.nextUrl.pathname;

  // Record public document navigations only. No page markup, scripts or styles are injected.
  if (
    pathname.startsWith('/admin') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    /\\.[^/]+$/.test(pathname) ||
    request.headers.has('next-router-prefetch') ||
    request.headers.get('purpose') === 'prefetch'
  ) return NextResponse.next();

  const existingId = request.cookies.get(COOKIE)?.value;
  const visitorId = existingId && /^[a-f0-9-]{36}$/i.test(existingId)
    ? existingId
    : crypto.randomUUID();

  const response = NextResponse.next();
  if (!existingId) {
    response.cookies.set(COOKIE, visitorId, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24,
    });
  }

  // Forward only approximate network geolocation. The visitor's IP is never copied or stored.
  const headers = new Headers({
    'content-type': 'application/json',
    'x-smre-visitor-id': visitorId,
  });
  for (const name of [
    'x-vercel-ip-latitude',
    'x-vercel-ip-longitude',
    'x-vercel-ip-city',
    'x-vercel-ip-country-region',
    'x-vercel-ip-country',
  ]) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }

  // Preview deployments may require Vercel Authentication. Forward the incoming
  // same-origin cookies to this internal request so the protected endpoint can
  // authenticate it. The endpoint never persists or returns cookie values.
  const incomingCookie = request.headers.get('cookie');
  if (incomingCookie) headers.set('cookie', incomingCookie);

  const activityUrl = new URL('/api/visitor-activity', request.url);
  event.waitUntil(fetch(activityUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({ page: pathname }),
    cache: 'no-store',
  }).catch(error => {
    console.warn('SMRE visitor activity record failed:', error);
  }));

  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)'],
};
