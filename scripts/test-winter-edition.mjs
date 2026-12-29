import test from 'node:test'
import assert from 'node:assert/strict'
import { WINTER_END, winterEditionActive } from '../src/seasonal/winterLifetime.ts'
test('fixed Moscow cutoff is exclusive; no yearly recurrence', () => {
 assert.equal(WINTER_END, Date.parse('2027-01-11T21:00:00Z'))
 assert.equal(winterEditionActive(Date.parse('2026-12-29T12:00:00Z')), true)
 assert.equal(winterEditionActive(WINTER_END - 1), true)
 assert.equal(winterEditionActive(WINTER_END), false)
 assert.equal(winterEditionActive(WINTER_END + 1), false)
 assert.equal(winterEditionActive(Date.parse('2027-12-29T12:00:00Z')), false)
 assert.equal(winterEditionActive(NaN), false)
})

test('shared garland preserves Home ornaments; interior is decorative garland only', async () => {
 const { createServer } = await import('vite')
 const server = await createServer({ server: { middlewareMode: true, watch: null }, appType: 'custom', logLevel: 'silent' })
 try {
  const { createElement } = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const { WinterHeader, WinterInteriorGarland } = await server.ssrLoadModule('/src/seasonal/WinterEdition.tsx')
  const home = renderToStaticMarkup(createElement(WinterHeader))
  const internal = renderToStaticMarkup(createElement(WinterInteriorGarland))
  for (const html of [home, internal]) {
   assert.equal((html.match(/<i /g) ?? []).length, 15)
   assert.ok(html.includes('aria-hidden="true"'))
   assert.ok(html.includes('/winter-2026/garland.svg'))
   assert.equal((html.match(/<button|tabindex=/g) ?? []).length, 0)
  }
  for (const kind of ['ruby', 'gold', 'graphite']) {
   assert.ok(home.includes(`/winter-2026/${kind}.svg`))
   assert.equal(internal.includes(`/winter-2026/${kind}.svg`), false)
  }
 } finally { await server.close() }
})
