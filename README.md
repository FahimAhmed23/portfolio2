# Portfolio 2 — Homepage

Built with Astro. Desktop only (1920px) for now.

## Run it locally
1. Install Node.js 20 or newer from https://nodejs.org (LTS) — one time only.
2. Open a terminal in this folder (D:\Portfolio2) and run:
   npm install
   npm run dev
3. Open http://localhost:4321

## Edit content without code (Decap CMS)
1. Keep `npm run dev` running.
2. In a second terminal, in the same folder, run:
   npm run cms
3. Open http://localhost:4321/admin/ → Homepage → Projects / Experience.
   Changes save straight into src/data/*.json and show up on the page.

## Where things live
- src/pages/index.astro      the homepage
- src/components/            ProjectCard, Icon
- src/styles/global.css      colors, fonts, buttons, tags (design tokens)
- src/data/projects.json     project cards (name, tags, filter category, image, link)
- src/data/experience.json   "Where I've Worked"
- public/images/bg/          hero light, footer wave, site background texture
- public/images/             avatar + card images

## To do before going live
- Contact form: create a free form at https://formspree.io, then replace
  YOUR_FORM_ID in src/pages/index.astro.
- Card images are 1x renders from Figma. For sharp retina screens, export each
  card from Figma at 2x (1220×1040) and replace the files in public/images/projects.
- Fill in real links (project pages, CV, LinkedIn, Behance).
