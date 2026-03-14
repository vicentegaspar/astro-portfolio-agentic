# Astro Portfolio (Cloudflare)

A modern, mobile-first portfolio built with [Astro](https://astro.build) and deployed on [Cloudflare Workers](https://workers.cloudflare.com) via [Wrangler](https://developers.cloudflare.com/workers/wrangler/). Showcases Astro capabilities and Cloudflare edge hosting advantages.

## Features

### Tech Stack
- **Astro** – Zero JS by default, islands architecture, server-side rendering
- **Cloudflare adapter** – Deploy to Workers with `output: 'server'`
- **Wrangler** – Local dev with platform proxy, one-command deploy
- **TypeScript** – Full type safety
- **Placeholder API** – `/api/hello` demonstrates server endpoints
- **Ready for D1 & KV** – `wrangler.toml` has commented bindings for future use

### UI & UX
- **Mobile-first design** – Responsive layout with breakpoints at 640px, 768px, 1024px
- **Dark/light theme** – Toggle with button or keyboard shortcut (T)
- **Scroll-triggered animations** – Section headers and cards animate on viewport entry
- **WhatsApp floating button** – Bottom-right chat link with custom pre-filled message
- **Accessibility** – Skip-to-content link, focus-visible styles, `prefers-reduced-motion` support
- **SEO** – Open Graph, Twitter cards, sitemap, dynamic robots.txt

## Quick Start

```bash
# Install dependencies
npm install

# Development (Astro dev server)
npm run dev

# Build for Cloudflare
npm run build

# Deploy to Cloudflare
npm run deploy
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page – Astro capabilities, Cloudflare advantages, tech stack, contact |
| `/about` | Why Astro & Cloudflare, coming soon features |
| `/projects` | Project showcase (D1 or fallback data) |
| `/api/hello` | Demo API endpoint |
| `/api/projects` | Projects API (D1 or fallback) |
| `/robots.txt` | Dynamic robots.txt with sitemap URL |
| `/sitemap-index.xml` | Generated sitemap |

## Local Development with Cloudflare Bindings

To test with full Cloudflare bindings (D1, KV, etc.) locally:

```bash
npm run cf:dev
```

This builds and runs `wrangler dev` with the platform proxy.

## Project Structure

```
src/
├── components/
│   ├── Footer.astro
│   ├── Header.astro          # Nav + theme toggle, mobile hamburger
│   ├── ThemeToggle.astro     # Dark/light theme (keyboard: T)
│   └── WhatsAppFloat.astro   # Floating WhatsApp chat link
├── layouts/
│   └── BaseLayout.astro      # Meta tags, OG, sitemap link
├── lib/
│   └── projects.ts          # D1/fallback project data
├── pages/
│   ├── index.astro           # Landing page
│   ├── about.astro
│   ├── projects.astro
│   ├── 404.astro             # Custom 404
│   ├── robots.txt.ts         # Dynamic robots.txt
│   └── api/
│       ├── hello.ts
│       └── projects.ts
├── styles/
│   └── global.css            # Design tokens, themes
public/
├── favicon.svg
```

## D1 Database Setup

The project includes a D1 schema and migrations. **Without D1 configured**, the site uses fallback data and works normally. To enable D1:

1. **Uncomment the D1 block in `wrangler.toml`** (it's commented out by default so the project runs without D1).

2. **Create the database:**
   ```bash
   npm run db:create
   ```
   Copy the `database_id` from the output.

3. **Update `wrangler.toml`:** Paste your `database_id` into the `database_id` field.

4. **Apply migrations:**
   ```bash
   npm run db:migrate:local   # For local dev (wrangler dev)
   npm run db:migrate:remote  # For production deploy
   ```

5. **Run with D1:** Use `npm run cf:dev` for local dev with D1, or `npm run deploy` for production.

The Projects page and `/api/projects` will use D1 when configured; otherwise they fall back to static data.

**Note:** If deploy fails due to an invalid `database_id`, comment out the `[[d1_databases]]` block in `wrangler.toml` to run without D1.

## SEO: Sitemap & robots.txt

- **Sitemap** – `@astrojs/sitemap` generates `sitemap-index.xml` at build time
- **robots.txt** – Served dynamically at `/robots.txt` with the correct sitemap URL

**Before deploying**, set your production URL so sitemap and meta tags use the correct domain:

```bash
SITE_URL=https://your-domain.com npm run build
# or
SITE_URL=https://your-domain.com npm run deploy
```

Or set `SITE_URL` in your CI/CD environment. The default is `https://example.com` for local development.

## Adding KV

1. Create a KV namespace: `wrangler kv:namespace create CACHE`
2. Uncomment the `[[kv_namespaces]]` block in `wrangler.toml`
3. Use `import { env } from "cloudflare:workers"` then `env.CACHE` in server code
