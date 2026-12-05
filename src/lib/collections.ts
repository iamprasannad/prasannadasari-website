import { getCollection, type CollectionEntry } from 'astro:content';
import { isPublishedBlogPost } from './blog-publication.mjs';

export async function getPublishedPortfolio(): Promise<CollectionEntry<'portfolio'>[]> {
  const items = await getCollection('portfolio', ({ data }) => data.status === 'published');
  return items.sort((a, b) => Number(b.data.featured) - Number(a.data.featured));
}

export async function getPublishedLibrary(): Promise<CollectionEntry<'library'>[]> {
  const items = await getCollection('library', ({ data }) => data.status === 'published');
  return items.sort(
    (a, b) => b.data.publicationDate.getTime() - a.data.publicationDate.getTime()
  );
}

export async function getPublishedBooks(): Promise<CollectionEntry<'books'>[]> {
  const items = await getCollection('books', ({ data }) => data.status === 'published');
  return items.sort(
    (a, b) => b.data.publicationDate.getTime() - a.data.publicationDate.getTime()
  );
}

export async function getPublishedPodcasts(): Promise<CollectionEntry<'podcasts'>[]> {
  const items = await getCollection('podcasts', ({ data }) => data.status === 'published');
  return items.sort(
    (a, b) => b.data.publicationDate.getTime() - a.data.publicationDate.getTime()
  );
}

export async function getPublishedVideos(): Promise<CollectionEntry<'videos'>[]> {
  const items = await getCollection('videos', ({ data }) => data.status === 'published');
  return items.sort(
    (a, b) => b.data.publicationDate.getTime() - a.data.publicationDate.getTime()
  );
}

export async function getPublishedLab(): Promise<CollectionEntry<'lab'>[]> {
  const items = await getCollection('lab', ({ data }) => data.status === 'published');
  return items.sort((a, b) => Number(b.data.featured) - Number(a.data.featured));
}

export async function getPublishedArticles(): Promise<CollectionEntry<'articles'>[]> {
  const items = await getCollection('articles', ({ data }) => data.status === 'published');
  return items.sort(
    (a, b) => b.data.publicationDate.getTime() - a.data.publicationDate.getTime()
  );
}

export async function getPublishedGallery(): Promise<CollectionEntry<'gallery'>[]> {
  const items = await getCollection('gallery', ({ data }) => data.status === 'published');
  return items.sort((a, b) => Number(b.data.featured) - Number(a.data.featured));
}

export async function getPublishedBlog(): Promise<CollectionEntry<'blog'>[]> {
  const now = Date.now();
  const items = await getCollection('blog', (entry) => isPublishedBlogPost(entry, now));
  return items.sort((a, b) => b.data.publicationDate.getTime() - a.data.publicationDate.getTime());
}
