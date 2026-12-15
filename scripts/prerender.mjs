// Runs after `vite build` (see "build" in package.json). Renders every route in
// src/config/routes.js to static HTML with its own title, description and
// link-preview tags, so direct links like /work/cense return a real 200 page
// on GitHub Pages (crawlers and link previews included). 404.html is then only
// reached by unknown URLs.
//
// Files are written as <route>.html (dist/work/cense.html), which GitHub Pages
// serves at /work/cense with no redirect. A route that is also a folder of
// other routes (/work) gets <route>/index.html too, so it works either way.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const DIST = resolve('dist')
const SERVER_BUILD = resolve('node_modules/.prerender/entry-server.js')

const { render, routeMeta, ROUTES } = await import(pathToFileURL(SERVER_BUILD).href)
const template = await readFile(join(DIST, 'index.html'), 'utf8')

const escape = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Replaces the content="" of a <meta> found by its name= or property=.
function setMeta(html, key, value) {
  const pattern = new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`)
  if (!pattern.test(html)) throw new Error(`index.html has no <meta> for ${key}`)
  return html.replace(pattern, `$1${escape(value)}$2`)
}

// Meta comes from the page shown (/work shows the home page, so it gets the
// home page's title and its canonical URL).
// The static markup is for crawlers and the moment before the app starts; the
// app then renders the page again (it picks phone or desktop media, which the
// build can't know). So the static copy mustn't fetch media of its own: images
// load lazily and videos neither autoplay nor preload.
function inert(markup) {
  return markup
    .replace(/<img ([^>]*)>/g, (tag, attrs) => `<img loading="lazy" ${attrs.replace(/\s?(loading|fetchPriority)="[^"]*"/gi, '')}>`)
    .replace(/<video ([^>]*)>/g, (tag, attrs) => `<video preload="none" ${attrs.replace(/\s?autoPlay=""/gi, '').replace(/\s?preload="[^"]*"/g, '')}>`)
}

function page(content) {
  const meta = routeMeta(content)
  const image = new URL(meta.image.src, 'https://nikitaradash.com').href
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escape(meta.title)}</title>`)
    .replace('</head>', `  <link rel="canonical" href="${meta.url}" />\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${inert(render(content))}</div>`)
  const tags = {
    description: meta.description,
    'og:url': meta.url,
    'og:title': meta.title,
    'og:description': meta.description,
    'og:image': image,
    'og:image:width': meta.image.width,
    'og:image:height': meta.image.height,
    'og:image:alt': meta.image.alt,
    'twitter:title': meta.title,
    'twitter:description': meta.description,
    'twitter:image': image,
  }
  for (const [key, value] of Object.entries(tags)) html = setMeta(html, key, value)
  return html
}

async function write(file, html) {
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

const paths = ROUTES.map((route) => route.path)
for (const { path, content = path } of ROUTES) {
  const html = page(content)
  if (path === '/') {
    await write(join(DIST, 'index.html'), html)
    continue
  }
  await write(join(DIST, `${path}.html`), html)
  if (paths.some((other) => other.startsWith(`${path}/`))) await write(join(DIST, path, 'index.html'), html)
  console.log(`prerendered ${path}`)
}
console.log('prerendered /')

await rm(dirname(SERVER_BUILD), { recursive: true, force: true })
