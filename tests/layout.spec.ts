import { test, expect } from '@playwright/test'
for (const width of [1440, 1024, 768, 390, 320]) {
  test('Layout at ' + width, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 950 })
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text())
    })
    for (const route of [
      '/',
      '/roadmap',
      '/roadmap/january',
      '/roadmap/foundations',
      '/resources',
      '/toolkit',
      '/book',
      '/about',
      '/guide',
    ]) {
      const response = await page.goto(route)
      expect(response?.ok()).toBe(true)
      await page.evaluate(() => document.fonts.ready)
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      )
      expect.soft(overflow, route).toBeLessThanOrEqual(0)
      if (process.env.SNAPSHOTS)
        await page.screenshot({
          path: testInfo.outputPath((route === '/' ? 'home' : route.split('/').pop()) + '.png'),
        })
    }
    expect(errors).toEqual([])
  })
}
