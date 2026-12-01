#!/usr/bin/env node
/**
 * Build Storybook, serve static output, run Playwright visits + axe.
 * Story `play` functions execute automatically in the iframe; we fail on play/runtime errors.
 */
import { spawn } from 'node:child_process'
import { createServer } from 'node:http'
import {
  createReadStream,
  existsSync,
  mkdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright'
import { injectAxe, checkA11y } from 'axe-playwright'
import { ROOT, fail, ok } from './_shared.mjs'

const STATIC_DIR = path.join(ROOT, 'storybook-static')
const HOST = '127.0.0.1'
const INTERACTIONS_RESULT_PATH = path.join(ROOT, '.tmp/interactions-result.json')

function writeInteractionsResult(payload) {
  mkdirSync(path.dirname(INTERACTIONS_RESULT_PATH), { recursive: true })
  writeFileSync(`${INTERACTIONS_RESULT_PATH}`, `${JSON.stringify(payload, null, 2)}\n`, 'utf8')
}

function run(command, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: ROOT,
      stdio: 'inherit',
      shell: process.platform === 'win32',
      env: { ...process.env, ...opts.env },
    })
    child.on('exit', (code) => {
      if (code === 0) resolve()
      else reject(new Error(`${command} ${args.join(' ')} exited ${code}`))
    })
  })
}

function contentType(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  return (
    {
      '.html': 'text/html; charset=utf-8',
      '.js': 'text/javascript; charset=utf-8',
      '.mjs': 'text/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.map': 'application/json',
      '.woff': 'font/woff',
      '.json': 'application/json',
      '.svg': 'image/svg+xml',
      '.png': 'image/png',
      '.woff2': 'font/woff2',
    }[ext] || 'application/octet-stream'
  )
}

