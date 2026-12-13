import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const PORTFOLIO_CATEGORIES = [
  'Business growth and strategy',
  'Digital marketing',
  'Content strategy',
  'Technical writing',
  'Graphic design',
  'Branding',
  'AI-powered video production',
  'Corporate presentations',
  'Event marketing',
  'Product marketing',
  'Website development',
  'AI applications',
  'Creative direction',
] as const;

export const LIBRARY_CATEGORIES = [
  'Public Policy',
  'Indian Constitution',
  'Science',
  'Technology',
  'Artificial Intelligence',
  'History',
  'Education',
  'Business',
  'Research',
  'Personal Development',
  'General Knowledge',
  'Illustrated Guides',
] as const;

export const ARTICLE_CATEGORIES = [
  'Entertainment & Pop Culture',
  'Education & Career Development',
  'Technology',
  'Artificial Intelligence',
  'Business',
  'Creativity',
  'Public Policy',
  'Education',
  'Science',
  'Personal Reflections',
] as const;

export const VIDEO_CATEGORIES = [
  'Educational',
  'Technology',
  'Personal',
  'Tutorials',
  'Documentaries',
  'Shorts',
  'Playlists',
] as const;

export const GALLERY_CATEGORIES = [
  'Photography',
  'Graphic Designs',
  'Posters',
  'Digital Artwork',
  'Illustrations',
  'Branding Projects',
  'Infographics',
  'Creative Experiments',
] as const;

export const LAB_STATUSES = [
  'Concept',
  'In Development',
  'Prototype',
  'Beta',
  'Released',
  'Archived',
] as const;

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(PORTFOLIO_CATEGORIES),
    coverImage: z.string(),
    overview: z.string(),
    objectives: z.array(z.string()).default([]),
    role: z.string(),
    challenges: z.string(),
    strategy: z.string(),
    execution: z.string(),
    toolsUsed: z.array(z.string()).default([]),
    gallery: z.array(z.object({ src: z.string(), caption: z.string() })).default([]),
    videoEmbedUrl: z.string().optional(),
    results: z.array(z.string()).default([]),
    relatedSlugs: z.array(z.string()).default([]),
    externalUrl: z.string().optional(),
    year: z.string(),
    featured: z.boolean().default(false),
    status: z.enum(['draft', 'published']).default('published'),
  }),
});

const library = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/library' }),
  schema: z.object({
    publicationId: z.string(),
    title: z.string(),
    subtitle: z.string().optional(),
    author: z.string().default('Prasanna Dasari'),
    publisher: z.string().default('PD Publications'),
    description: z.string(),
    coverImage: z.string(),
    thumbnail: z.string().optional(),
    publicationDate: z.coerce.date(),
    lastUpdatedDate: z.coerce.date().optional(),
    edition: z.string().default('1st Edition'),
    version: z.string().default('1.0'),
    language: z.string().default('English'),
    pages: z.number().int().positive(),
    fileSize: z.string(),
    fileFormat: z.string().default('PDF'),
    category: z.enum(LIBRARY_CATEGORIES),
    tags: z.array(z.string()).default([]),
    pdfReadUrl: z.string(),
    pdfDownloadUrl: z.string(),
    githubRelease: z
      .object({
        owner: z.string().optional(),
        repo: z.string().optional(),
        tag: z.string(),
        assetName: z.string(),
        historicalAssets: z
          .array(
            z.object({
              version: z.string(),
              tag: z.string(),
              assetName: z.string(),
            })
          )
          .default([]),
      })
      .optional(),
    references: z.array(z.string()).default([]),
    citation: z.string(),
    license: z.string().default('Free for educational and personal non-commercial reading'),
    disclaimer: z
      .string()
      .default(
        'Published for educational and informational purposes. Readers should verify primary statutory or technical sources for formal legal or professional decisions.'
      ),
    relatedSlugs: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    status: z.enum(['draft', 'published']).default('published'),
  }),
});

