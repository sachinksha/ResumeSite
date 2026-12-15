# Sachin Kiran Shah: CV site

My CV as a web page: **[sachinkiranshah.com](https://sachinkiranshah.com/)**. It has a button to download the CV as a PDF, and live play numbers for my games.

## Update the CV

1. Edit [`src/data/resume.ts`](src/data/resume.ts). It holds every word on the page, typed by [`src/types/resume.ts`](src/types/resume.ts), so a missing or misspelt field fails the build.
2. When the Word CV changes, export it to PDF and replace `public/Sachin_Kiran_Shah_CV.pdf`.
3. Push to `main`. Cloudflare Pages builds and deploys it.

## Project pages

Each project with screenshots has a page at `/projects/<id>/`, and `/projects/` lists them all. Link with the trailing slash: Cloudflare Pages redirects to it.

1. Add an entry to [`src/data/projects.ts`](src/data/projects.ts) (typed by [`src/types/project.ts`](src/types/project.ts)): tagline, summary, features, how it's built, tech, links.
2. Put its screenshots in `public/projects/<id>/` as WebP (about 1280 px wide for desktop shots, 780 px for phone shots).
3. Add `public/projects/<id>/preview.jpg`, 1200×630, for link previews; the build fails without it. WhatsApp skips WebP and large images, so keep it a JPEG well under 300 KB:
   `magick public/projects/<id>/<first-shot>.webp -resize 1200x -gravity north -crop 1200x630+0+0 +repage -strip -quality 80 public/projects/<id>/preview.jpg`
4. Link it from the CV with `page: "<id>"` on its entry in `src/data/resume.ts`.

The app picks the page from the address (`src/route.ts`). At build time `vite.config.ts` also writes `projects/<id>/index.html` with the page's own title and link preview, so a shared link shows the project rather than the CV. The CV's own preview uses `public/og-photo.jpg` (600×600, about 60 KB), not the full-size photo.

## Develop

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check (vue-tsc) and build to dist/
```

## How it's built

- **Vue 3 + TypeScript + Vite**, one page, no router or store. `App.vue` renders `ResumeLayout` with the data file.
- **Components** in `src/components/resume/`, one per kind of entry (experience, project, skill groups, metrics).
- **Theme:** light only (decided 2026-12-14: a CV reads as a document, and the screenshots are light), via CSS custom properties in `src/assets/styles/theme.css`.
- **Print:** `print.css` hides the header and keeps sections together, so printing the page also works.
- **Live play numbers:** projects with a `statsApp` id show games played and countries from [game-telemetry](https://github.com/sachinksha/game-telemetry), cached for hours and hidden until there are games.

## Versions

Each release has a version number (`version` in package.json) and a git tag like `v1.2.0`. The site doesn't show it. Every push to `main` still deploys; the commit tells those deploys apart, and the version names the releases worth naming.

- **Patch** (1.0.**1**): fixes only.
- **Minor** (1.**1**.0): something new or changed that visitors would notice.
- **Major** (**2**.0.0): page addresses change, so old links break.

To release, with everything committed: `npm version patch` (or `minor`, `major`) updates package.json, commits and tags it; then `git push --follow-tags`. Pushing a tag on its own never deploys.

## License

All rights reserved: you may read the source here, but not copy or republish the site. Versions up to and including commit `ce2c60e` were released under the GPL v3. See [LICENSE](LICENSE).

The Ubuntu Sans font is © Canonical Ltd and is used under the [Ubuntu Font Licence 1.0](https://ubuntu.com/legal/font-licence), bundled from `@fontsource-variable/ubuntu-sans`.
