import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedBlog } from '@lib/collections';
import { siteConfig } from '@config/site';
import { withBase } from '@lib/urls';

export async function GET(context: APIContext) {
  const posts = await getPublishedBlog();
  return rss({
    title: `${siteConfig.brand.name} — Blog`,
    description: 'Ideas, explainers, and perspectives by Prasanna Dasari.',
    site: context.site || siteConfig.siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.publicationDate,
      description: post.data.description,
      link: withBase(`/blog/${post.id}/`),
      categories: [post.data.category, ...post.data.tags],
    })),
  });
}
