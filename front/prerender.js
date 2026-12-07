// Runs after `vite build`. Renders each route to static HTML so the page
// content is readable without JavaScript (search engines, LLM tools, curl).
// The browser bundle then hydrates this HTML, so the site behaves the same.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(root, 'dist')
const { render } = await import(path.join(root, 'dist-ssr/entry-server.js'))

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')

const routes = {
  '/': 'index.html',
  '/predict': 'predict/index.html',
}

for (const [url, file] of Object.entries(routes)) {
  const html = template.replace('<div id="root"></div>', `<div id="root" data-route="${url}">${render(url)}</div>`)
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, html)
  console.log(`prerendered ${url} -> dist/${file}`)
}

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
