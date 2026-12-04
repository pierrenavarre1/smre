import { NextRequest, NextResponse } from 'next/server';
import { get, put } from '@vercel/blob';

export const dynamic = 'force-dynamic';

const PREFIX = 'admin-live-activity/';
const HISTORY_LIMIT = 30;
type Visit = { page: string; at: string };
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
  history: Visit[];
};

function safeHeader(value: string | null) {
  if (!value) return '';
  try { return decodeURIComponent(value).slice(0, 100); }
  catch { return value.slice(0, 100); }
}

export async function POST(request: NextRequest) {
  try {
    const id = request.headers.get('x-smre-visitor-id') || '';
    if (!/^[a-f0-9-]{36}$/i.test(id)) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const body = await request.json().catch(() => ({}));
    const page = typeof body.page === 'string' && body.page.startsWith('/')
      ? body.page.split('?')[0].slice(0, 180)
      : '/';
    const pathname = PREFIX + id + '.json';

    const stored = await get(pathname, { access: 'private', useCache: false }).catch(() => null);
    let previous: VisitorRecord | null = null;
    if (stored?.statusCode === 200 && stored.stream) {
      try { previous = JSON.parse(await new Response(stored.stream).text()) as VisitorRecord; } catch {}
    }

    const now = new Date().toISOString();
    const rawLat = Number(request.headers.get('x-vercel-ip-latitude'));
    const rawLon = Number(request.headers.get('x-vercel-ip-longitude'));
    const latitude = Number.isFinite(rawLat) && Math.abs(rawLat) <= 90 ? Math.round(rawLat * 100) / 100 : null;
    const longitude = Number.isFinite(rawLon) && Math.abs(rawLon) <= 180 ? Math.round(rawLon * 100) / 100 : null;
    const city = safeHeader(request.headers.get('x-vercel-ip-city'));
    const region = safeHeader(request.headers.get('x-vercel-ip-country-region'));
    const country = safeHeader(request.headers.get('x-vercel-ip-country'));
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

    return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.warn('SMRE visitor activity write failed:', error instanceof Error ? error.message : error);
    return NextResponse.json({ ok: false }, { status: 202 });
  }
}
