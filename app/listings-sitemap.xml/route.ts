import { NextResponse } from 'next/server';
import { getListings } from '../lib/listings';
import { listingHref } from '../lib/listing-url';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const SITE = 'https://www.smre.info';
const SMRE_OFFICE = /st\.?\s*mary[’']?s\s+real\s+estate/i;
const POTTAWATOMIE_CITIES = new Set(['st marys', 'saint marys', 'wamego']);

function normalizeCity(value: string) {
  return value.toLowerCase().replace(/[.'’,-]/g, ' ').replace(/\s+/g, ' ').trim();
}
function validTimestamp(value?: string) {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}
function escapeXml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

export async function GET() {
  const listings = await getListings();
  const eligible = listings
    .filter((listing) => listing.StandardStatus === 'Active' || listing.StandardStatus === 'Pending')
    .filter((listing) => Boolean(listing.ListingId && listing.StreetName && listing.City && listing.StateOrProvince === 'KS'))
    .map((listing) => {
      const path = listingHref(listing);
      const url = new URL(path, SITE);
      if (url.origin !== SITE || url.search || url.hash || !path.startsWith('/listings/')) return null;
      return {
        url: url.toString(),
        lastModified: validTimestamp(listing.ModificationTimestamp),
        own: SMRE_OFFICE.test(listing.ListOfficeName || ''),
        local: POTTAWATOMIE_CITIES.has(normalizeCity(listing.City)),
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

  // The shared listing service deduplicates feed records by MLS identity.
  // This pass also collapses address-slug collisions, preferring SMRE-owned
  // records, then St. Marys/Wamego records for local ordering.
  const unique = new Map<string, (typeof eligible)[number]>();
  for (const entry of eligible) {
    const existing = unique.get(entry.url);
    if (!existing || Number(entry.own) > Number(existing.own) ||
      (entry.own === existing.own && Number(entry.local) > Number(existing.local))) {
      unique.set(entry.url, entry);
    }
  }
  const entries = [...unique.values()].sort((a, b) =>
    Number(b.own) - Number(a.own) || Number(b.local) - Number(a.local) || a.url.localeCompare(b.url)
  );
  const body = entries.map(({ url, lastModified }) =>
    '  <url><loc>' + escapeXml(url) + '</loc>' +
    (lastModified ? '<lastmod>' + escapeXml(lastModified) + '</lastmod>' : '') + '</url>'
  ).join('\n');
  return new NextResponse('<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + body + '\n</urlset>\n', {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60',
      },
    });
}
