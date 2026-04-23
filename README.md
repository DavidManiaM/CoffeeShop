# Brewed Awakening Web Application

Production-ready Angular 21 SSR web application for a specialty coffee shop.

## Product Highlights

- Lazy-loaded feature routes
- SSR rendering with Express host
- Dynamic route-based SEO (title, description, canonical, OG, Twitter)
- Persistent cart and checkout draft recovery across refreshes
- Custom validators and reactive checkout/contact flows
- Launch pages: Privacy Policy, Terms of Service, custom 404

## Tech Stack

- Angular 21 (standalone components)
- Angular SSR + Express
- RxJS + Signals
- SCSS design system
- Vitest unit testing via Angular test builder

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm start
```

3. Open:

`http://localhost:4200`

## Build and Test

- Production build:

```bash
npm run build:prod
```

- Unit tests (single run):

```bash
npm run test:ci
```

- Release verification:

```bash
npm run verify:release
```

## SSR Preview

Build and run SSR bundle locally:

```bash
npm run preview:ssr
```

Server health check endpoint:

`GET /healthz`

## Pre-Launch Checklist

1. Replace placeholder domain in [public/robots.txt](public/robots.txt) and [public/sitemap.xml](public/sitemap.xml).
2. Update legal contact emails in [src/app/pages/privacy/privacy.html](src/app/pages/privacy/privacy.html) and [src/app/pages/terms/terms.html](src/app/pages/terms/terms.html).
3. Verify social preview image URLs and metadata in [src/index.html](src/index.html).
4. Run `npm run verify:release` in CI.
5. Confirm production hosting forwards unknown routes to the SSR server.

## Core Structure

- [src/app/services/cart.service.ts](src/app/services/cart.service.ts)
- [src/app/services/seo.service.ts](src/app/services/seo.service.ts)
- [src/app/pages/checkout/checkout.ts](src/app/pages/checkout/checkout.ts)
- [src/app/pages/not-found/not-found.ts](src/app/pages/not-found/not-found.ts)
- [src/server.ts](src/server.ts)

## Notes

- Cart and checkout drafts are persisted in `localStorage`.
- Checkout and cart routes are marked `noindex` via route SEO data.
