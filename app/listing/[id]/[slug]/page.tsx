import { permanentRedirect } from 'next/navigation';
import { getListing } from '../../../lib/listings';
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
  const listing = await getListing(id);
  if (!listing || listing.StandardStatus !== 'Active') permanentRedirect(inactiveDestination(slug));
  return ListingDetail({ params: Promise.resolve({ id }) });
}
