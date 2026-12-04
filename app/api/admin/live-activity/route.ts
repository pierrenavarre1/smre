import { NextResponse } from 'next/server';
import { del, get, list } from '@vercel/blob';
import { isAdmin } from '../../../../lib/admin-auth';

export const dynamic = 'force-dynamic';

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

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const { blobs } = await list({ prefix: 'live-activity/', limit: 1000 });
    const sorted = [...blobs].sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());
    const newest = sorted.slice(0, 150);
    const records = await Promise.all(newest.map(async blob => {
      try {
        const result = await get(blob.pathname, { access: 'private', useCache: false });
        if (!result || result.statusCode !== 200 || !result.stream) return null;
        return JSON.parse(await new Response(result.stream).text()) as ActivityRecord;
      } catch { return null; }
    }));
    const now = Date.now();
    const valid = records.filter((record): record is ActivityRecord => Boolean(record && record.id && Number.isFinite(Date.parse(record.lastSeen))));
    const active = valid.filter(record => now - Date.parse(record.lastSeen) <= 90_000);
    const recent = valid.flatMap(record => (record.history || [])
      .filter(event => now - Date.parse(event.at) <= 60 * 60_000)
      .map(event => ({
        page: event.page,
        at: event.at,
        city: record.city,
        region: record.region,
        country: record.country,
      })))
      .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
      .slice(0, 30);

    // Expired session records are removed after 24 hours; no raw IP address is stored.
    const stale = sorted.filter(blob => now - new Date(blob.uploadedAt).getTime() > 24 * 60 * 60_000).slice(0, 100);
    if (stale.length) void del(stale.map(blob => blob.pathname)).catch(() => {});

    return NextResponse.json({
      activeCount: active.length,
      active: active.map(({ id, firstSeen, lastSeen, page, city, region, country, latitude, longitude }) => ({
        id, firstSeen, lastSeen, page, city, region, country, latitude, longitude,
      })),
      recent,
      updatedAt: new Date().toISOString(),
      locationMethod: 'Vercel IP geolocation, approximate',
    }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) {
    console.error('Live visitor activity unavailable:', error);
    return NextResponse.json({ error: 'Unable to load live visitor activity.' }, { status: 503 });
  }
}
