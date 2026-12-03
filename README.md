# Jared King, portfolio

Personal portfolio site: <https://portfolio-jk-xi.vercel.app>

Built with Next.js (App Router), React, Tailwind CSS and Motion. Deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Updating content

Everything on the page (role, experience, projects, skills, degrees, links) lives in
[`src/data/content.js`](src/data/content.js). Edit that file; no component changes are needed.

- Resume: replace `public/Jared_King_Resume.pdf`.
- Project write-ups: `public/docs/`.
- Images: `public/images/` (WebP keeps the site fast).

## Structure

```
src/
  app/          layout, page, metadata, social share image, sitemap, robots, 404
  components/   one file per section plus small animation helpers
  data/         content.js, the single source of truth
public/         resume, project PDFs, images
```

Animations respect the visitor's "reduce motion" setting, and the layout is tested at phone,
tablet and desktop widths in light and dark themes.
