import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  return rss({
    title: 'TownOracle Insights',
    description: 'Plain-language insights on community reporting, environmental crowdsourcing, and AI forecasting for small towns and special districts.',
    site: context.site,
    trailingSlash: false,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      categories: [post.data.tag],
      link: `/learn/${post.id}`,
    })),
    customData: '<language>en-us</language>',
  });
}
