# Krishna Kumar Mahato — Finance Portfolio

Personal portfolio site built with **React + Vite + Tailwind CSS + Recharts**, deployed
automatically to **GitHub Pages**. All content lives in the [`/content`](content) folder —
routine updates never require touching code.

---

## Editing content (day-to-day)

| What | File |
| --- | --- |
| Name, tagline, intro, links, CV filename | [`content/profile.json`](content/profile.json) |
| About Me text | [`content/about.md`](content/about.md) (Markdown) |
| Degrees / institutions / dates | [`content/education.json`](content/education.json) |
| Skills + proficiency (0–100) | [`content/skills.json`](content/skills.json) |
| Projects — one file each | [`content/projects/*.md`](content/projects) |
| Downloadable CV | replace `public/cv.pdf` |
| Images used in project write-ups | drop into `public/images/`, reference as `/images/name.png` |

### Adding a new project

Create one Markdown file in `content/projects/`, e.g. `content/projects/tesla-dcf.md`:

```markdown
---
title: Tesla DCF Valuation
category: Equity Research   # colors/groups the project card
date: 2026-03               # YYYY-MM, used for sorting and display
summary: One-line summary shown on the card.
tags: [DCF, WACC]
chart:                      # optional — the project's own chart on its page
  type: bar                 # bar | line | area | pie
  title: Implied value per share by method (€)
  data:
    - { label: DCF, value: 48.2 }
    - { label: Comps, value: 44.5 }
    - { label: Market price, value: 39.0 }
---

Full write-up in Markdown here. Headings, tables, lists, and images all work:

![Sensitivity table](/images/tesla-sensitivity.png)
```

Save the file — that's it. The site auto-discovers every `.md` file in that folder:
it appears as a card under its category's subsection in Projects (categories like
"Financial Model", "Quantitative Model", "Python" become subsections automatically —
a new category name creates a new subsection), gets its own page at `/projects/tesla-dcf`
(with its chart rendered from the `chart:` data), and is added to `sitemap.xml` on the
next build. The filename becomes the URL slug. The `chart:` block is optional — leave it
out and the page simply shows the write-up.

To remove a project, delete its file.

---

## Running locally

```bash
npm install     # first time only
npm run dev     # http://localhost:5173 — hot-reloads when you save any /content file
npm run build   # production build into /dist (also generates sitemap.xml, robots.txt, 404.html)
npm run preview # serve the production build locally
```

---

## One-time GitHub Pages setup

1. **Rename the GitHub account** (one time): GitHub → Settings → Account →
   Change username → **`krishna-kumar-mahato`**. A Pages user-site URL always equals
   the username, so this is what makes the address your name.

2. **Create the repo.** For the clean URL `https://krishna-kumar-mahato.github.io`,
   the repo must be named exactly **`krishna-kumar-mahato.github.io`** (a *user site*).
   Vite's `base` is already `'/'` for this case.
   - *Alternative — project repo* (URL `https://krishna-kumar-mahato.github.io/<repo>/`):
     edit `vite.config.js` and switch to the commented `base: '/<repo-name>/'` line.

3. **Site URL** (used for sitemap, robots.txt, and social previews) is already set to
   `https://krishna-kumar-mahato.github.io` in `package.json` (`homepage`) and in the
   Open Graph / Twitter meta tags in `index.html`. If the username ever changes, update
   it in those two files.

4. **Push the code** (the local repo and first commit already exist):

   ```bash
   git remote add origin https://github.com/krishna-kumar-mahato/krishna-kumar-mahato.github.io.git
   git push -u origin main
   ```

5. **Flip one setting:** on GitHub, open the repo → **Settings → Pages → Build and
   deployment → Source → select "GitHub Actions"**.

That's the whole setup. The included workflow
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) builds and deploys on
every push.

## Publishing updates (every time after that)

```bash
git add -A
git commit -m "Add new project"
git push
```

GitHub Actions rebuilds and redeploys automatically (~1–2 minutes; watch progress in the
repo's **Actions** tab). Your PC does not need to be running — the site is always on.

### How deep links keep working

GitHub Pages doesn't know about client-side routes, so a direct visit to
`/projects/hugo-boss` would normally 404. The build copies `index.html` to `404.html`,
so Pages serves the app for unknown paths and React Router renders the right page.
Project URLs stay real, path-based links (no `#/` hash routing), which search engines
can crawl — every project is also linked as a plain `<a>` in the list under the graph
and listed in `sitemap.xml`.

---

## Google Search Console (get the site on Google)

1. Go to [search.google.com/search-console](https://search.google.com/search-console)
   and add a **URL prefix** property: `https://krishna-kumar-mahato.github.io/`.
2. Verify ownership — easiest is the **HTML tag** method: copy the `<meta name="google-site-verification" ...>`
   tag it gives you into the `<head>` of `index.html`, push, then click Verify.
3. In the left menu open **Sitemaps**, enter `sitemap.xml`, and submit.
4. Optionally use **URL Inspection → Request indexing** on the homepage to speed the
   first crawl. Indexing typically takes a few days.

---

## Project structure

```
content/            ← EVERYTHING you edit day-to-day
  profile.json        name, tagline, links
  about.md            About Me (Markdown)
  education.json      education timeline
  skills.json         skill bars
  projects/           one .md per project (frontmatter + write-up)
public/             static files served as-is (cv.pdf, favicon, images/)
src/                site code (components, pages, styling)
scripts/postbuild.mjs  sitemap + robots.txt + SPA 404 fix, runs in npm run build
.github/workflows/deploy.yml  auto-deploy to GitHub Pages
```

## Notes

- **Private documents:** `Krishna Mahato.pdf` and `Krishna Mahato_Transcript.pdf` in the
  project root are listed in `.gitignore` so they are never pushed to the public repo.
  The public CV is the deliberate copy at `public/cv.pdf` — remember it is downloadable
  by anyone; consider a version without your home address and phone number.
- **Social preview image (optional):** drop a 1200×630 `og.png` into `public/` to get an
  image in LinkedIn link previews.
