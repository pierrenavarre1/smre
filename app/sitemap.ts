import type { MetadataRoute } from 'next';
import { blogArticles } from './lib/blog';
import { guides } from './lib/guides';

const base = 'https://www.smre.info';

// Keep the public top-level pages explicit. Detail pages are sourced from
// the same content registries used by their respective page routes so new
// published articles are discoverable without maintaining a second slug list.
const paths = [
  '/',
  '/about',
  '/agents',
  '/listings',
  '/listings?type=Land',
  ...['St. Marys', 'Wamego', 'Rossville', 'Silver Lake', 'Manhattan', 'Topeka'].map((city) => `/listings?city=${encodeURIComponent(city)}`),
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
  ...guides
    .filter((guide) => !guide.draft)
    .map((guide) => `/guides/${guide.slug}`),
  ...blogArticles.map((article) => `/real-estate-blog/${article.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...new Set(paths)].map((path) => ({
    url: `${base}${path}`,
  }));
}
