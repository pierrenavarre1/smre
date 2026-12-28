import { NextResponse } from 'next/server';
import { getListings } from '../../../lib/listings';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const SHAWNEE_CITIES = new Set(['topeka', 'auburn', 'rossville', 'silver lake']);
const normalize = (value: string) => value.toLowerCase().replace(/[.'’,-]/g, ' ').replace(/\s+/g, ' ').trim();

export async function GET() {
  if (process.env.VERCEL_ENV !== 'preview') {
    return new NextResponse(null, { status: 404 });
  }

  const listings = await getListings();
  const candidates = listings
    .filter((listing) => SHAWNEE_CITIES.has(normalize(listing.City)))
    .filter((listing) => listing.StandardStatus === 'Active' || listing.StandardStatus === 'Pending')
    .filter((listing) => Number.isFinite(listing.ListPrice) && listing.ListPrice > 0 && listing.ListPrice <= 10000)
    .map((listing) => ({
      city: listing.City,
      propertyType: listing.PropertyType,
      propertySubType: listing.PropertySubType,
      listingId: listing.ListingId,
      mlsNumber: listing.MLSNumber,
      price: listing.ListPrice,
      status: listing.StandardStatus,
      street: [listing.StreetNumber, listing.StreetName].filter(Boolean).join(' '),
      lotSizeAcres: listing.LotSizeAcres,
      lotSizeSqFt: listing.LotSizeSqFt,
      livingArea: listing.LivingArea,
      publicRemarks: listing.PublicRemarks,
      listingDate: listing.ListingDate,
      modificationTimestamp: listing.ModificationTimestamp,
      source: listing.MlsSource,
    }));

  return NextResponse.json({ count: candidates.length, candidates }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
