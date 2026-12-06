# Comfortrama website

Static site built with [Eleventy](https://www.11ty.dev/) and deployed to GitHub Pages via Actions.

## Edit
- `src/_data/site.js` – phone, email, hours, nav lists, tracking IDs, and the site URL (`url` controls canonicals, sitemap, robots, OG tags and schema)
- `src/_includes/` – shared layout, header, footer (edit once, applies everywhere)
- `src/index.njk`, `src/pages/*.njk`, `src/locations/*.njk` – page content + front matter (title, description, permalink)
- `static/` – files copied to the site root as-is (CNAME, Google Ads landing page, thank-you, privacy policy)
- `assets/` – CSS, JS, images

## Run locally
    npm ci
    npm start     # http://localhost:8080
    npm run build # outputs to _site/

## Deploy
Push to `main`. In the repo: Settings > Pages > Build and deployment > Source = **GitHub Actions**.

## Notes
- All original URLs (`/pages/*.html`, `/locations/*.html`) are preserved; GitHub Pages cannot do 301 redirects, so do not rename them.
- To add `lastmod` to the sitemap, add `lastmod: 2026-12-05` to a page front matter when its content really changes.
