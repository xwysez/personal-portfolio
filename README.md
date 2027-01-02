# Portfolio

Astro site with React for the interactive parts.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # type check, then output to dist/
```

## Adding your pictures

Drop files in with these exact names. PNG, JPG, WebP and AVIF all work, and they are resized for you.

| Picture | Where | Good size |
|---|---|---|
| Your photo | `src/assets/me.jpg` | 1000 × 1200, portrait |
| Project on a computer | `src/assets/projects/<project>/desktop.png` | 1600 × 1000 |
| Project on a phone | `src/assets/projects/<project>/phone.png` | 900 × 1900 |
| Extra screenshots | `src/assets/projects/<project>/gallery-1.png`, `gallery-2.png`, … | 1600 wide |
| Résumé | `public/resume.pdf` | |

`<project>` is the name of the project's file, for example `inbox-triage`. Until a picture exists, a drawn placeholder shows. If you add only `desktop.png`, the phone is left out.

## Adding a project

Copy a file in `src/content/projects/`, rename it, and edit the text at the top. `tagline`, `points` and `color` make up its ad in the carousel. Remove `sample: true` when the project is real.

## Replace before launch

- [ ] `src/data/site.ts`: name, email, intro, facts, about, experience, links
- [ ] `src/data/skills.ts`: keep only skills you can talk about in an interview
- [ ] `src/content/projects/`: real projects
- [ ] Your photo, screenshots and résumé
- [ ] Set `draft: false` in `src/data/site.ts` so search engines can index the site

The demo's workflows are in `src/components/demo/scenarios.ts`.
