import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import {createServer} from 'vite'
import {parseStatsPtoResults,proposeResults} from './import-race-results.mjs'
import {selectEditions} from './prepare-sports-update.mjs'
const html=await fs.readFile('scripts/fixtures/result-imports/qatar-2026-multidate.html','utf8')
const header='<b>Dates:</b> 11 Dec 2026 (FPRO) | 12 Dec 2026 (MPRO)'
assert.ok(html.includes(header))
const parsed=parseStatsPtoResults(html)
const url='https://stats.protriathletes.org/race/qatar-t100/2026/results'
const server=await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom',logLevel:'silent'})
const {allRaceEditionViews,raceEditions}=await server.ssrLoadModule('/src/data/raceEditions.ts')
const {normalizeRaceGender}=await server.ssrLoadModule('/src/utils/raceGender.ts')
const {isRaceFinished}=await server.ssrLoadModule('/src/utils/raceDate.ts')
await server.close()
const edition=allRaceEditionViews.find(e=>e.editionId==='t100-qatar-2026')
const select=(p=parsed,e=edition)=>selectEditions([e.editionId],url,[e],p,'2026-12-15')
const replace=value=>parseStatsPtoResults(html.replace(header,value))
test('official snapshot dates normalize FPRO to WPRO and MPRO exactly',()=>assert.deepEqual(parsed.professionalDates,{WPRO:'2026-12-11',MPRO:'2026-12-12'}))
test('single-date source remains supported for same-day combined edition',()=>{const p=replace('<b>Date:</b> 11 Dec 2026');select(p,{...edition,professionalDates:undefined});assert.deepEqual(p.dates,['11 Dec 2026'])})
test('combined edition requires both corresponding professional days',()=>assert.equal(select().length,1))
test('reversed dates and WPRO spelling retain mapping',()=>select(replace('<b>Dates:</b> 12 Dec 2026 (MPRO) | 11 Dec 2026 (WPRO)')))
for(const key of ['men','women'])test(`incorrect ${key} date rejected despite opposite match`,()=>assert.throws(()=>select(parsed,{...edition,professionalDates:{...edition.professionalDates,[key]:'2026-12-10'}}),/Source date/))
test('shared start alone cannot validate distinct days',()=>assert.throws(()=>select(parsed,{...edition,professionalDates:undefined}),/MPRO/))
test('missing requested gender rejected',()=>assert.throws(()=>select(replace('<b>Dates:</b> 11 Dec 2026 (FPRO)')),/MPRO/))
for(const value of ['11 Dec 2026 (FPRO) | 12 Dec 2026 (FPRO)','11 Dec 2026 (FPRO) | 11 Dec 2026 (WPRO)','32 Dec 2026 (FPRO)','12/11/2026 (FPRO)','11 Dec 2026 (PRO)','11 Dec 2026','11 Dec 2026 (FPRO) |'])test(`reject malformed/ambiguous header ${value}`,()=>assert.throws(()=>replace('<b>Dates:</b> '+value)))
test('multiple source date headers rejected',()=>assert.throws(()=>replace(header+'<div><b>Date:</b> 11 Dec 2026</div>')))
for(const [gender,group] of [['WPRO','W'],['MPRO','M']])test(`single ${gender} validates only its corresponding day`,()=>{const p={...parsed,groups:parsed.groups.filter(g=>g.gender===group)};select(p,{...edition,gender});assert.throws(()=>select(p,{...edition,gender,professionalDates:{women:'2026-12-12',men:'2026-12-11'}}))})
test('single-date mismatch and invalid calendar date rejected',()=>{assert.throws(()=>select(replace('<b>Date:</b> 10 Dec 2026')));assert.throws(()=>replace('<b>Date:</b> 31 Feb 2026'))})
test('URL, year, future date and unknown edition checks preserved',()=>{assert.throws(()=>select(parsed,{...edition,statsPtoUrl:url+'x'}));assert.throws(()=>select(parsed,{...edition,dateISO:'2025-12-11'}));assert.throws(()=>select(parsed,{...edition,professionalDates:{women:'2026-12-11',men:'2026-12-16'}}));assert.throws(()=>selectEditions(['missing'],url,[edition],parsed))})
test('one stable Qatar edition, metadata preserved and ALL unchanged',()=>{assert.equal(allRaceEditionViews.filter(e=>e.editionId===edition.editionId).length,1);assert.equal(edition.id,26);assert.equal(edition.raceId,'t100-qatar');assert.equal(edition.dateISO,'2026-12-11');assert.equal(edition.date,'11–12 декабря');assert.deepEqual(raceEditions.find(e=>e.id===edition.editionId).professionalDates,edition.professionalDates);assert.equal(normalizeRaceGender('ALL'),'ALL');assert.throws(()=>select(parsed,{...edition,gender:'ALL'}),/coverage/);assert.equal(isRaceFinished(edition),true)})
test('both result groups retain the same existing edition linkage',()=>{const athletes=parsed.groups.flatMap(g=>g.rows.map(r=>r.result)).map((r,i)=>({id:i+1,nameEn:r.athleteName,gender:r.gender,countryCode:r.countryCode}));const proposal=proposeResults(parsed,[edition],[],athletes,s=>s);assert.equal(proposal.rows.length,43);assert.deepEqual([...new Set(proposal.rows.map(r=>r.raceEditionId))],[edition.editionId]);assert.deepEqual([...new Set(proposal.rows.map(r=>r.gender))].sort(),['M','W'])})
