import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const baseURL = process.env.PORTFOLIO_BASE_URL || 'http://127.0.0.1:5173'
const demos = [
  { title: 'AI Customer Support & Lead Automation', project: 'AI Customer Support & Lead CRM', name: 'customer-support', duration: 114 },
  { title: 'Joblink Tracker', project: 'Joblink Tracker', name: 'joblink', duration: 80 },
  { title: 'Appointment Booking Automation', project: 'Appointment Booking Automation', name: 'appointment-booking', duration: 117.312 },
]
await mkdir('.preview-tools', { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  for (const width of [1440, 768, 390]) {
    const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: 'reduce' })
    const errors = [], youtubeRequests = [], mediaRequests = [], popups = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('popup', popup => popups.push(popup))
    page.on('request', request => {
      if (/youtube|ytimg/.test(request.url())) youtubeRequests.push(request.url())
      if (request.url().includes('/videos/demos/')) mediaRequests.push(request.url())
    })
    await page.goto(`${baseURL}/showcase`, { waitUntil: 'networkidle' })
    await page.locator('.demo-card').first().waitFor()
    assert.equal(await page.locator('.demo-card').count(), 3)
    assert.equal(await page.locator('video, iframe').count(), 0, 'Players are created only when a demo is selected')
    assert.deepEqual(mediaRequests, [], 'The gallery thumbnails do not download the MP4s')
    await page.locator('.demo-card img').evaluateAll(images => Promise.all(images.map(image => image.decode())))
    assert.equal(await page.locator('.demo-card a').count(), 0, 'Featured demos do not redirect to an external player')
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Gallery fits the viewport')
    await page.locator('.project-demos').screenshot({ path: `.preview-tools/local-demos-${width}.png` })

    for (const demo of demos) {
      const trigger = page.getByRole('button', { name: `Watch ${demo.title} demo`, exact: true })
      const poster = `/images/demos/${demo.name}.jpg`
      const source = `/videos/demos/${demo.name}.mp4`
      assert.equal(await page.locator('.demo-card').filter({ has: trigger }).locator('img').getAttribute('src'), poster)
      const range = await page.request.get(`${baseURL}${source}`, { headers: { Range: 'bytes=0-2047' } })
      assert.equal(range.status(), 206, 'Server supports byte ranges for native video seeking')
      assert.match(range.headers()['content-type'], /video\/mp4/)
      assert.equal((await range.body()).length, 2048)
      await trigger.click()
      const dialog = page.locator('dialog.project-preview[open]')
      const video = dialog.locator('video')
      await video.waitFor()
      assert.equal(await video.getAttribute('src'), source)
      assert.equal(await video.getAttribute('poster'), poster)
      assert.equal(await dialog.locator('iframe, a[href*="youtube"]').count(), 0)
      await page.waitForFunction(() => {
        const video = document.querySelector('dialog video')
        return video && video.readyState >= 1 && Number.isFinite(video.duration)
      })
      const metadata = await video.evaluate(video => ({
        duration: video.duration, width: video.videoWidth, height: video.videoHeight,
        controls: video.controls, inline: video.playsInline, paused: video.paused, error: video.error,
      }))
      assert(Math.abs(metadata.duration - demo.duration) < .1)
      assert.equal(metadata.width, 1920)
      assert.equal(metadata.height, 1080)
      assert(metadata.controls && metadata.inline && metadata.paused && !metadata.error, 'Native controls and a paused poster are available')
      if (demo.name === 'customer-support') await page.screenshot({ path: `.preview-tools/local-player-poster-${width}.png` })
      await dialog.getByRole('button', { name: `Play ${demo.project} video`, exact: true }).click()
      await page.waitForFunction(() => {
        const video = document.querySelector('dialog video')
        return video && !video.paused && video.currentTime > .2
      })
      assert.equal(page.url(), `${baseURL}/showcase`, 'Playing keeps the visitor on the website')
      await video.evaluate(video => { video.pause(); video.currentTime = 25; video.volume = .5 })
      await page.waitForFunction(() => {
        const video = document.querySelector('dialog video')
        return video && !video.seeking && video.currentTime >= 25
      })
      assert.equal(await video.evaluate(video => video.volume), .5)
      const handle = await video.elementHandle()
      await dialog.getByRole('button', { name: 'Close preview' }).click()
      await dialog.waitFor({ state: 'detached' })
      assert(await handle.evaluate(video => video.paused), 'Closing pauses playback')
      await handle.dispose()
      assert.equal(await page.locator('video').count(), 0)
      assert(await trigger.evaluate(button => button === document.activeElement), 'Focus returns to the demo button')
    }

    for (const demo of demos.slice(0, 2)) {
      await page.getByRole('button', { name: `Preview ${demo.project}`, exact: true }).click()
      const dialog = page.locator('dialog.project-preview[open]')
      assert.equal(await dialog.locator('video').count(), 0, 'Project galleries still open on Overview')
      await dialog.getByRole('button', { name: 'Watch demo', exact: true }).click()
      assert.equal(await dialog.locator('video').getAttribute('src'), `/videos/demos/${demo.name}.mp4`)
      await dialog.getByRole('button', { name: 'Overview', exact: true }).click()
      assert.equal(await dialog.locator('video').count(), 0, 'Switching tabs removes the player')
      await dialog.getByRole('button', { name: 'Close preview' }).click()
    }
    assert.deepEqual(youtubeRequests, [], 'These demos work without YouTube requests')
    assert.deepEqual(popups, [], 'Playback never opens another tab')
    assert.deepEqual(errors, [], 'No browser runtime errors')
    console.log(`PASS ${width}px: visible posters, all three local MP4s, real playback, seeking, volume, pause/close, gallery tabs and no YouTube navigation`)
    await page.close()
  }
} finally { await browser.close() }
