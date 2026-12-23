import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'
import assert from 'node:assert/strict'
import { loadSite } from './static.mjs'

const browser = await chromium.launch(
  process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {},
)
try {
  for (const [width, height] of [
    [1440, 900],
    [768, 1024],
    [390, 844],
    [320, 640],
  ]) {
    const ctx = await browser.newContext({
      viewport: { width, height },
      reducedMotion: 'reduce',
      hasTouch: width < 768,
      isMobile: width < 768,
    })
    const page = await ctx.newPage()
    page.setDefaultTimeout(3500)
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    const unexpected = await loadSite(page)
    console.log('Viewport', width, height)
    const $ = (selector) => page.locator(selector)
    const click = async (selector) => $(selector).click()
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width)
    assert.equal(
      await page.evaluate(() =>
        Array.from(document.querySelectorAll('a[href^="#"]')).every((el) =>
          document.querySelector(el.hash),
        ),
      ),
      true,
    )
    assert.equal(await $('a[href^="tel:"]').count(), 5)
    assert.equal(await $('.dock').isVisible(), width < 768)
    assert.equal(await $('h1').count(), 1)
    assert.equal(
      await page.evaluate(async () => {
        await Promise.all(
          Array.from(document.images).map(async (img) => {
            img.loading = 'eager'
            await img.decode()
          }),
        )
        return document.fonts.check('800 44px Barlow') && document.fonts.check('16px DM')
      }),
      true,
    )
    async function audit() {
      const { violations } = await new AxeBuilder({ page }).analyze()
      assert.deepEqual(
        violations.map((v) => [v.id, v.nodes.map((n) => n.target), v.nodes[0].failureSummary]),
        [],
      )
    }
    await audit()
    await click('.demo')
    assert(await $('dialog').isVisible())
    await page.keyboard.press('Escape')
    assert(await $('dialog').isHidden())
    for (const [step, count] of [
      [-1, '03'],
      [1, '01'],
      [1, '02'],
      [1, '03'],
      [1, '01'],
    ]) {
      await click('[data-step="' + step + '"]')
      assert.equal(await $('.counter b').innerText(), count)
    }
    if (width <= 1050) await click('.menu-switch')
    await click('.services-nav button')
    await page.keyboard.press('Escape')
    assert(await $('#service-menu').isHidden())
    await click('.services-nav button')
    await click('[data-choice="2"]')
    assert(
      await $('.service-list details')
        .nth(2)
        .evaluate((el) => el.open),
    )
    assert(await $('#service-menu').isHidden())
    if (width <= 1050) assert(await $('#nav').isHidden())
    for (const i of [3, 4, 0, 1, 2]) {
      await $('.service-list summary').nth(i).click()
      await page.waitForFunction(
        (i) => document.querySelectorAll('.service-photo img')[i].classList.contains('active'),
        i,
      )
      assert.equal(await $('.service-list details[open]').count(), 1)
    }
    await click('.service-list details[open] a')
    assert.equal(await $('#service').inputValue(), 'Storm Damage Repair')
    await $('#service').selectOption('')
    await click('form button')
    assert.equal(await $('[aria-invalid="true"]').count(), 4)
    assert.equal(
      await $('form input')
        .first()
        .evaluate((el) => document.activeElement === el),
      true,
    )
    await $('form input').first().fill('Taylor Sample')
    await $('input[type=tel]').fill('111')
    await $('input[inputmode=numeric]').fill('AB123')
    await $('#service').selectOption({ label: 'Roof Repair' })
    await click('form button')
    assert.equal(await $('[aria-invalid="true"]').count(), 2)
    await $('input[type=tel]').fill('(512) 555-0100')
    await $('input[inputmode=numeric]').fill('78701')
    const traffic = []
    page.on('request', (req) => traffic.push(req.url()))
    await click('form button')
    await $('.success').waitFor()
    assert.deepEqual(traffic, [])
    assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0)
    assert.equal(await $('form input').first().inputValue(), '')
    if (width === 390) await audit()
    await click('.success button')
    assert(await $('form').isVisible())
    for (const faq of await $('#faq summary').all()) {
      await faq.press('Enter')
      assert(await faq.evaluate((el) => el.parentElement.open))
      await faq.press('Space')
      assert(!(await faq.evaluate((el) => el.parentElement.open)))
    }
    for (const slider of await $('.comparison input').all()) {
      await slider.press('ArrowRight')
      assert.equal(await slider.inputValue(), '51')
      await slider.press('End')
      assert.equal(await slider.inputValue(), '100')
      await slider.press('Home')
      assert.equal(await slider.inputValue(), '0')
      await slider.evaluate((el) => el.scrollIntoView({ block: 'center' }))
      const box = await slider.boundingBox()
      const x = box.x + box.width * 0.73,
        y = box.y + box.height * 0.5
      if (width < 768) await page.touchscreen.tap(x, y)
      else await page.mouse.click(x, y)
      assert(Math.abs(Number(await slider.inputValue()) - 73) < 5)
    }
    if (width < 768) {
      await click('.dock .btn')
      await page.waitForFunction(() => document.querySelector('form').getBoundingClientRect().top < 80)
    }
    assert.deepEqual(unexpected, [])
    assert.deepEqual(errors, [])
    console.log('Passed interactions, network checks and axe scan')
    await ctx.close()
  }
} finally {
  await browser.close()
}
