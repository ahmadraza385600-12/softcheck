# SoftCheck

SoftCheck is a demo POS (point-of-sale) software review and comparison site built with sample data.

## Run it locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

- `/` — home page with top-rated software and search
- `/software` — software directory with search, filters, and sorting
- `/software/[slug]` — individual software review pages
- `/compare` — side-by-side comparison of up to three POS systems
- `/checkup` — short questionnaire that ranks matching POS systems
- `/about` — about the site
- `/contact` — contact form (demo only; nothing is sent)

There is also a sitemap at `/sitemap.xml`, a robots file at `/robots.txt`, and a branded 404 page.

## Environment variable

- `NEXT_PUBLIC_SITE_URL` (optional) — the base URL used to build the sitemap and robots files, for example `https://your-site.vercel.app`. If it is not set, it falls back to `http://localhost:3000`.
