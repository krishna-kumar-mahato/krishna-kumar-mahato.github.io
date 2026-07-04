// Runs after `vite build` (see package.json "build" script).
// 1. Copies dist/index.html -> dist/404.html  (GitHub Pages SPA routing fix:
//    direct loads / refreshes of deep links like /projects/hugo-boss serve the
//    app instead of the default 404 page, so React Router can render the route).
// 2. Generates dist/sitemap.xml with the homepage + every project page.
// 3. Generates dist/robots.txt pointing crawlers at the sitemap.
//
// The site URL comes from the "homepage" field in package.json — set it once there.

import { copyFileSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const SITE = (pkg.homepage || 'https://example.com').replace(/\/$/, '')

// --- 404.html (SPA fix) ---
copyFileSync('dist/index.html', 'dist/404.html')

// --- sitemap.xml ---
const projectDir = 'content/projects'
const slugs = readdirSync(projectDir)
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.replace(/\.md$/, ''))

const urls = [
  { loc: `${SITE}/`, lastmod: new Date() },
  ...slugs.map((slug) => ({
    loc: `${SITE}/projects/${slug}`,
    lastmod: statSync(`${projectDir}/${slug}.md`).mtime,
  })),
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod.toISOString().slice(0, 10)}</lastmod>
  </url>`,
  )
  .join('\n')}
</urlset>
`
writeFileSync('dist/sitemap.xml', sitemap)

// --- robots.txt ---
writeFileSync(
  'dist/robots.txt',
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`,
)

console.log(`postbuild: 404.html copied, sitemap.xml (${urls.length} URLs) + robots.txt written for ${SITE}`)
