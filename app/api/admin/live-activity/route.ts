import { NextResponse } from 'next/server';
import { del, get, list } from '@vercel/blob';
import { isAdmin } from '../../../lib/admin-auth';

export const dynamic = 'force-dynamic';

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
  history: { page: string; at: string }[];
};

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const { blobs } = await list({ prefix: 'admin-live-activity/', limit: 500 });
    const now = Date.now();
    const fresh = blobs
      .filter(blob => now - new Date(blob.uploadedAt).getTime() <= 24 * 60 * 60_000)
      .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
      .slice(0, 200);

    const loaded = await Promise.all(fresh.map(async blob => {
      try {
        const result = await get(blob.pathname, { access: 'private', useCache: false });
        if (!result || result.statusCode !== 200 || !result.stream) return null;
        return JSON.parse(await new Response(result.stream).text()) as VisitorRecord;
      } catch { return null; }
    }));

    const records = loaded.filter((r): r is VisitorRecord =>
      Boolean(r && r.id && Number.isFinite(Date.parse(r.lastSeen))));
    const active = records.filter(r => now - Date.parse(r.lastSeen) <= 5 * 60_000);
    const recent = records.flatMap(r => (r.history || [])
      .filter(item => now - Date.parse(item.at) <= 60 * 60_000)
      .map(item => ({ page: item.page, at: item.at, city: r.city, region: r.region, country: r.country })))
      .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
      .slice(0, 30);

    const stale = blobs.filter(blob => now - new Date(blob.uploadedAt).getTime() > 24 * 60 * 60_000).slice(0, 100);
    if (stale.length) void del(stale.map(blob => blob.pathname)).catch(() => {});

    return NextResponse.json({
      activeCount: active.length,
      active: active.map(({ id, firstSeen, lastSeen, page, city, region, country, latitude, longitude }) =>
        ({ id, firstSeen, lastSeen, page, city, region, country, latitude, longitude })),
      recent,
      updatedAt: new Date().toISOString(),
      activeWindowMinutes: 5,
      locationMethod: 'Approximate IP-derived network location',
    }, { headers: { 'Cache-Control': 'private, no-store' } });
  } catch (error) {
    console.error('Live visitor activity unavailable:', error);
    return NextResponse.json({ error: 'Unable to load live visitor activity.' }, { status: 503 });
  }
}
