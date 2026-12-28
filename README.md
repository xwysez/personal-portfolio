# Portfolio

Astro site with React for the interactive parts.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # type check, then output to dist/
```

## Replace before launch

- [ ] `src/data/site.ts`: name, email, headline, about text, tools, links
- [ ] `src/content/projects/*.md`: one file per project; remove `sample: true` when it is real
- [ ] `src/components/ProjectVisual.astro`: drawn placeholders, swap for screenshots
- [ ] Portrait in `src/pages/index.astro`
- [ ] Set `draft: false` in `src/data/site.ts` so search engines can index the site

The demo's workflows are in `src/components/demo/scenarios.ts`.
