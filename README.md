# Lone Oak Roofing

A static Astro sales demonstration for a fictional Austin and Central Texas contractor. The site uses TypeScript, Tailwind CSS, Lucide, GSAP and native browser controls. It has no server functions, tracking, external fonts, or form receiver.

[GitHub Pages demo](https://mohamedtalaat23.github.io/lone-oak-roofing/) · [Cloudflare Pages demo](https://lone-oak-roofing.pages.dev/)

## GitHub Pages

GitHub Pages publishes `main` from `/docs`. Run `pnpm build:pages` and `pnpm test:pages` after source changes, then commit the generated `docs/` files alongside the source and push to `main`. The build writes `docs/.nojekyll` to preserve Astro’s asset directory. If you fork this repository, adjust the origin and base path in `scripts/pages.mjs` and the test path in `tests/static.mjs`.

## Show the demo

Use the live link above or generate and open the separate `Lone-Oak-Demo.html` file in a modern browser, even offline. Try **Services → Storm Damage Repair → Get a free estimate**. Enter **Taylor Sample**, **(512) 555-0100** and **78701**. Submit to see the confirmation, then try another estimate. Drag either project comparison or focus its slider and use the arrow keys.

The demo number uses a fictional 555 number. The call links open the device dialer. The images are AI-generated. Projects and testimonials are examples. The form validates locally, clears inputs on success, and never sends or persists form data. Use sample values only.

## Develop

Use Node.js 24 and pnpm 11. From the project folder run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

- `src/company.ts` contains company details, phone links, service areas, service descriptions, hero copy, projects and sample testimonials.
- `src/pages/index.astro` controls page order, metadata, FAQs and process copy.
- `src/components/` contains navigation, hero, services, comparisons and the estimate form.
- `src/styles/` holds font declarations, palette, shared rules and responsive layouts.
- Replace `public/oak.svg` and `public/images/` for a new brand. Keep the before and after images in each pair aligned and the same size. Update the alt text when changing subjects.

## Verify and build

```sh
pnpm check
pnpm build
pnpm exec playwright install chromium
pnpm test
pnpm preview
```

For installed Google Chrome, set the environment variable `BROWSER_CHANNEL` to `chrome` instead of installing Chromium. The Playwright suite serves the production files through request interception. It rejects unexpected requests, checks keyboard and touch controls, validates form behavior and runs axe at four viewport sizes. Automated scans do not cover all accessibility needs.

To regenerate the offline copy after building, run `node scripts/standalone.mjs`. The resulting HTML bundles images, licenses, fonts, CSS and JavaScript. Use the regular static build for hosting.

## Cloudflare Pages

The production site is a direct upload. Run `pnpm build` and `pnpm test`, then `pnpm dlx wrangler@4 pages deploy dist --project-name lone-oak-roofing --branch main` while signed in to the owning Cloudflare account. GitHub pushes do not update this copy automatically. The included Wrangler configuration is for optional Workers hosting, so Pages uses the explicitly supplied `dist` folder.

## Optional Cloudflare Workers Static Assets

The included `wrangler.jsonc` points to `./dist`. Serve the build at the domain root. No adapter, Worker code or environment secrets are required. Use `pnpm dlx wrangler deploy` after building to deploy the latest static files to the signed-in Cloudflare account. The [Cloudflare Astro guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/#if-you-have-a-static-site) describes static hosting.

The demo deliberately disables indexing in the page metadata and `public/_headers`. Its form has no named inputs, uses a non-network method and blocks form submissions in the hosted content security policy. Before a real business launch, replace all sample material with verified content and authorized photos, review metadata, and implement a separate consent and lead-handling workflow. Revisit the demo labels, headers and indexing only after those changes.

## Assets

DM Sans and Barlow Condensed are self-hosted. Font, icon and Tailwind license notices are in `public/licenses/`. GSAP retains its package license notice and is subject to the [GSAP standard license](https://gsap.com/standard-license/).
