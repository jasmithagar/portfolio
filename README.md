# Jasmitha Garre — Portfolio

Personal portfolio built from the Figma file "Portfolio" with React, Vite, React Router and Tailwind CSS.

## Pages

| Route | Figma frame |
| --- | --- |
| `/` | 01 - Home |
| `/work` | Redirects to the projects on Home |
| `/work/todoist` | 03 - Todoist website redesign |
| `/work/costco` | Costco app redesign |
| `/work/equal-games` | Equal Games |
| `/work/beauty-bucket` | Beauty Bucket |
| `/about` | 07 - About Me |
| `/contact` | Contact (not linked) |

## Develop

```bash
npm install
npm run dev     # local dev server
npm run build   # production build in dist/
npm run lint
```

## Editing content

- Contact details, the About Me text and rotating words, the skills ticker and the project list: `src/lib/site.js`
  (the resume URL is still TODO).
- Costco high-fidelity gallery tabs: `src/pages/costco/gallery-data.js`.
- Images live in `public/images/`. Prototype recordings were converted from GIF to MP4.
- Colors and fonts are defined in `src/index.css`.

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages at
<https://jasmithagar.github.io/portfolio/> (`.github/workflows/deploy.yml`).
In the repository settings, Pages must have its source set to "GitHub Actions".

- The site is served from `/portfolio/`, set as `base` in `vite.config.js`.
  Change it to `/` if the site moves to its own domain.
- Wrap addresses of files in `public/` with `asset()` from `src/lib/asset.js`.
- The build writes a copy of `index.html` for each page, so links to a case
  study and page refreshes work. A new page outside `/work/` needs a line in
  `githubPagesRoutes` in `vite.config.js`.
