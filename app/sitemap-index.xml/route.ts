import sitemap from '../sitemap';

export const dynamic = 'force-static';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const entries = sitemap();
  const urls = entries
    .map(({ url, lastModified }) => {
      const lastmod = lastModified
        ? '<lastmod>' + escapeXml(lastModified instanceof Date ? lastModified.toISOString() : lastModified) + '</lastmod>'
        : '';

      return '  <url><loc>' + escapeXml(url) + '</loc>' + lastmod + '</url>';
    })
    .join('\\n');

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\\n' +
    urls + '\\n</urlset>\\n';

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
