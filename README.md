# Jasmitha Garre — Portfolio

Personal portfolio built from the Figma file "Portfolio" with React, Vite, React Router and Tailwind CSS.

## Pages

| Route | Figma frame |
| --- | --- |
| `/` | 01 - Home |
| `/work` | 02 - Projects |
| `/work/costco` | 03 - Costco app redesign |
| `/work/equal-games` | 04 - Equal Games |
| `/work/beauty-bucket` | 05 - Beauty Bucket |
| `/contact` | 06 - Contact |

## Develop

```bash
npm install
npm run dev     # local dev server
npm run build   # production build in dist/
npm run lint
```

## Editing content

- Contact details, the skills ticker and the project list: `src/lib/site.js`
  (the LinkedIn and resume URLs are still TODO).
- Costco high-fidelity gallery tabs: `src/pages/costco/gallery-data.js`.
- Images live in `public/images/`. Prototype recordings were converted from GIF to MP4.
- Colors and fonts are defined in `src/index.css`.

## Deploying

This is a single-page app with client-side routes, so the host must serve
`index.html` for every path (for example, a rewrite of `/*` to `/index.html`).
