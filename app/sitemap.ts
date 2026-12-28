import type { MetadataRoute } from 'next';
import { agents } from './lib/agents';
import { blogArticles } from './lib/blog';
import { guides } from './lib/guides';
import { escapeXml } from './lib/xml';

const base = 'https://www.smre.info';

// Blog and guide registries currently provide month/year only. Sitemap lastmod
// requires a complete W3C Datetime, so omit these dates rather than invent a day.
function parseMonthYear(_value: string): undefined {
  return undefined;
}

// Keep the public top-level pages explicit. Detail pages are sourced from
// the same content registries used by their respective page routes so new
// published content is discoverable without maintaining duplicate slug lists.
const towns = ['St. Marys', 'Wamego', 'Rossville', 'Silver Lake', 'Manhattan', 'Topeka'];

const staticPaths = [
  '/',
  '/about',
  '/agents',
  '/listings',
  '/listings?type=Land',
  ...towns.map((city) => '/listings?city=' + encodeURIComponent(city)),
  ...towns.map((city) => '/listings?' + new URLSearchParams({ city, type: 'Land' }).toString()),
  '/valuation',
  '/property-management',
  '/market-data',
  '/contact',
  '/guides',
  '/real-estate-blog',
  '/local-resources',
  '/communities',
  '/testimonials',
  '/communities/st-marys',
  '/communities/wamego',
  '/communities/rossville',
  '/communities/silver-lake',
  '/communities/manhattan',
  '/communities/topeka',
];

const contentEntries = [
  ...guides
    .filter((guide) => !guide.draft)
    .map((guide) => ({
      path: '/guides/' + guide.slug,
      lastModified: parseMonthYear(guide.updated),
    })),
  ...blogArticles.map((article) => ({
    path: '/real-estate-blog/' + article.slug,
    lastModified: parseMonthYear(article.updatedDate),
  })),
];

const agentPaths = agents
  .filter((agent) => !agent.hidden)
  .map((agent) => '/agents/' + agent.slug);

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: Array<{ path: string; lastModified?: string | undefined }> = [
    ...staticPaths.map((path) => ({ path })),
    ...agentPaths.map((path) => ({ path })),
    ...contentEntries,
  ];

  const uniqueEntries = new Map(entries.map((entry) => [entry.path, entry]));

  return [...uniqueEntries.values()].map(({ path, lastModified }) => ({
    // Next's MetadataRoute sitemap serializer writes URL values directly into
    // XML text nodes. Escape here so query-string ampersands remain valid XML.
    url: escapeXml(base + path),
    ...(lastModified ? { lastModified } : {}),
  }));
}
