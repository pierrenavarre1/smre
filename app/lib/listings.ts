import { unstable_cache } from 'next/cache';
import { mockProperties, getMockProperty, isLeaseListingRemarks, type RESOProperty } from './mock-properties';
import { readMLSCache, readMLSSummaryCache, readMLSCacheWithHealth } from './mls-store';
import { listingAddressSlug } from './listing-url';
import { dedupeListings } from './mlsgrid';

function toListingSummary(listing: RESOProperty): RESOProperty {
  return {
    ListingId: listing.ListingId,
    ListingKey: listing.ListingKey,
    StandardStatus: listing.StandardStatus,
    ListPrice: listing.ListPrice,
    LeaseListing: listing.LeaseListing ?? isLeaseListingRemarks(listing.PublicRemarks),
    BedroomsTotal: listing.BedroomsTotal,
    BathroomsTotalInteger: listing.BathroomsTotalInteger,
    BathroomsFull: listing.BathroomsFull,
    BathroomsHalf: listing.BathroomsHalf,
    PropertyType: listing.PropertyType,
    PropertySubType: listing.PropertySubType,
    StreetNumber: listing.StreetNumber,
    StreetName: listing.StreetName,
    City: listing.City,
    StateOrProvince: listing.StateOrProvince,
    PostalCode: listing.PostalCode,
    LivingArea: listing.LivingArea,
    LotSizeAcres: listing.LotSizeAcres,
    LotSizeSqFt: listing.LotSizeSqFt,
    YearBuilt: listing.YearBuilt,
    PublicRemarks: '',
    Media: listing.Media,
    ListAgentFullName: listing.ListAgentFullName,
    ListAgentMlsId: listing.ListAgentMlsId,
    ListAgentEmail: listing.ListAgentEmail,
    ListAgentDirectPhone: listing.ListAgentDirectPhone,
    ListOfficeName: listing.ListOfficeName,
    ListOfficeEmail: listing.ListOfficeEmail,
    ListOfficePhone: listing.ListOfficePhone,
    MlsSource: listing.MlsSource,
    Latitude: listing.Latitude,
    Longitude: listing.Longitude,
    ListingDate: listing.ListingDate,
    ModificationTimestamp: listing.ModificationTimestamp,
    MLSNumber: listing.MLSNumber,
  };
}

async function getListingsUncached(): Promise<RESOProperty[]> {
  const listings = dedupeListings(await readMLSSummaryCache());
  // Listing-index requests must never fan out to MLS Grid for one media request
  // per listing. Use the persisted preview cache so the page stays fast and the
  // API subscription is not throttled by ordinary browsing.
  if (listings.length) return listings.map(listing => toListingSummary({
    ...listing,
    Media: listing.Media.slice(0, 1)
  }));

  // Never fan out to MLS Grid from public page requests. If the persisted
  // listing cache is unavailable, fail closed rather than risk subscription throttling.
  return process.env.NODE_ENV === 'development' ? mockProperties : [];
}

// Cache the completed, lightweight listing index. The UI still receives the same
// data, but normal navigation no longer re-reads Blob storage and rebuilds the
// entire listing set on every request.
const getListingsCached = unstable_cache(
  getListingsUncached,
  ['smre-listings-index'],
  { revalidate: 60 }
);

export async function getListings(): Promise<RESOProperty[]> {
  return getListingsCached();
}

async function getListingUncached(id: string): Promise<RESOProperty | undefined> {
  const decodedId = decodeURIComponent(id);
  const listings = dedupeListings(await readMLSCache());
  const listing = listings.find(p => p.ListingId === decodedId || p.ListingKey === decodedId || listingAddressSlug(p) === decodedId);
  if (listing) return listing;
  return process.env.NODE_ENV === 'development' ? getMockProperty(decodedId) : undefined;
}

/**
 * Legacy URL resolution must distinguish a genuinely absent listing from an
 * unavailable MLS cache. It reads the persisted source directly, so a stale
 * negative application-cache entry cannot trigger a permanent redirect.
 */
