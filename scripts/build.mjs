// Build a portable React page. No local server or package installation is needed to open it.
import { build } from 'vite'
import { readFile, writeFile, copyFile } from 'node:fs/promises'
import path from 'node:path'

await build({ base: './', build: { cssCodeSplit: false, modulePreload: false } })
const out = path.resolve('dist')
let html = await readFile(path.join(out, 'index.html'), 'utf8')
html = html.replace(/<script id="open-portable">[\s\S]*?<\/script>/, '')
const tags = html.match(/<script[^>]+src="[^"]+\.js"[^>]*><\/script>|<link[^>]+href="[^"]+\.css"[^>]*>/g) || []
if (tags.length !== 2) throw new Error('Check the number of Vite entry files.')
for (const tag of tags) {
  const asset = tag.match(/(?:src|href)="([^"]+)"/)[1]
  const content = await readFile(path.join(out, asset), 'utf8')
  const code = asset.endsWith('.js')
    ? '<script type="module">' + content.replace(/<\/script/gi, '<\\/script') + '</script>'
    : '<style>' + content + '</style>'
  html = html.replace(tag, () => code)
}
for (const name of ['index.html', 'START.html']) await writeFile(path.join(out, name), html)
for (const name of ['weather.html', 'weather-then.html']) await copyFile(name, path.join(out, name))
await writeFile('START.html', html)
console.log('Ready to open START.html')
