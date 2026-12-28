import type { MetadataRoute } from 'next';
import { agents } from './lib/agents';
import { blogArticles } from './lib/blog';
import { guides } from './lib/guides';

const base = 'https://www.smre.info';

// Content registries provide month-and-year review dates. Keep that precision
// rather than inventing a specific day within the month.
function parseMonthYear(value: string): string | undefined {
  const match = value.trim().match(/^(?:Reviewed\s+)?(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})$/i);
  if (!match) return undefined;

  const months: Record<string, string> = {
    january: '01',
    february: '02',
    march: '03',
    april: '04',
    may: '05',
    june: '06',
    july: '07',
    august: '08',
    september: '09',
    october: '10',
    november: '11',
    december: '12',
  };

  return match[2] + '-' + months[match[1].toLowerCase()];
}

// Keep the public top-level pages explicit. Detail pages are sourced from
// the same content registries used by their respective page routes so new
// published content is discoverable without maintaining duplicate slug lists.
const staticPaths = [
  '/',
  '/about',
  '/agents',
  '/listings',
  '/listings?type=Land',
  ...['St. Marys', 'Wamego', 'Rossville', 'Silver Lake', 'Manhattan', 'Topeka'].map((city) => '/listings?city=' + encodeURIComponent(city)),
  '/valuation',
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
    url: base + path,
    ...(lastModified ? { lastModified } : {}),
  }));
}
