import { escapeXml } from '../lib/xml';

export const dynamic = 'force-static';

const SITE = 'https://www.smre.info';

export async function GET() {
  // This endpoint is a real sitemap index, not a duplicate URL set. Keeping
  // child sitemap locations absolute and canonical also avoids host ambiguity.
  const sitemapLocations = [
    SITE + '/sitemap.xml',
    SITE + '/listings-sitemap.xml',
  ];
  const entries = sitemapLocations
    .map((url) => '  <sitemap><loc>' + escapeXml(url) + '</loc></sitemap>')
    .join('\n');

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    entries + '\n</sitemapindex>\n';

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
