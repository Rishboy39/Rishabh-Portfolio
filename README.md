# Rishabh's portfolio and blog

A static Astro website for the portfolio, résumé and blog. The original home, about, résumé and project routes remain available, and `/project` redirects to `/projects/`.

## Local development

Use Node.js 24.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## Write a post

1. Add a Markdown file to `src/content/blog/` with a lowercase, hyphenated filename. The filename becomes the post URL.
2. Include the following frontmatter and your article below it.

```markdown
---
title: 'My new post'
description: 'A short summary of the article.'
date: 2026-12-19
tags: ['Software', 'Learning']
draft: true
---

Write your article here.
```

3. Set `draft: false` when ready to publish. Drafts are excluded from pages, search, RSS and sitemap output. The two starter technical drafts are optional writing prompts and can be edited or removed.
4. Run the checks, commit the changes and merge the branch to trigger the existing Git-connected deployment. The homepage, archive, RSS and sitemap update automatically.

The repository is public. Review new Markdown files and résumé data for personal information before committing anything, including drafts.

## Updating the portfolio

Update `src/data/portfolio.ts` to edit projects, experience, skills and profile information. The résumé route is a print-friendly HTML page so the public version can stay in sync without embedding a private résumé PDF.

Deployment uses the existing Vercel project and the build settings in `vercel.json`.