function startStaticServer(port) {
  const server = createServer((req, res) => {
    const raw = decodeURIComponent((req.url || '/').split('?')[0])
    const relative = raw === '/' ? 'index.html' : raw.replace(/^\/+/, '')
    let filePath = path.resolve(STATIC_DIR, relative)
    if (!filePath.startsWith(path.resolve(STATIC_DIR))) {
      res.writeHead(403)
      res.end('Forbidden')
      return
    }
    if (existsSync(filePath) && statSync(filePath).isDirectory()) {
      filePath = path.join(filePath, 'index.html')
    }
    if (!existsSync(filePath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain' })
      res.end('Not found')
      return
    }
    res.writeHead(200, { 'Content-Type': contentType(filePath) })
    createReadStream(filePath).pipe(res)
  })

  return new Promise((resolve, reject) => {
    server.once('error', reject)
    server.listen(port, HOST, () => resolve(server))
  })
}

async function listenOnFreePort() {
  const preferred = Number(process.env.STORYBOOK_TEST_PORT || 6007)
  const candidates = [preferred, 6007, 6008, 6009, 6010, 0]
  let lastError
  for (const port of candidates) {
    try {
      const server = await startStaticServer(port)
      const address = server.address()
      const resolved = typeof address === 'object' && address ? address.port : port
      return { server, port: resolved }
    } catch (err) {
      lastError = err
    }
  }
  throw lastError || new Error('Could not bind Storybook test server')
}

function loadComponentStories() {
  const indexPath = path.join(STATIC_DIR, 'index.json')
  if (!existsSync(indexPath)) {
    throw new Error('storybook-static/index.json missing')
  }
  const index = JSON.parse(readFileSync(indexPath, 'utf8'))
  const entries = index.entries || index
  const stories = []
  for (const [id, entry] of Object.entries(entries)) {
    if (!entry || entry.type === 'docs') continue
    const title = entry.title || ''
    if (!title.startsWith('Components/')) continue
    stories.push({
      id,
      title,
      name: entry.name || id,
    })
  }
  return stories.sort((a, b) => a.id.localeCompare(b.id))
}

async function main() {
  const indexHtml = path.join(STATIC_DIR, 'index.html')
  if (process.env.STORYBOOK_SKIP_BUILD === '1' && existsSync(indexHtml)) {
    console.log('Skipping Storybook build (STORYBOOK_SKIP_BUILD=1)')
  } else {
    console.log('Building Storybook for interaction checks…')
    await run('npm', ['run', 'build-storybook'], {
      env: { STORYBOOK_BASE_PATH: '/' },
    })
  }

  if (!existsSync(indexHtml)) {
    fail('storybook-static/index.html missing after build')
    process.exit(1)
  }

  const stories = loadComponentStories()
  if (stories.length === 0) {
    fail('No Components/* stories found in index.json')
    process.exit(1)
  }

  const { server, port } = await listenOnFreePort()
  ok(`Serving storybook-static at http://${HOST}:${port}`)
  ok(`Running ${stories.length} component story visits`)

  const browser = await chromium.launch({ headless: true })
  const page = await browser.newPage()
  let failed = 0
  const pageErrors = []

  page.on('pageerror', (err) => {
    pageErrors.push(String(err.message || err))
  })

  async function assertDocsPage(docsId, expectText) {
    pageErrors.length = 0
    const url = `http://${HOST}:${port}/iframe.html?id=${encodeURIComponent(docsId)}&viewMode=docs`
    await page.goto(url, { waitUntil: 'networkidle' })
    // Docs mode keeps #storybook-root hidden; content lives in .sbdocs / error display.
    await page.waitForFunction(
      () => {
        const err = document.querySelector('.sb-show-errordisplay #error-message')
        const errVisible =
          err && window.getComputedStyle(err).display !== 'none' && (err.textContent || '').trim()
        const docs = document.querySelector('.sbdocs, .sbdocs-wrapper, article.sbdocs')
        return Boolean(errVisible || (docs && docs.textContent && docs.textContent.trim().length > 0))
      },
      { timeout: 15000 },
    )
    await new Promise((r) => setTimeout(r, 200))

    const status = await page.evaluate((needle) => {
      const err = document.querySelector('.sb-show-errordisplay #error-message')
      const visibleError =
        err && window.getComputedStyle(err).display !== 'none' ? err.textContent : null
      const body = document.body ? document.body.innerText : ''
      return {
        visibleError,
        hasNeedle: body.includes(needle),
        snippet: body.slice(0, 240),
      }
    }, expectText)

    if (status.visibleError) {
      fail(`${docsId}: docs error - ${status.visibleError.slice(0, 200)}`)
      return false
    }
    if (pageErrors.length) {
      fail(`${docsId}: page error - ${pageErrors[0]}`)
      return false
    }
    if (!status.hasNeedle) {
      fail(`${docsId}: expected docs text “${expectText}” - got: ${status.snippet}`)
      return false
    }
    ok(`${docsId}: docs rendered`)
    return true
  }

  try {
    // Landing docs (Storybook logo / first sidebar item) must load without import-map errors.
    if (!(await assertDocsPage('get-started--docs', 'Install for React apps'))) failed++
    if (!(await assertDocsPage('introduction--docs', 'Simple DS'))) failed++
    // Foundation autodocs galleries (Typography was a blank/spinner regression).
    if (!(await assertDocsPage('foundations-typography--docs', 'Families'))) failed++
    if (!(await assertDocsPage('foundations-color-primitives--docs', 'Brand'))) failed++
    if (!(await assertDocsPage('foundations-color-semantic--docs', 'Background'))) failed++
    if (!(await assertDocsPage('foundations-spacing--docs', 'space-'))) failed++

    for (const story of stories) {
      pageErrors.length = 0
      const url = `http://${HOST}:${port}/iframe.html?id=${encodeURIComponent(story.id)}&viewMode=story`
      try {
        await page.goto(url, { waitUntil: 'networkidle' })
        // Storybook may keep the root attached but not "visible" while play/decorators settle.
        await page.waitForSelector('#storybook-root', { state: 'attached', timeout: 15000 })
        await page.waitForFunction(
          () => {
            const root = document.querySelector('#storybook-root')
            const err = document.querySelector('.sb-show-errordisplay #error-message')
            const errVisible =
              err &&
              window.getComputedStyle(err).display !== 'none' &&
              (err.textContent || '').trim()
            return Boolean(errVisible || (root && root.childElementCount > 0))
          },
          { timeout: 15000 },
        )
        // Allow play() to finish
        await new Promise((r) => setTimeout(r, 400))
      } catch (err) {
        fail(`${story.id}: load - ${String(err.message || err).split('\n')[0]}`)
        failed++
        continue
      }

      const status = await page.evaluate(() => {
        const root = document.querySelector('#storybook-root')
        const err = document.querySelector('.sb-show-errordisplay #error-message')
        const visibleError =
          err && window.getComputedStyle(err).display !== 'none' ? err.textContent : null
        return {
          hasRoot: !!root,
          hasContent: !!(root && root.childElementCount > 0),
          visibleError,
        }
      })

      if (status.visibleError) {
        fail(`${story.id}: story error - ${status.visibleError.slice(0, 200)}`)
        failed++
        continue
      }
      if (!status.hasContent) {
        fail(`${story.id}: #storybook-root rendered empty`)
        failed++
        continue
      }
      if (pageErrors.length) {
        fail(`${story.id}: page error - ${pageErrors[0]}`)
        failed++
        continue
      }

      try {
        await injectAxe(page)
        await checkA11y(page, '#storybook-root', {
          detailedReport: true,
          detailedReportOptions: { html: false },
          // Color contrast for semantic fills is gated via Foundations aliases + check:figma.
          // Keep structural a11y (names, roles, labels) as a hard CI failure here.
          axeOptions: {
            rules: {
              'color-contrast': { enabled: false },
            },
          },
        })
      } catch (err) {
        fail(`${story.id}: a11y - ${String(err.message || err).split('\n')[0]}`)
        failed++
      }
    }
  } finally {
    await browser.close()
    server.close()
  }

  writeInteractionsResult({
    generatedAt: new Date().toISOString(),
    storyCount: stories.length,
    failed,
    pass: failed === 0,
    axe: failed === 0 ? 'pass' : 'fail',
  })

  if (failed === 0) {
    ok(`interaction + a11y passed for ${stories.length} component stories`)
  } else {
    console.error(`\ncheck:interactions failed with ${failed} issue(s)`)
    process.exit(1)
  }
}

main().catch((err) => {
  fail(String(err.message || err))
  process.exit(1)
})
