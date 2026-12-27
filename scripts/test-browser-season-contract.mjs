import test from 'node:test'
import assert from 'node:assert/strict'
import { verifySeasonProfile, previewCalendar, historicalUpcoming } from './browser-season-contract.mjs'

test('explicit browser profile matches independent marker; mismatch/HTTP/missing profile fail closed', async () => {
  const originalFetch = globalThis.fetch, originalProfile = process.env.TRI_SEASON_PROFILE
  try {
    for (const [profile, primarySeason] of [['production', 2026], ['preview2027', 2027]]) {
      process.env.TRI_SEASON_PROFILE = profile
      globalThis.fetch = async () => ({ status: 200, json: async () => ({ profile, primarySeason }) })
      assert.equal(await verifySeasonProfile('http://127.0.0.1:5396'), profile)
      globalThis.fetch = async () => ({ status: 200, json: async () => ({ profile, primarySeason: 2028 }) })
      await assert.rejects(verifySeasonProfile('http://127.0.0.1:5396'), /Served build/)
    }
    globalThis.fetch = async () => ({ status: 404 })
    await assert.rejects(verifySeasonProfile('http://127.0.0.1:5396'))
    delete process.env.TRI_SEASON_PROFILE
    await assert.rejects(verifySeasonProfile('http://127.0.0.1:5396'), /explicitly/)
    assert.equal(previewCalendar.length, 25)
    assert.deepEqual(historicalUpcoming, ['ironman-world-championship-kona-2026', 't100-dubai-2026', 't100-qatar-2026'])
  } finally {
    globalThis.fetch = originalFetch
    if (originalProfile === undefined) delete process.env.TRI_SEASON_PROFILE
    else process.env.TRI_SEASON_PROFILE = originalProfile
  }
})
