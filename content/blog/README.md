# How to add a blog post
Create a new file in this folder, e.g. `linear-equations-made-easy.md`, then commit. The file name becomes the page address.

```
---
title: Main heading (H1) of the article
seotitle: Title shown on Google (aim for under 60 characters)
tagline: One short line shown under the heading
description: 140-155 characters for Google and the blog list.
date: 2026-12-25
category: SAT Basics
image: assets/images/blog/your-image.webp
imagealt: Short description of the image
---
Your intro paragraph.

## A heading (H2, appears in the contents list)

### A sub heading (H3)

- bullet one
- bullet two

**bold**, *italic*, [a link](https://example.com)
```
`seotitle`, `tagline`, `image` and `imagealt` are optional. Upload images to `assets/images/blog/` (WebP, 1200x630, under 150 KB).
Set `draft: true` to hide a post. Contents list, canonical tag, Open Graph, Twitter card, article and breadcrumb structured data, sitemap entry and blog list entry are all created automatically.
