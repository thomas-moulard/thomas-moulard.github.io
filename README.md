# moulard.net

Personal site of Thomas Moulard, built with [Astro](https://astro.build/) and
deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to
`master`.

## Work on it locally

```sh
npm install
npm run dev      # http://localhost:4321, live reload
npm run build    # writes the static site to dist/
npm run a11y     # accessibility check of dist/ (axe-core, WCAG 2.1 AA, light and dark)
```

`npm run a11y` needs Chromium: run `npx playwright install chromium` once, or
point `CHROMIUM_PATH` at an installed one. CI runs it on every push.

## Where things are

- `src/components/Home.astro`: the home page (bio, experience, publications),
  in English (`/`, `src/pages/index.astro`), French (`/fr/`) and Japanese
  (`/ja/`). Each English text sits next to its translations (`<Tr>` blocks
  and `t(lang, 'English', 'Français', '日本語')`, see `src/i18n.ts`); the
  build fails if a `<Tr>` block is missing a translation.
- `src/components/CareerTimeline.astro` and `src/data/timeline.ts`: the career timeline chart on the home page and its data. `/timeline/` and `/timeline.html` redirect to it.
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

## Automation

All in `.github/`:

- `workflows/deploy.yml`: builds and deploys on every push to `master`, and
  again on the 1st of each month so the timeline's "present" bar stays current.
  Run it by hand from the Actions tab to redeploy at any time.
- `workflows/ci.yml`: builds every pull request and every push to another
  branch, so a broken build shows up before it reaches `master`.
- `workflows/link-check.yml`: every Monday, checks every link on the built site
  and opens (or updates) a "Broken links" issue if any fail. Close the issue
  once fixed. Run it by hand from the Actions tab after editing links.
- `dependabot.yml`: opens one grouped pull request per month for npm packages
  and one for GitHub Actions. Merge them when the build check is green.
