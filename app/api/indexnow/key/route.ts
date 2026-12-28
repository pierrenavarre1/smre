import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  if (process.env.VERCEL_ENV !== 'production') return new NextResponse('Not found', { status: 404 });
  const key = process.env.INDEXNOW_KEY;
  if (!key) return new NextResponse('Not found', { status: 404 });
  return new NextResponse(key, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
