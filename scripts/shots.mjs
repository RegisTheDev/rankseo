import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const URL = process.env.URL || 'http://localhost:5173/'
const OUT = 'screenshots'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()

async function autoScroll(page) {
  // Scroll down in steps to trigger whileInView / IntersectionObserver reveals,
  // then return to top. once:true reveals stay visible afterwards.
  const height = await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0
      const step = Math.round(window.innerHeight * 0.8)
      const timer = setInterval(() => {
        window.scrollTo(0, y)
        y += step
        if (y >= document.body.scrollHeight) { clearInterval(timer); resolve() }
      }, 120)
    })
    window.scrollTo(0, 0)
    return document.body.scrollHeight
  })
  return height
}

async function shoot(name, { width, height, full }) {
  // reducedMotion:'reduce' → components render their final, visible state
  // (no dependence on IntersectionObserver firing during a full-page capture).
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto(URL, { waitUntil: 'networkidle' })
  const h = await autoScroll(page)
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: !!full })
  await ctx.close()
  console.log('saved', `${OUT}/${name}.png`, '| page height:', h + 'px')
}

await shoot('desktop-hero', { width: 1440, height: 900, full: false })
await shoot('desktop-full', { width: 1440, height: 900, full: true })
await shoot('mobile-full', { width: 390, height: 844, full: true })

await browser.close()
console.log('done')
