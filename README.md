# imj9y.github.io

My personal website, built with [Astro](https://astro.build). Live at https://imj9y.github.io.

Every push to `main` rebuilds and publishes the site automatically (see `.github/workflows/deploy.yml`).

## Run it on your Mac

```bash
npm install     # first time only
npm run dev     # then open http://localhost:4321
```

The page reloads by itself when you save a file. Press `Ctrl+C` in the terminal to stop.

## Where things live

| To change…                  | Edit                                         |
|-----------------------------|----------------------------------------------|
| Name, links, email          | `src/site.config.ts`                         |
| Home page intro             | `src/pages/index.astro`                      |
| About page                  | `src/pages/about.astro`                      |
| Projects                    | `src/content/projects/*.md` (one per project) |
| Blog posts                  | `src/content/blog/*.md` (one per post)       |
| Photo albums                | `src/content/albums/*.md` + `src/photos/`    |
| Colors and fonts            | `src/styles/global.css`                      |

## Write a blog post

Create `src/content/blog/my-post-name.md`:

```markdown
---
title: My post title
date: 2026-12-01
description: One sentence shown in search results.
---

Write here in Markdown.
```

Add `draft: true` under the date to hide a post until it's ready.

## Add a photo album

1. Make a folder: `src/photos/tokyo-2026/` and put your photos in it (JPG or PNG).
   Photos are shown in file-name order.
2. Make a matching file: `src/content/albums/tokyo-2026.md`

```markdown
---
title: Tokyo
date: 2026-10-14
description: A week in Tokyo.
cover: IMG_0042.jpg   # optional, defaults to the first photo
---

Optional notes about the trip.
```

iPhone photos: export as JPG (HEIC isn't supported).

Note: `draft: true` hides an album's page, but its photos are still uploaded (the GitHub
repository is public too). Keep photos you don't want public out of `src/photos/` entirely.

### Photo privacy

Phone photos usually contain hidden data such as the GPS location they were taken at.
`npm run dev` and `npm run build` automatically remove it from everything in `src/photos/`
(you can also run `npm run photos`). Run one of them after adding photos and **before committing**,
because the GitHub repository is public too.

## Add a project

Create `src/content/projects/my-project.md`:

```markdown
---
title: Project name
context: Course or personal project
date: 2026-12-01          # start date; the page is sorted newest first
end: present              # optional: an end date or "present"
tech: [C, Python]
repo: https://github.com/ImJ9y/my-project   # optional
link: https://example.com                   # optional extra link
linkLabel: Demo                             # label for that link
featured: true            # optional: pin to the top
---

Two or three sentences about what it does and what you built.
```

`draft: true` hides a project.
