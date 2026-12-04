import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { get, put } from '@vercel/blob';

export const dynamic = 'force-dynamic';

const COOKIE = 'smre_live_visitor';
const PREFIX = 'live-activity/';
const HISTORY_LIMIT = 8;

type ActivityRecord = {
  id: string;
  firstSeen: string;
  lastSeen: string;
  page: string;
  city: string;
  region: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
  history: { page: string; at: string }[];
};

function safeHeader(value: string | null) {
  if (!value) return '';
  try { return decodeURIComponent(value).slice(0, 100); }
  catch { return value.slice(0, 100); }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const page = typeof body.page === 'string' && body.page.startsWith('/')
      ? body.page.split('?')[0].slice(0, 200)
      : '/';
    const id = request.cookies.get(COOKIE)?.value || randomUUID();
    if (!/^[a-f0-9-]{36}$/i.test(id)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const pathname = PREFIX + id + '.json';
    const existingBlob = await get(pathname, { access: 'private', useCache: false }).catch(() => null);
    let existing: ActivityRecord | null = null;
    if (existingBlob?.statusCode === 200 && existingBlob.stream) {
      try { existing = JSON.parse(await new Response(existingBlob.stream).text()) as ActivityRecord; } catch {}
    }

    const now = new Date().toISOString();
    const latitudeHeader = request.headers.get('x-vercel-ip-latitude');
    const longitudeHeader = request.headers.get('x-vercel-ip-longitude');
    const rawLat = latitudeHeader ? Number(latitudeHeader) : NaN;
    const rawLon = longitudeHeader ? Number(longitudeHeader) : NaN;
    // Round network-derived coordinates to two decimals (roughly 1 km).
    const latitude = Number.isFinite(rawLat) && Math.abs(rawLat) <= 90 ? Math.round(rawLat * 100) / 100 : null;
    const longitude = Number.isFinite(rawLon) && Math.abs(rawLon) <= 180 ? Math.round(rawLon * 100) / 100 : null;
    const city = safeHeader(request.headers.get('x-vercel-ip-city'));
    const region = safeHeader(request.headers.get('x-vercel-ip-country-region'));
    const country = safeHeader(request.headers.get('x-vercel-ip-country'));

    const history = existing?.history || [];
    const lastHistory = history[history.length - 1];
    if (!lastHistory || lastHistory.page !== page) history.push({ page, at: now });
    const record: ActivityRecord = {
      id,
      firstSeen: existing?.firstSeen || now,
      lastSeen: now,
      page,
      city: city || existing?.city || '',
      region: region || existing?.region || '',
      country: country || existing?.country || '',
      latitude: latitude ?? existing?.latitude ?? null,
      longitude: longitude ?? existing?.longitude ?? null,
      history: history.slice(-HISTORY_LIMIT),
    };

    await put(pathname, JSON.stringify(record), {
      access: 'private',
      allowOverwrite: true,
      contentType: 'application/json',
      cacheControlMaxAge: 60,
      ttlDays: 1,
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
    console.warn('Visitor activity heartbeat unavailable:', error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false }, { status: 202 });
  }
}
