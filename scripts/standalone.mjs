import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { extname } from 'node:path'

// Generate a single local sales preview from the production build.
const read = path => readFileSync('dist' + path, 'utf8')
const mime = { '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
const encode = path => 'data:' + mime[extname(path)] + ';base64,' + readFileSync('dist' + path).toString('base64')
const licenses = readdirSync('dist/licenses')
  .map(file => read('/licenses/' + file).replaceAll('--', '—'))
  .join('\n\n')
const html = read('/index.html')
  .replace(/<link rel="preload"[^>]*>/g, '')
  .replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, path) => '<style>' + read(path) + '</style>')
  .replace(/<script type="module" src="([^"]+)"><\/script>/g, (_, path) =>
    '<script type="module">' + read(path).replaceAll('</script', '<\\/script') + '</script>')
  .replace(/\/(?:images\/[\w-]+\.webp|_astro\/[\w.-]+\.woff2|oak\.svg)/g, encode)
  .replace('</head>', () => '<!--\n' + licenses + '\n--></head>')

writeFileSync(process.argv[2] ?? 'Lone-Oak-Demo.html', html)
