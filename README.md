# blog

Personal site for [LeoHunterSlays](https://github.com/LeoHunterSlays). For blogging mainly, and potentially beyond.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Writing a post

Add an `.mdx` file in `content/posts`:

```mdx
---
title: A new note
date: 2026-12-29
description: One sentence about the post.
---

Write the post here.
```

Set `draft: true` to keep a post off the production site. Drafts still show up in local development.

## Deploy

Import [LeoHunterSlays/blog](https://github.com/LeoHunterSlays/blog) into Vercel while signed in with the same GitHub account. After the first deploy, set `NEXT_PUBLIC_SITE_URL` to the production URL.

Pushes to `main` publish the site. Pull requests get preview URLs.