const books = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/books' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    coverImage: z.string(),
    genre: z.string(),
    description: z.string(),
    publicationDate: z.coerce.date(),
    edition: z.string().default('1st Edition'),
    language: z.string().default('English'),
    isbn: z.string().optional(),
    previewExcerpt: z.string().optional(),
    purchaseLinks: z
      .array(z.object({ label: z.string(), url: z.string() }))
      .default([]),
    freeDownloadUrl: z.string().optional(),
    epubDownloadUrl: z.string().optional(),
    pdfDownloadUrl: z.string().optional(),
    authorsNote: z.string().optional(),
    relatedSlugs: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    status: z.enum(['draft', 'published']).default('published'),
  }),
});

const podcasts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/podcasts' }),
  schema: z.object({
    title: z.string(),
    series: z.string(),
    coverImage: z.string(),
    episodeNumber: z.number().int().positive().optional(),
    seasonNumber: z.number().int().positive().optional(),
    episodeType: z.enum(['full', 'bonus', 'trailer']).default('full'),
    publicationDate: z.coerce.date(),
    duration: z.string(),
    description: z.string(),
    embedProvider: z.enum(['spotify', 'apple', 'youtube', 'soundcloud', 'audio', 'none']).default('none'),
    embedUrl: z.string().optional(),
    directAudioUrl: z.string().optional(),
    showNotes: z.array(z.string()).default([]),
    transcript: z.string().optional(),
    guests: z
      .array(z.object({ name: z.string(), role: z.string().optional() }))
      .default([]),
    topics: z.array(z.string()).default([]),
    listeningLinks: z
      .array(z.object({ platform: z.string(), url: z.string() }))
      .default([]),
    relatedSlugs: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    status: z.enum(['draft', 'published']).default('published'),
  }),
});

const videos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/videos' }),
  schema: z.object({
    youtubeId: z.string(),
    title: z.string(),
    description: z.string(),
    thumbnail: z.string().optional(),
    publicationDate: z.coerce.date(),
    category: z.enum(VIDEO_CATEGORIES),
    duration: z.string(),
    videoType: z.enum(['standard', 'short', 'playlist']).default('standard'),
    playlistName: z.string().optional(),
    playlistUrl: z.string().optional(),
    transcript: z.string().optional(),
    featured: z.boolean().default(false),
    status: z.enum(['draft', 'published']).default('published'),
  }),
});

const lab = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lab' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    projectLogo: z.string().optional(),
    description: z.string(),
    coverImage: z.string(),
    screenshots: z.array(z.object({ src: z.string(), caption: z.string() })).default([]),
    demoVideoUrl: z.string().optional(),
    techStack: z.array(z.string()).default([]),
    features: z.array(z.string()).default([]),
    developmentStatus: z.enum(LAB_STATUSES),
    githubUrl: z.string().optional(),
    liveUrl: z.string().optional(),
    allowIframeEmbed: z.boolean().default(false),
    versionHistory: z
      .array(
        z.object({
          version: z.string(),
          date: z.string(),
          notes: z.string(),
        })
      )
      .default([]),
    featured: z.boolean().default(false),
    status: z.enum(['draft', 'published']).default('published'),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    featuredImage: z.string(),
    author: z.string().default('Prasanna Dasari'),
    publicationDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(ARTICLE_CATEGORIES),
    tags: z.array(z.string()).default([]),
    references: z.array(z.string()).default([]),
    relatedSlugs: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    status: z.enum(['draft', 'published']).default('published'),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1),
    seoTitle: z.string().min(1).optional(),
    socialDescription: z.string().optional(),
    description: z.string().min(1),
    author: z.string().default('Prasanna Dasari'),
    publicationDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(ARTICLE_CATEGORIES),
    tags: z.array(z.string()).default([]),
    featuredImage: z.string().optional(),
    imageAlt: z.string().optional(),
    references: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
    status: z.enum(['draft', 'published']).default('draft'),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(GALLERY_CATEGORIES),
    image: z.string(),
    alt: z.string(),
    description: z.string(),
    year: z.string(),
    attribution: z.string().default('© Prasanna Dasari'),
    featured: z.boolean().default(false),
    status: z.enum(['draft', 'published']).default('published'),
  }),
});

export const collections = {
  portfolio,
  library,
  books,
  podcasts,
  videos,
  lab,
  articles,
  blog,
  gallery,
};
