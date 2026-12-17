import { permanentRedirect } from 'next/navigation';
import { getListing } from '../../lib/listings';
import ListingDetail from '../../listings/[id]/page';

export { generateMetadata } from '../../listings/[id]/page';

export default async function LegacyListingById({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = await getListing(id);
  if (!listing || listing.StandardStatus !== 'Active') permanentRedirect('/listings');
  return ListingDetail({ params: Promise.resolve({ id }) });
}
