// Runs after `vite build`: writes a real HTML file for every page, so search
// engines get each page's own title, description, schema and text without
// running JavaScript. Also writes sitemap.xml and robots.txt.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssrDir = path.join(dist, '.ssr')
const { render, allRoutes, getSeo, SITE_URL } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function put(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`)
  return html.replace(pattern, () => value)
}

for (const route of allRoutes) {
  const seo = getSeo(route)
  if (!seo.found) throw new Error(`No page for ${route}`)
  const schema = JSON.stringify(seo.schema).replace(/</g, '\\u003c')
  let html = template
  html = put(html, /<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>
    <link rel="canonical" href="${seo.canonical}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${esc(seo.title)}" />
    <meta property="og:description" content="${esc(seo.description)}" />
    <meta property="og:url" content="${seo.canonical}" />
    <meta property="og:image" content="${SITE_URL}/main-logo.jpg" />`)
  html = put(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(seo.description)}" />`)
  html = put(html, /<script type="application\/ld\+json" id="ld-json">[\s\S]*?<\/script>/, `<script type="application/ld+json" id="ld-json">${schema}</script>`)
  html = put(html, /<div id="root"><\/div>/, `<div id="root">${render(route)}</div>`)
  const dir = path.join(dist, route)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), html)
}

// Unknown addresses get a real 404; the app then shows its "Page not found" screen.
fs.writeFileSync(path.join(dist, '404.html'), put(template, /<\/head>/, '  <meta name="robots" content="noindex" />\n  </head>'))

fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes.map((r) => `  <url><loc>${SITE_URL}${r}</loc></url>`).join('\n')}
</urlset>
`)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${allRoutes.length} pages`)
