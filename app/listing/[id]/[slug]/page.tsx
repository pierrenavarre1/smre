import { notFound, permanentRedirect } from 'next/navigation';
import { getLegacyListingLookup } from '../../../lib/listings';
import ListingDetail from '../../../listings/[id]/page';

const townRoutes = [
  ['st-marys', 'St. Marys'], ['st-marys-ks', 'St. Marys'],
  ['wamego', 'Wamego'], ['rossville', 'Rossville'],
  ['silver-lake', 'Silver Lake'], ['manhattan', 'Manhattan'], ['topeka', 'Topeka'],
] as const;

function inactiveDestination(slug?: string) {
  const normalized = (slug || '').toLowerCase();
  const match = townRoutes.find(([needle]) => normalized.includes(needle));
  return match ? `/listings?city=${encodeURIComponent(match[1])}` : '/listings';
}

export { generateMetadata } from '../../../listings/[id]/page';

export default async function LegacyListingByIdAndSlug({ params }: { params: Promise<{ id: string; slug: string }> }) {
  const { id, slug } = await params;
  const { listing, cacheHealthy } = await getLegacyListingLookup(id);

  // Any listing present in the authoritative cache remains accessible,
  // including Pending and other non-Active statuses.
  if (listing) return ListingDetail({ params: Promise.resolve({ id }) });

  // Only redirect a confirmed cache miss. If Blob is unavailable, return a
  // temporary not-found response instead of caching a permanent redirect.
  if (!cacheHealthy) notFound();
  permanentRedirect(inactiveDestination(slug));
}
