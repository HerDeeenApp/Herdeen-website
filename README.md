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
│  ├─ layout.tsx        # fonts, Navbar + Footer around every page
│  ├─ page.tsx          # Home (/)
│  ├─ globals.css       # design tokens (colours, fonts)
│  └─ (pages)/          # other pages; "(pages)" is not part of the URL
│     └─ about/page.tsx # /about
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
