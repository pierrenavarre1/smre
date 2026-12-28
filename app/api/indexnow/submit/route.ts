import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const maxDuration = 60;

const HOST = 'www.smre.info';
const ORIGIN = 'https://' + HOST;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS = 100_000;
const BATCH_SIZE = 10_000;
const MAX_RETRIES = 3;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function isCanonicalProductionUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.origin === ORIGIN && url.protocol === 'https:' && !url.search && !url.hash &&
      url.pathname.startsWith('/') && url.pathname !== '/' && url.toString() === value;
  } catch { return false; }
}

export async function POST(request: NextRequest) {
  const secret = process.env.INDEXNOW_TRIGGER_SECRET;
  if (!secret || request.headers.get('authorization') !== 'Bearer ' + secret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  if (process.env.VERCEL_ENV !== 'production') {
    return NextResponse.json({ error: 'IndexNow submissions are Production-only.' }, { status: 403 });
  }
  if (process.env.INDEXNOW_ENABLED !== 'true') {
    return NextResponse.json({ error: 'IndexNow is disabled.' }, { status: 503 });
  }
  const key = process.env.INDEXNOW_KEY;
  if (!key) return NextResponse.json({ error: 'INDEXNOW_KEY is not configured.' }, { status: 503 });

  let payload: { changedUrls?: unknown };
  try { payload = await request.json(); }
  catch { return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 }); }
  if (!Array.isArray(payload.changedUrls) || payload.changedUrls.length === 0 || payload.changedUrls.length > MAX_URLS) {
    return NextResponse.json({ error: 'Provide 1 to 100,000 changedUrls.' }, { status: 400 });
  }
  const urls = [...new Set(payload.changedUrls)];
  if (urls.some((url) => !isCanonicalProductionUrl(url))) {
    return NextResponse.json({ error: 'Every URL must be a canonical https://www.smre.info URL without query or fragment.' }, { status: 422 });
  }

  const batches: string[][] = [];
  for (let i = 0; i < urls.length; i += BATCH_SIZE) batches.push(urls.slice(i, i + BATCH_SIZE));
  let submitted = 0;
  for (const [batchIndex, batch] of batches.entries()) {
    const body = JSON.stringify({
      host: HOST, key, keyLocation: ORIGIN + '/api/indexnow/key', urlList: batch,
    });
    let accepted = false;
    let lastStatus = 0;
    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
      try {
        const response = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json; charset=utf-8' },
          body,
          signal: AbortSignal.timeout(15_000),
        });
        lastStatus = response.status;
        console.info('IndexNow submission response', {
          status: response.status, count: batch.length, batch: batchIndex + 1, batches: batches.length, attempt,
        });
        if (response.status === 200 || response.status === 202) { accepted = true; break; }
        if (response.status !== 429 || attempt === MAX_RETRIES) break;
        const retryAfter = Number(response.headers.get('retry-after'));
        await sleep(Number.isFinite(retryAfter) && retryAfter > 0
          ? Math.min(retryAfter * 1000, 20_000)
          : Math.min(1000 * 2 ** attempt, 20_000));
      } catch (error) {
        console.error('IndexNow submission request failed', {
          batch: batchIndex + 1, attempt,
          message: error instanceof Error ? error.message : 'Unknown error',
        });
        if (attempt === MAX_RETRIES) {
          return NextResponse.json({ error: 'IndexNow request failed after retries.', submitted }, { status: 502 });
        }
        await sleep(Math.min(1000 * 2 ** attempt, 20_000));
      }
    }
    if (!accepted) {
      return NextResponse.json({
        error: 'IndexNow provider rejected the batch.',
        providerStatus: lastStatus,
        submitted,
        failedBatch: batchIndex + 1,
      }, { status: lastStatus === 403 ? 403 : lastStatus === 422 ? 422 : lastStatus === 429 ? 429 : 502 });
    }
    submitted += batch.length;
  }
  return NextResponse.json({ submitted, batches: batches.length, status: 'accepted' });
}
