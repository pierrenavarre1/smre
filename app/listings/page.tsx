import { getListings } from '../lib/listings';
import { ListingsExplorer } from '../components/ListingsExplorer';
import { MLSDisclosure } from '../components/MLSDisclosure';
import { listingHref } from '../lib/listing-url';
import type { Metadata } from 'next';

const SITE = 'https://www.smre.info';
const towns = ['St. Marys', 'Wamego', 'Rossville', 'Silver Lake', 'Manhattan', 'Topeka'] as const;
type Town = typeof towns[number];
function resolveTown(value?: string): Town | undefined {
  if (!value) return undefined;
  const normalized = value.toLowerCase().replace(/[.'’,-]/g, ' ').replace(/\s+/g, ' ').trim();
  return towns.find((town) => town.toLowerCase().replace(/[.'’,-]/g, ' ').replace(/\s+/g, ' ').trim() === normalized);
}
function cityDescription(town: Town) {
  return `Explore homes, land and acreage for sale in ${town}, Kansas. Browse local property listings and get practical real estate guidance from St. Mary's Real Estate.`;
}
export async function generateMetadata({ searchParams }: { searchParams: Promise<{ city?: string }> }): Promise<Metadata> {
  const { city } = await searchParams;
  const town = resolveTown(city);
  if (!town) return {
    title: "Homes & Land for Sale in St. Marys, Wamego & Pottawatomie County, KS | St. Mary's Real Estate",
    description: "Explore homes, land and acreage for sale in St. Marys, Wamego, Rossville, Silver Lake and nearby Northeast Kansas communities. Browse local listings with St. Mary's Real Estate.",
    alternates: { canonical: `${SITE}/listings` },
  };
  return {
    title: `Homes for Sale in ${town}, KS | St. Mary's Real Estate`,
    description: cityDescription(town),
    alternates: { canonical: `${SITE}/listings?city=${encodeURIComponent(town)}` },
  };
}
export const dynamic = 'force-dynamic';
export const revalidate = 60;

export default async function Listings({ searchParams }: { searchParams: Promise<{ city?: string }> }) {
  const { city } = await searchParams;
  const town = resolveTown(city);
  const allListings = await getListings();
  const listings = town
    ? allListings.filter((p) => {
        const listingCity = p.City.toLowerCase().replace(/[.'’,-]/g, ' ').replace(/\s+/g, ' ').trim();
        const requested = town.toLowerCase().replace(/[.'’,-]/g, ' ').replace(/\s+/g, ' ').trim();
        return town === 'St. Marys'
          ? listingCity === 'st marys' || listingCity === 'saint marys'
          : listingCity === requested;
      })
    : allListings;

  // The explorer only needs one MLS-selected preview image per card/map marker.
  // The individual listing page reads the full media set independently.
  const items = listings.slice(0, 24).map((p) => {
    const preview = p.Media.find((photo) => photo.PreferredPhoto) || p.Media[0];
    return {
      ListingId: p.ListingId,
      StandardStatus: p.StandardStatus,
      ListPrice: p.ListPrice,
      BedroomsTotal: p.BedroomsTotal,
      BathroomsTotalInteger: p.BathroomsTotalInteger,
      BathroomsFull: p.BathroomsFull,
      BathroomsHalf: p.BathroomsHalf,
      PropertyType: p.PropertyType,
      StreetNumber: p.StreetNumber,
      StreetName: p.StreetName,
      City: p.City,
      StateOrProvince: p.StateOrProvince,
      PostalCode: p.PostalCode,
      LivingArea: p.LivingArea,
      LotSizeAcres: p.LotSizeAcres,
      LotSizeSqFt: p.LotSizeSqFt,
      Media: preview ? [preview] : [],
      ListOfficeName: p.ListOfficeName,
      MlsSource: p.MlsSource,
      Latitude: p.Latitude,
      Longitude: p.Longitude,
      ListingDate: p.ListingDate,
      ModificationTimestamp: p.ModificationTimestamp,
    };
  });

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: town ? `Homes for Sale in ${town}, KS` : 'Homes & Land for Sale in St. Marys, Wamego & Pottawatomie County, KS',
    url: town ? `${SITE}/listings?city=${encodeURIComponent(town)}` : `${SITE}/listings`,
    mainEntity: {
      '@type': 'ItemList',
      itemListOrder: 'https://schema.org/ItemListOrderDescending',
      numberOfItems: listings.length,
      itemListElement: listings.slice(0, 24).map((p, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE}${listingHref(p)}`,
        name: [p.StreetNumber, p.StreetName, p.City, p.StateOrProvince].filter(Boolean).join(' '),
      })),
    },
  };

  return (
    <section className="section container listings-page">\n      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <div className="page-intro">
        <p className="eyebrow">PROPERTY SEARCH</p>
        <h1>Find a property.</h1>
      </div>
      <ListingsExplorer items={items} />
      <MLSDisclosure />
    </section>
  );
}
