# Publishing to the Blog

The Blog launches empty. No daily publishing automation is enabled.

## Prepare a post

Keep working drafts outside this public repository. When a post is reviewed and approved for publication, create `src/content/blog/descriptive-topic-name.md`. That filename becomes `/blog/descriptive-topic-name/`; keep it stable after publishing.

Required metadata: `title`, `description`, `publicationDate` (ISO date and time including `+05:30` for India), and `category` (one of the existing article categories). Set `status: published` explicitly only after approving the complete post. Without this value, posts default to draft.

Optional metadata: `author`, `updatedDate`, `tags`, `featuredImage`, `imageAlt`, and `references` (a list of objects with `title` and `url`). Put the article body below the closing YAML frontmatter delimiter. Use one clear title and second-level headings in the body.

Use a category from Technology, Artificial Intelligence, Business, Creativity, Public Policy, Education, Science, or Personal Reflections. Keep titles and descriptions useful and specific to the post. Include relevant original examples, evidence, and primary sources.

## Publish each day

1. Choose one useful topic and reader question, prepare the post and any approved image, and review factual claims and links.
2. Set the actual publication time and explicitly mark the post published. For an update, retain the original date and set updatedDate.
3. Run the publication checks and build, review the preview, then deploy the approved files to main.
4. Verify the new page, Blog listing, RSS, sitemap, and internal search. The submitted Search Console sitemap updates with each deployment; the sitemap URL does not need to be submitted daily.
5. Review Search Console impressions, queries, clicks, and indexing as data becomes available. Use this to improve coverage and answer readers' questions.

Drafts and future-dated posts are excluded from generated Blog pages and feeds. This is a static site: a future date does not trigger automatic publishing; a new build is needed after the date is reached. Confidential drafts must stay outside the public repository even though draft pages are not built.

Google recommends useful, original, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content

BlogPosting markup follows: https://developers.google.com/search/docs/appearance/structured-data/article
