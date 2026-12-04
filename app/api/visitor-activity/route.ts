import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { get, put } from '@vercel/blob';

export const dynamic = 'force-dynamic';

const COOKIE = 'smre_live_visitor';
const PREFIX = 'admin-live-activity/';
const HISTORY_LIMIT = 20;

type PageVisit = { page: string; at: string };
type VisitorRecord = {
  id: string;
  firstSeen: string;
  lastSeen: string;
  page: string;
  city: string;
  region: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
  history: PageVisit[];
};

function headerValue(value: string | null) {
  if (!value) return '';
  try { return decodeURIComponent(value).slice(0, 100); }
  catch { return value.slice(0, 100); }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const page = typeof body.page === 'string' && body.page.startsWith('/')
      ? body.page.split('?')[0].slice(0, 180)
      : '/';
    const existingId = request.cookies.get(COOKIE)?.value;
    const id = existingId && /^[a-f0-9-]{36}$/i.test(existingId) ? existingId : randomUUID();
    const pathname = PREFIX + id + '.json';

    const stored = await get(pathname, { access: 'private', useCache: false }).catch(() => null);
    let previous: VisitorRecord | null = null;
    if (stored?.statusCode === 200 && stored.stream) {
      try { previous = JSON.parse(await new Response(stored.stream).text()) as VisitorRecord; } catch {}
    }

    const now = new Date().toISOString();
    const rawLatitude = Number(request.headers.get('x-vercel-ip-latitude'));
    const rawLongitude = Number(request.headers.get('x-vercel-ip-longitude'));
    const latitude = Number.isFinite(rawLatitude) && Math.abs(rawLatitude) <= 90
      ? Math.round(rawLatitude * 100) / 100 : null;
    const longitude = Number.isFinite(rawLongitude) && Math.abs(rawLongitude) <= 180
      ? Math.round(rawLongitude * 100) / 100 : null;
    const city = headerValue(request.headers.get('x-vercel-ip-city'));
    const region = headerValue(request.headers.get('x-vercel-ip-country-region'));
    const country = headerValue(request.headers.get('x-vercel-ip-country'));

    const history = previous?.history || [];
    if (history[history.length - 1]?.page !== page) history.push({ page, at: now });

    const record: VisitorRecord = {
      id,
      firstSeen: previous?.firstSeen || now,
      lastSeen: now,
      page,
      city: city || previous?.city || '',
      region: region || previous?.region || '',
      country: country || previous?.country || '',
      latitude: latitude ?? previous?.latitude ?? null,
      longitude: longitude ?? previous?.longitude ?? null,
      history: history.slice(-HISTORY_LIMIT),
    };

    await put(pathname, JSON.stringify(record), {
      access: 'private',
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 0,
    });

    const response = NextResponse.json({ ok: true });
    response.cookies.set(COOKIE, id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 12,
    });
    response.headers.set('Cache-Control', 'no-store');
    return response;
  } catch (error) {
    console.warn('Visitor activity heartbeat failed:', error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false }, { status: 202 });
  }
}
