import { get, put } from '@vercel/blob';
import type { RESOProperty } from './mock-properties';

const LISTINGS_PATH = 'mls/listings.json';
const LISTINGS_SUMMARY_PATH = 'mls/listings-summary.json';

let memoryCache: { listings: RESOProperty[]; expiresAt: number } | null = null;
let memorySummaryCache: { listings: RESOProperty[]; expiresAt: number } | null = null;
const MEMORY_CACHE_MS = 60_000;
let blobUnavailableUntil = 0;

async function readBlob(pathname: string): Promise<RESOProperty[]> {
  if (Date.now() < blobUnavailableUntil) return [];
  try {
    const result = await get(pathname, { access: 'private', useCache: true });
    if (!result || result.statusCode !== 200 || !result.stream) return [];
    const text = await new Response(result.stream).text();
    const parsed = JSON.parse(text);
    return Array.isArray(parsed?.listings) ? parsed.listings : [];
  } catch {
    // Blob may be temporarily unavailable or suspended. Do not let that
    // prevent the site from rendering; avoid retrying it on every page read.
    blobUnavailableUntil = Date.now() + 5 * 60_000;
    return [];
  }
}

export async function readMLSCache(): Promise<RESOProperty[]> {
  if (memoryCache && memoryCache.expiresAt > Date.now()) return memoryCache.listings;
  const listings = await readBlob(LISTINGS_PATH);
  memoryCache = { listings, expiresAt: Date.now() + MEMORY_CACHE_MS };
  return listings;
}

export async function readMLSSummaryCache(): Promise<RESOProperty[]> {
  if (memorySummaryCache && memorySummaryCache.expiresAt > Date.now()) return memorySummaryCache.listings;
  let listings = await readBlob(LISTINGS_SUMMARY_PATH);
  if (!listings.length && Date.now() >= blobUnavailableUntil) {
    const fullListings = await readBlob(LISTINGS_PATH);
    if (fullListings.length) {
      listings = fullListings.map((listing) => ({
        ...listing,
        Media: listing.Media?.length ? [listing.Media.find(photo => photo.PreferredPhoto) || listing.Media[0]] : []
      }));
      void put(LISTINGS_SUMMARY_PATH, JSON.stringify({ updatedAt: new Date().toISOString(), listings }), {
        access: 'private',
        allowOverwrite: true,
        cacheControlMaxAge: 300,
        contentType: 'application/json'
      }).catch(() => {});
    }
  }
  memorySummaryCache = { listings, expiresAt: Date.now() + MEMORY_CACHE_MS };
  return listings;
}

export async function readMLSCacheUpdatedAt(): Promise<string | null> {
  try {
    const result = await get(LISTINGS_SUMMARY_PATH, { access: 'private', useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const parsed = JSON.parse(await new Response(result.stream).text());
    return typeof parsed?.updatedAt === 'string' ? parsed.updatedAt : null;
  } catch {
    return null;
  }
}

export async function writeMLSCache(listings: RESOProperty[]) {
  memoryCache = { listings, expiresAt: Date.now() + MEMORY_CACHE_MS };
  const summary = listings.map((listing) => ({
    ...listing,
    // Keep only the MLS-selected preview photo in the lightweight cache. This
    // avoids a fresh MLS API media request when the listings page is rendered.
    Media: listing.Media?.length ? [listing.Media.find(photo => photo.PreferredPhoto) || listing.Media[0]] : []
  }));
  memorySummaryCache = { listings: summary, expiresAt: Date.now() + MEMORY_CACHE_MS };

  await Promise.all([
    put(LISTINGS_PATH, JSON.stringify({ updatedAt: new Date().toISOString(), listings }), {
      access: 'private', allowOverwrite: true, cacheControlMaxAge: 300, contentType: 'application/json'
    }),
    put(LISTINGS_SUMMARY_PATH, JSON.stringify({ updatedAt: new Date().toISOString(), listings: summary }), {
      access: 'private', allowOverwrite: true, cacheControlMaxAge: 300, contentType: 'application/json'
    })
  ]);
}


/**
 * Read the authoritative persisted MLS cache without the in-memory fallback.
 * A missing/invalid/unavailable Blob is not proof that a listing is inactive
 * or deleted, so callers must not issue permanent redirects in that case.
 */
export async function readMLSCacheWithHealth(): Promise<{ listings: RESOProperty[]; healthy: boolean }> {
  try {
    const result = await get(LISTINGS_PATH, { access: 'private', useCache: false });
    if (!result || result.statusCode !== 200 || !result.stream) {
      return { listings: [], healthy: false };
    }
    const text = await new Response(result.stream).text();
    const parsed = JSON.parse(text);
    if (!Array.isArray(parsed?.listings)) return { listings: [], healthy: false };
    return { listings: parsed.listings, healthy: true };
  } catch {
    return { listings: [], healthy: false };
  }
}
