<p align="center">
  <a href="https://lensku.com/">
    <img src="./brand/banners/social-preview-1280x640.png" alt="Lensku — See the web through code." width="100%" />
  </a>
</p>

# Lensku Website

Official trilingual website and documentation platform for **Lensku** (`https://lensku.com`) — built with **Astro (static output)** + **MDX Content Collections**.

- **Locales**: English (`/`), Simplified Chinese (`/zh/`), Japanese (`/ja/`)
- **Design**: D-version Pixel Owl (light pixel meadow hero, interactive local JS playground, pixel-art tool icons)
- **GEO / SEO**: `canonical`, `hreflang` (`en`, `zh-CN`, `ja`, `x-default`), Open Graph & Twitter Card, JSON-LD (`Organization`, `WebSite`, `SoftwareApplication`, `TechArticle`, `VideoObject`, `BreadcrumbList`), `sitemap-index.xml`, `robots.txt`, `/llms.txt`, `/llms-full.txt`

## Development

```bash
pnpm install
pnpm dev       # Local dev server
pnpm check     # Astro + TypeScript check
pnpm build     # Build static site into dist/
pnpm verify    # Verify all 27 trilingual pages, links, canonical/hreflang, JSON-LD & GEO outputs
pnpm preview   # Preview built dist/
```

## Adding Technical Docs & Video Tutorials

Add Markdown or MDX files under `src/content/docs/<locale>/` (`en/`, `zh/`, or `ja/`):

```mdx
---
title: Profile Isolation Basics
description: How Lensku Browser keeps cookies, storage, and fingerprints isolated per profile.
locale: en
order: 10
tool: browser
updatedAt: "2026-12-26"
video:
  src: videos/browser-profiles.mp4
  poster: videos/browser-profiles.webp
  duration: PT4M20S
  uploadDate: "2026-12-26"
---

import VideoPlayer from '../../../components/VideoPlayer.astro';

Write normal Markdown/MDX with syntax-highlighted code blocks, or embed additional videos inline:

<VideoPlayer
  title="Walkthrough"
  youtube="YOUR_VIDEO_ID"
  locale="en"
/>
```

### Video Hosting Configuration

Set `PUBLIC_MEDIA_BASE_URL` (see `.env.example`) to point relative video paths (like `videos/browser-profiles.mp4`) at either:

- **Cloudflare R2** custom domain (recommended for zero egress fees, e.g. `https://media.lensku.com`), or
- A self-hosted Nginx media directory during initial rollout.

## Static Deployment

`pnpm build` outputs pure static files to `dist/`. It can be served directly by Nginx (e.g. `/var/www/lensku` with `try_files $uri $uri/ =404;` and `error_page 404 /404.html;`) or Cloudflare Pages with no Node runtime required.

## License

Open-source software under the [Apache License 2.0](LICENSE) ([NOTICE](NOTICE)). The `Lensku` name and pixel owl logo remain trademarks of Miles Qi / Lensku (Apache-2.0 Section 6).

## Development Note

This project involves AI-assisted development. All changes are verified through real builds and automated tests.
