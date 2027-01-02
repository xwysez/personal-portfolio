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
| Certificate | `src/assets/certificates/<id>.png` | 1600 × 1130 |
| Résumé | `public/resume.pdf` | |

`<project>` is the name of the project's file, for example `inbox-triage`. Until a picture exists, a drawn placeholder shows. If you add only `desktop.png`, the phone is left out.

## Adding a project

Copy `src/content/projects/_template.md`, give it a new name without the underscore, and fill it in. It joins the gallery automatically.

- `order` decides its place. The first three show right away, the rest behind "Show all".
- `client` marks it as client work and puts it under that filter. Leave it out for your own projects. Ask before naming a client, or describe them, such as "A dental clinic".
- `tagline`, `points` and `color` are used on its card and in its picture panel.
- `quote` shows a testimonial. Use real ones only.

## Replace before launch

- [ ] `src/data/site.ts`: name, email, intro, facts, about, experience, links
- [ ] `src/data/skills.ts`: keep only skills you can talk about in an interview
- [ ] `src/content/projects/`: real projects
- [ ] `src/data/certificates.ts`: your certifications, and only mark them `earned` once you have them
- [ ] Your photo, screenshots and résumé
- [ ] Set `draft: false` in `src/data/site.ts` so search engines can index the site

The demo's workflows are in `src/components/demo/scenarios.ts`.
