import { test, expect } from './verified'
import { readFileSync } from 'node:fs'
import { chapters, core, forStage, sources, taskMap } from '../data'
test('the curriculum is connected and has unique resource and task IDs', () => {
  expect(chapters).toHaveLength(12)
  expect(new Set(core).size).toEqual(48)
  expect(new Set(sources.map((r) => r.url)).size).toEqual(sources.length)
  for (const c of chapters) {
    expect(forStage(c.id).length).toBeGreaterThan(1)
    expect(taskMap[c.id].length).toEqual(4)
    expect(c.steps).toHaveLength(4)
  }
})
test('start learning directly, save progress and resume', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Start Learning' }).click()
  await expect(page).toHaveURL(/roadmap$/)
  await page.getByText('Start January').click()
  const check = page.getByRole('checkbox')
  await check.first().check()
  await expect(page.getByLabel('Complete Adam:', { exact: false })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.reload()
  await expect(check.first()).toBeChecked()
  await expect(page.getByText('25% complete').first()).toBeVisible()
  await page.getByText('Next · February').click()
  await expect(page).toHaveURL(/february/)
  await page.goBack()
  await expect(page).toHaveURL(/january/)
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Continue Learning' })).toHaveAttribute(
    'href',
    '/roadmap/january',
  )
})
test('search, save and back up a resource, restore progress', async ({ page }) => {
  await page.goto('/resources')
  await page.getByLabel('Resource type').selectOption({ label: 'Research paper' })
  await page.getByLabel('Topic', { exact: true }).selectOption('january')
  await page.getByLabel('Difficulty').selectOption('Intermediate')
  await page.getByRole('searchbox').fill('kingma')
  await expect(page.locator('.source')).toHaveCount(1)
  await page.getByRole('button', { name: /Bookmark Adam/ }).click()
  await page.getByRole('button', { name: /Complete Adam/ }).click()
  await page.getByText('Clear filters').click()
  await page.getByRole('button', { name: 'Saved', exact: true }).click()
  await expect(page.locator('.source')).toHaveCount(1)
  await page.goto('/roadmap')
  const promise = page.waitForEvent('download')
  await page.getByText('Export JSON').click()
  const backup = readFileSync(await (await promise).path())
  expect(JSON.parse(backup.toString()).done).toEqual(['january'])
  page.once('dialog', (d) => d.accept())
  await page.getByText('Reset progress').click()
  await expect(page.getByText('Progress reset.')).toBeVisible()
  await page
    .locator('input[type=file]')
    .setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{}') })
  await expect(page.getByText(/valid PaperLab/)).toBeVisible()
  page.once('dialog', (d) => d.accept())
  await page
    .locator('input[type=file]')
    .setInputFiles({ name: 'data.json', mimeType: 'application/json', buffer: backup })
  await expect(page.getByText('Backup imported.')).toBeVisible()
  await page.reload()
  await expect(page.getByText(/2% of core tasks/)).toBeVisible()
})
test('interactive experiments and keyboard search', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('slider', { name: 'Hidden layers' }).press('ArrowRight')
  await expect(page.getByText('17 neurons')).toBeVisible()
  await page.getByLabel('Reset experiment').click()
  await expect(page.getByText('13 neurons')).toBeVisible()
  await page.getByRole('button', { name: 'Descent' }).click()
  await page.getByLabel('Learning rate').press('End')
  await expect(page.getByText('0.95')).toBeVisible()
  await page.getByRole('button', { name: 'Attention' }).click()
  await expect(page.getByLabel('Temperature')).toBeVisible()
  await page.keyboard.press('Control+k')
  await page.getByLabel('Search the site').fill('residual')
  await page.locator('.hits a').first().click()
  await expect(page).toHaveURL(/march$/)
})
test.describe('Touch navigation', () => {
  test.use({ viewport: { width: 320, height: 680 }, hasTouch: true, isMobile: true })
  test('switch chapters, complete an optional lesson, toggle theme', async ({ page }, testInfo) => {
    await page.goto('/')
    await page.getByText('Start Learning').tap()
    await expect(page).toHaveURL(/roadmap$/)
    await page.getByRole('button', { name: /Chapters/ }).tap()
    await page.locator('dialog').getByText('Foundations').tap()
    await page.getByRole('checkbox').first().check()
    await expect(page.getByText('6% complete')).toBeVisible()
    await page.getByLabel('Switch to dark mode').tap()
    await page.reload()
    await expect(page.getByLabel('Switch to light mode')).toBeVisible()
    await page.getByLabel('Open menu').tap()
    await page.locator('dialog').getByText('Toolkit').tap()
    await expect(page).toHaveURL(/toolkit/)
    const download = page.waitForEvent('download')
    await page.getByText('Download .md').first().tap()
    expect((await download).suggestedFilename()).toContain('.md')
    await page.goto('/')
    await expect(page.getByLabel('Switch to light mode')).toBeVisible()
    if (process.env.SNAPSHOTS) await page.screenshot({ path: testInfo.outputPath('dark.png') })
  })
})
test('all chapters load with the right paper and a reachable next chapter', async ({ request }) => {
  for (const c of chapters) {
    const result = await request.get('/roadmap/' + c.id)
    expect(result.ok()).toBe(true)
    const body = await result.text()
    expect(body).toContain(c.url)
    expect(body).toContain('Completion checklist')
    expect(body).toContain(chapters[c.num] ? '/roadmap/' + chapters[c.num].id : 'View progress')
  }
})
test('reduced motion, free PDF and social files', async ({ page, request }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByLabel('Play animation')).toBeVisible()
  await page.getByLabel('Play animation').click()
  await expect(page.getByLabel('Pause animation')).toBeVisible()
  await page.goto('/book')
  const pdf = page.waitForEvent('download')
  await page.getByText('Download PDF').click()
  const bytes = readFileSync(await (await pdf).path())
  expect(bytes.subarray(0, 4).toString()).toEqual('%PDF')
  for (const asset of [
    'cover.webp',
    'social.jpg',
    'portrait.jpg',
    'thumbnail.webp',
    'robots.txt',
    'sitemap.xml',
  ]) {
    expect((await request.get('/' + asset)).ok()).toBe(true)
  }
  expect(errors).toEqual([])
})
