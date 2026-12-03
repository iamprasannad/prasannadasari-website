import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedArticles } from '@lib/collections';
import { siteConfig } from '@config/site';

export async function GET(context: APIContext) {
  const articles = await getPublishedArticles();
  return rss({
    title: `${siteConfig.brand.name} — Articles`,
    description: siteConfig.seo.defaultDescription,
    site: context.site || siteConfig.siteUrl,
    items: articles.map((article) => ({
      title: article.data.title,
      pubDate: article.data.publicationDate,
      description: article.data.description,
      link: `/articles/${article.id}/`,
      categories: [article.data.category, ...article.data.tags],
    })),
  });
}
