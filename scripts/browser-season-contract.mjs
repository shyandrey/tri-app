import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

// Expected values come from the retained approved CAL inventory, never rendered output.
const bytes = readFileSync(new URL('./fixtures/calendar/integrity/preview-d0afedc-views.json', import.meta.url))
assert.equal(createHash('sha256').update(bytes).digest('hex'), 'd668e9371fc4812d05fa04da27d985bb61ca8bd50bd6a054894c6c9ce4b0375c')
export const previewCalendar = JSON.parse(bytes).filter(r => r.year === 2027).sort((a, b) => a.dateISO.localeCompare(b.dateISO))
assert.equal(previewCalendar.length, 25)
assert.deepEqual(['IRONMAN Pro Series', 'Triathlon World Tour', 'Challenge'].map(series => previewCalendar.filter(r => r.series === series).length), [16, 8, 1])
export const historicalUpcoming = ['ironman-world-championship-kona-2026', 't100-dubai-2026', 't100-qatar-2026']
export async function verifySeasonProfile(base) {
  const profile = process.env.TRI_SEASON_PROFILE
  assert.ok(['production', 'preview2027'].includes(profile), 'Set TRI_SEASON_PROFILE explicitly to production or preview2027')
  const response = await fetch(new URL('/season.json', base), { cache: 'no-store', signal: AbortSignal.timeout(5000) })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { profile, primarySeason: profile === 'production' ? 2026 : 2027 }, 'Served build must match the independently requested profile')
  return profile
}
