import { getCollection } from 'astro:content';
import { SITE } from '../lib/site';

const STATIC = [
  '/', '/how-it-works', '/solutions', '/solutions/government', '/solutions/residents', '/solutions/partners',
  '/projects', '/projects/save-our-bay', '/learn', '/about', '/contact', '/privacy', '/responsible-ai',
];

export async function GET() {
  const posts = await getCollection('posts');
  const urls = [
    ...STATIC.map((p) => ({ loc: p })),
    ...posts.map((p) => ({ loc: `/learn/${p.id}`, lastmod: (p.data.updatedDate ?? p.data.pubDate).toISOString().slice(0, 10) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${new URL(u.loc, SITE.url).href.replace(/\/$/, u.loc === '/' ? '/' : '')}</loc>${'lastmod' in u && u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
