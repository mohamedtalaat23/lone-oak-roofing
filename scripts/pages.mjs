import { build } from 'astro'
import { writeFile } from 'node:fs/promises'

// GitHub Pages publishes this directory from the main branch.
await build({
  site: 'https://mohamedtalaat23.github.io',
  base: '/lone-oak-roofing/',
  outDir: './docs',
  trailingSlash: 'always',
})
await writeFile('docs/.nojekyll', '')
