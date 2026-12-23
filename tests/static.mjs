import { resolve, sep } from 'node:path'
import { existsSync } from 'node:fs'

// Test the production files without a web server. Reject any external requests.
export async function loadSite(page) {
  const pages = process.argv.includes('--pages')
  const base = pages ? '/lone-oak-roofing/' : '/'
  const dist = resolve(pages ? 'docs' : 'dist') + sep
  const unexpected = []
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url())
    const file = resolve(dist, url.pathname.slice(base.length) || 'index.html')
    if (
      url.origin !== 'https://roofing.test' ||
      !url.pathname.startsWith(base) ||
      !file.startsWith(dist) ||
      !existsSync(file) ||
      route.request().method() !== 'GET'
    ) {
      unexpected.push(url.href)
      return route.abort()
    }
    return route.fulfill({ path: file })
  })
  await page.goto('https://roofing.test' + base)
  await page.evaluate(() => document.fonts.ready)
  return unexpected
}
