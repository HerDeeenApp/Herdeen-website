# HerDeen Website

Next.js 16 (App Router) · Tailwind CSS v4 · TypeScript

Design: [Figma: HerDeen Edu Plan](https://www.figma.com/design/5pB9IxZELUE3OyurueLekJ/HerDeen-Edu-Plan)

## Getting started

```bash
npm install
npm run dev   # http://localhost:3000
```

| Script              | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run dev`       | Start dev server                      |
| `npm run build`     | Production build                      |
| `npm run lint`      | ESLint                                |
| `npm run typecheck` | TypeScript check                      |
| `npm run format`    | Prettier (sorts Tailwind classes too) |

## Project structure

```
src/
├─ app/
│  ├─ layout.tsx        # fonts, site-wide metadata
│  ├─ globals.css       # design tokens (colours, fonts)
│  ├─ (pages)/          # pages with the Navbar + Footer; "(pages)" is not part of the URL
│  │  ├─ page.tsx       # Home (/)
│  │  └─ about/page.tsx # /about
│  └─ (checkout)/       # donation checkout: its own header, no Navbar or Footer
└─ components/
   ├─ layout/           # Navbar, Footer
   └─ home/             # Home page sections (Hero…)
```

Don't rename `(pages)` to `pages`: a plain `pages` folder switches Next.js to its old Pages Router.

Add folders such as `components/`, `lib/` or new pages only when you need them.

## Team workflow

1. **Branches:** `page/<page-name>` (e.g. `page/about`), `feat/<thing>`, `fix/<thing>`.
2. Always branch off the latest `main`:
   ```bash
   git checkout main && git pull
   git checkout -b page/about
   # ...work...
   git push -u origin page/about   # then open a PR into main
   ```
3. Before pushing: `npm run lint && npm run typecheck && npm run format`.

## Conventions

- **Colours and fonts:** use tokens (`bg-primary`, `text-muted-foreground`). Never hard-code hex; add a token to `globals.css`.
- **Images:** use `next/image`; put assets in `public/images/<page>/`.

## Donations

- Campaigns live in `src/lib/campaigns.ts`. The figures, donors and updates there are samples from the design.
- Payments aren't connected yet: finish `createPayment` and `getReceipt` in `src/lib/payments.ts` (Paystack). Until then the full flow can be previewed in `npm run dev`; in production, donors see a "donations open soon" message.

## SEO

- **Every new page** needs `export const metadata = pageMetadata({ title, description, path })` (from `@/lib/metadata`) with a unique description, and its path added to `routes` in `src/lib/site.ts` (that feeds the sitemap).
- Exactly **one `<h1>` per page**; then `h2`, `h3` in order.
- Every image needs meaningful `alt` text; use `next/image`.
- Site name, description, socials and keywords live in `src/lib/site.ts`.
- Set `NEXT_PUBLIC_SITE_URL` to the live domain (see `.env.example`).
- Already wired up: favicon/app icons, share image (`opengraph-image.tsx`), `robots.txt`, `sitemap.xml`, web manifest, theme colour, Organization + WebSite structured data.
