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

## Case study pages
- Each file in src/data/case-studies/ becomes a page at /projects/<slug>
  (DocTalk: http://localhost:4321/projects/doctalk).
- To add a new case study: copy doctalk.json, change "slug" and the content,
  put its images in public/images/case-studies/<slug>/, and set the project's
  "link" in src/data/projects.json to /projects/<slug>.
- Sections are optional: delete any you don't need. Available types:
  statement, problemSolution, role, flows, details, designSystem, screens, lessons.
- In sentences, **text** is highlighted and {name} inserts a small visual.
- Missing images show a dashed placeholder with the file name to export.
- Shared parts: src/layouts/Base.astro, src/components/TopBar.astro,
  src/components/SiteFooter.astro. Email + Formspree ID: src/data/site.ts.

## Images and responsive
- `npm run dev` and `npm run build` first run `scripts/optimize-images.mjs`, which makes
  smaller WebP copies (name.w960.webp etc.) of every PNG/JPG in public/images. Phones then
  download small files instead of the 2x PNGs. You never need to touch those copies.
- Breakpoints: Desktop 1440+, Laptop 1024–1439, Tablet 768–1023, Mobile up to 767.
  All font sizes and spacings are fluid tokens in src/styles/global.css (--fs-*, --sp-*).
