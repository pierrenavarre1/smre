import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: ['/', '/api/indexnow/key'], disallow: ['/admin', '/api/'] },
    sitemap: [
      'https://www.smre.info/sitemap.xml',
      'https://www.smre.info/sitemap-index.xml',
      'https://www.smre.info/listings-sitemap.xml',
    ],
  };
}
