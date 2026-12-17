import { notFound, permanentRedirect } from 'next/navigation';
import { getLegacyListingLookup } from '../../lib/listings';
import ListingDetail from '../../listings/[id]/page';

export { generateMetadata } from '../../listings/[id]/page';

export default async function LegacyListingById({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { listing, cacheHealthy } = await getLegacyListingLookup(id);

  // Status is not a reason to redirect: Pending, Active, and other cached
  // statuses all remain viewable through their legacy URL.
  if (listing) return ListingDetail({ params: Promise.resolve({ id }) });

  // A cache outage or malformed cache must never create a permanent redirect.
  if (!cacheHealthy) notFound();
  permanentRedirect('/listings');
}
