import { chromium } from '@playwright/test'
import { spawn } from 'node:child_process'
import { setTimeout as wait } from 'node:timers/promises'
const host = '127.0.0.1',
  port = '3214'
const server = spawn(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'start', '-H', host, '-p', port],
  { stdio: 'inherit' },
)
let browser
try {
  const link = 'http://' + host + ':' + port + '/guide'
  for (let i = 0; i < 80; i++) {
    if (server.exitCode !== null) throw Error('Next.js exited unexpectedly')
    if (
      await fetch(link)
        .then((r) => r.ok)
        .catch(() => false)
    )
      break
    await wait(400)
  }
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined })
  const page = await browser.newPage()
  const res = await page.goto(link, { waitUntil: 'networkidle' })
  if (!res.ok()) throw Error('Cannot load guide')
  await page.emulateMedia({ media: 'print' })
  await page.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(Array.from(document.images, (i) => i.decode()))
  })
  await page.pdf({
    path: 'public/paperlab-2027.pdf',
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
    outline: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate:
      '<div style="font:9px monospace;color:#605f56;margin:0 18mm;width:100%;display:flex;justify-content:space-between"><span>PAPERLAB &nbsp; / &nbsp; AI RESEARCH FROM ZERO &nbsp; · &nbsp; 2027</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
  })
} finally {
  await browser?.close()
  server.kill()
}