export async function getLegacyListingLookup(id: string): Promise<{ listing?: RESOProperty; cacheHealthy: boolean }> {
  const decodedId = decodeURIComponent(id);
  const { listings, healthy } = await readMLSCacheWithHealth();
  if (!healthy) return { cacheHealthy: false };
  const listing = dedupeListings(listings).find(p =>
    p.ListingId === decodedId ||
    p.ListingKey === decodedId ||
    listingAddressSlug(p) === decodedId
  );
  return { listing, cacheHealthy: true };
}

export async function getListing(id: string): Promise<RESOProperty | undefined> {
  const decodedId = decodeURIComponent(id);
  const cached = unstable_cache(
    () => getListingUncached(decodedId),
    ['smre-listing-detail-v6', decodedId],
    { revalidate: 300 }
  );
  return cached();
}

// Metadata crawlers must read the persisted listing cache only. They must never
// initiate a live MLS Grid request just because Facebook or another bot visits.
export async function getListingForMetadata(id: string): Promise<RESOProperty | undefined> {
  const decodedId = decodeURIComponent(id);
  const listings = dedupeListings(await readMLSCache());
  return listings.find(p => p.ListingId === decodedId || p.ListingKey === decodedId || listingAddressSlug(p) === decodedId);
}

export type ListingFilters = { minPrice?:number; maxPrice?:number; beds?:number; propertyType?:string; source?:string; status?:string; sort?:string; };

const localCities = new Set(['st marys', 'saint marys', 'wamego']);

function normalizeCity(value: string) {
  return value.toLowerCase().replace(/[.'’,-]/g, ' ').replace(/\s+/g, ' ').trim();
}

function listingTimestamp(p: Pick<RESOProperty, 'ListingDate' | 'ModificationTimestamp'>) {
  const listingTime = p.ListingDate ? Date.parse(p.ListingDate) : NaN;
  if (Number.isFinite(listingTime)) return listingTime;
  const modificationTime = p.ModificationTimestamp ? Date.parse(p.ModificationTimestamp) : NaN;
  return Number.isFinite(modificationTime) ? modificationTime : 0;
}

function isSMRE(p: Pick<RESOProperty, 'ListOfficeName'>) {
  return /st\.?\s*mary['’]?s\s*real\s*estate/i.test(p.ListOfficeName || '');
}

export function compareListingPriority(a: Pick<RESOProperty, 'ListOfficeName' | 'City' | 'ListingDate' | 'ModificationTimestamp'>, b: Pick<RESOProperty, 'ListOfficeName' | 'City' | 'ListingDate' | 'ModificationTimestamp'>) {
  const aSMRE = isSMRE(a);
  const bSMRE = isSMRE(b);
  if (aSMRE !== bSMRE) return aSMRE ? -1 : 1;

  const aLocal = localCities.has(normalizeCity(a.City));
  const bLocal = localCities.has(normalizeCity(b.City));
  if (aLocal !== bLocal) return aLocal ? -1 : 1;

  return listingTimestamp(b) - listingTimestamp(a);
}

export function sortListingsByPriority(items: RESOProperty[]) {
  return [...items].sort(compareListingPriority);
}

export function filterListings(items: RESOProperty[], f: ListingFilters){
  const out=items.filter(p=>(!f.minPrice||p.ListPrice>=f.minPrice)&&(!f.maxPrice||p.ListPrice<=f.maxPrice)&&(!f.beds||p.BedroomsTotal>=f.beds)&&(!f.propertyType||p.PropertyType===f.propertyType)&&(!f.source||p.MlsSource===f.source)&&(!f.status||p.StandardStatus===f.status));
  return out.sort((a,b)=>f.sort==='price-asc'?a.ListPrice-b.ListPrice:f.sort==='price-desc'?b.ListPrice-a.ListPrice:compareListingPriority(a,b));
}
