# Woven Index

Portfolio site for Rudhmila Hoque. The homepage is a woven index: a 4:3 frame holds a grid poster now and a muted inline clip later. Motifs in that frame are links to case studies.

## Run

```bash
npm install
npm run dev
npm run build
npm start
```

`npm run dev` starts the site at [http://localhost:3000](http://localhost:3000). `npm run build` makes the production build. `npm start` serves that build.

## Content

| File | What to edit |
| --- | --- |
| [content/site.ts](content/site.ts) | Name, homepage intro, about copy, email, LinkedIn |
| [content/projects.ts](content/projects.ts) | Case studies, status, `demoUrl`, `repoUrl`, clips and screenshots |
| [content/media.ts](content/media.ts) | Portrait, résumé, hero paths, and the video crop |
| [content/loom.ts](content/loom.ts) | Motif positions in the shared frame |

Empty URLs and missing files are left out of the page. Nothing renders as a broken image or a dead link.

### Assets

Put files in `public/`. The URL is the path without `public`.

- Higgsfield shot: `public/media/hero/higgsfield.mp4`  
  Served at `/media/hero/higgsfield.mp4`. Silent, macro to overhead. The page stays finished without it.
- Poster: `public/media/hero/poster.svg`  
  Generated from [content/loom.ts](content/loom.ts). `npm run dev` and `npm run build` regenerate it. Run `npm run poster` on its own after a geometry change.
- Portrait: `public/media/portrait.jpg`
- Résumé: `public/media/resume.pdf`
- Project stills and clips: add a `media` entry in [content/projects.ts](content/projects.ts), for example `/media/work/forewarned/01.jpg`, and place the file at `public/media/work/forewarned/01.jpg`.

`demoUrl` and `repoUrl` on a project are optional. Set them when a public demo or repository exists.

## Art direction

Open these first:

1. [app/globals.css](app/globals.css) — ivory, indigo, madder, and type
2. [content/media.ts](content/media.ts) — crop and media paths
3. [content/loom.ts](content/loom.ts) — where each motif sits

The poster, the video, and the motif links share one 1200×900 frame (4:3). Crop `x`, `y`, and `scale` nudge the video only, so the shot can be registered to the motifs without moving the links. Leave `scale` at `1` until the footage needs it.

Visitors who prefer reduced motion, and anyone visiting before the mp4 is added, get the poster. The clip is muted, inline, and without controls. It mounts only when the file is present and motion is allowed. The name, navigation, and project links are in the first HTML either way.

## Check the running site

Run `node scripts/verify-routes.mjs` with the site running on port 3000. Pass a different local URL as the first argument to check another port. The check covers the seven pages, project links, case study sections and SVG poster.

## Public portfolio

[Visit Woven Index](https://rudhmilaa.github.io/woven-index/). Pushes to main publish a static export through GitHub Actions. Run `PAGES_BUILD=1 npm run build -- --webpack` to reproduce it locally. The export uses the /woven-index/ project path. Check the published routes and both sets of project links with `node scripts/verify-routes.mjs https://rudhmilaa.github.io/woven-index/`.

### Case study recordings

Run of Show and Forktrace each have a silent desktop clip, a separately recorded phone clip and two full-size screenshots under `public/media/work/`. The clips show real sessions on the public Render services, condensed for viewing. At widths up to 600px the player selects the portrait recording. Playback starts on request. The route check also verifies the media URLs.
