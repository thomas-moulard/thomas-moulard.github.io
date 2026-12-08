# moulard.net

Personal site of Thomas Moulard, built with [Astro](https://astro.build/) and
deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to
`master`.

## Work on it locally

```sh
npm install
npm run dev      # http://localhost:4321, live reload
npm run build    # writes the static site to dist/
```

## Where things are

- `src/pages/index.astro`: the home page (bio, experience, publications).
- `src/pages/timeline.astro` and `src/data/timeline.ts`: the career timeline chart and its data.
- `src/layouts/Base.astro`: shared `<head>` (meta and Open Graph tags), header and footer.
- `src/styles/global.css`: all styling; light and dark themes follow the OS setting.
- `src/content/blog/`: blog posts in Markdown.
- `public/`: files copied as-is (`CNAME`, `keybase.txt`, `files/moulard.bib`, favicon).

## Write a blog post

Add `src/content/blog/my-post.md`:

```md
---
title: My post
description: One sentence for the post list, RSS and link previews.
date: 2027-01-15
---

Text in Markdown.
```

It is served at `/blog/my-post/`, listed at `/blog/`, and added to `/rss.xml`
and the sitemap. Add `draft: true` to keep a post unpublished. The "Blog"
link appears in the header once at least one post is published.
`src/content/blog/hello-world.md` is a draft example to copy.
