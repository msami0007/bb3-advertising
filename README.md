# BB3 Advertising (Next.js static export)

- `npm install`, then `npm run dev` (dev) or `npm run build` (writes `out/`).
- Page text lives in `content/pages.json`, made by `npm run gen` from `scripts/gen-content.mjs`
  (needs `../scrape/` and only runs on your machine; the JSON is committed so Render does not need it).
- Page scripts (`public/assets/*`) set themselves up once per full page load, so links are plain `<a>`, not `next/link`.

## Render
Static Site. Build command `npm ci && npm run build`, publish directory `out`. `render.yaml` has the same settings.
Set the repo root to this `web/` folder.
