# Sachin Kiran Shah: CV site

My CV as a web page: **[resume-sachin-kiran-shah.vercel.app](https://resume-sachin-kiran-shah.vercel.app/)**. It has a button to download the CV as a PDF, and live play numbers for my games.

## Update the CV

1. Edit [`src/data/resume.ts`](src/data/resume.ts). It holds every word on the page, typed by [`src/types/resume.ts`](src/types/resume.ts), so a missing or misspelt field fails the build.
2. When the Word CV changes, export it to PDF and replace `public/Sachin_Kiran_Shah_CV.pdf`.
3. Push to `main`. Vercel deploys it.

## Develop

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check (vue-tsc) and build to dist/
```

## How it's built

- **Vue 3 + TypeScript + Vite**, one page, no router or store. `App.vue` renders `ResumeLayout` with the data file.
- **Components** in `src/components/resume/`, one per kind of entry (experience, project, skill groups, metrics).
- **Themes:** light and dark via CSS custom properties in `src/assets/styles/theme.css`. The toggle remembers the choice and starts from the system setting.
- **Print:** `print.css` hides the header and keeps sections together, so printing the page also works.
- **Live play numbers:** projects with a `statsApp` id show games played and countries from [game-telemetry](https://github.com/sachinksha/game-telemetry), cached for hours and hidden until there are games.

## License

All rights reserved: you may read the source here, but not copy or republish the site. Versions up to and including commit `ce2c60e` were released under the GPL v3. See [LICENSE](LICENSE).

The Ubuntu Sans font is © Canonical Ltd and is used under the [Ubuntu Font Licence 1.0](https://ubuntu.com/legal/font-licence), bundled from `@fontsource-variable/ubuntu-sans`.
