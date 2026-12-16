# blog.danny.gg

Astro blog with giscus comments, styled like an IDE in the danny.gg purple palette.

- `npm install && npm run dev` — local dev
- Posts: Markdown files in `src/content/posts/` (front matter: title, description, date, tags, draft)
- Comments: copy `.env.example` to `.env` and fill in the values from <https://giscus.app>.
  For deploys, set the same names as GitHub repository **variables** (Settings → Secrets and variables → Actions → Variables).
- Deploy: GitHub Pages via `.github/workflows/deploy.yml` (set Pages source to "GitHub Actions"; `public/CNAME` is `blog.danny.gg`, so point a CNAME DNS record at `dannybattison.github.io`).
