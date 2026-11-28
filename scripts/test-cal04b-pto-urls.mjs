import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {createServer} from 'vite'
import React from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
const baselineBytes=readFileSync(new URL('./fixtures/calendar/historical-pto-2024-2026.json',import.meta.url))
const old=JSON.parse(baselineBytes)
const legacy=JSON.parse(readFileSync(new URL('./fixtures/calendar/synthetic-legacy-slug.json',import.meta.url)))
const s=await createServer({configFile:false,define:{__PRIMARY_SEASON__:'2026'},server:{middlewareMode:true,watch:null,hmr:false},appType:'custom',logLevel:'silent'})
let data,urls,Detail,Card
try{[data,urls,{default:Detail},{default:Card}]=await Promise.all(['/src/data/raceEditions.ts','/src/data/statsPtoRaceUrls.ts','/src/pages/RaceDetailPage.tsx','/src/components/RaceCard.tsx'].map(p=>s.ssrLoadModule(p)))}finally{await s.close()}
const historical=rows=>rows.filter(e=>e.year>=2024&&e.year<=2026)
test('independent pre-CAL fixture provenance and contents are pinned',()=>{
 assert.equal(old.sourceSha,'b97aad29e0468b6ea4a98449ebb7d97e9de12239')
 assert.equal(createHash('sha256').update(baselineBytes).digest('hex'),'d0f0651074b15e34b5a58ca7f438de39f15769429b6daf598595e99270a6e06a')
 assert.equal(old.views.length,87);assert.equal(historical(old.views).length,old.views.length)
 assert.equal(historical(old.editions).length,old.editions.length)
 assert.equal(new Set(old.views.map(e=>e.id)).size,old.views.length)
})
const future=data.raceEditions.filter(e=>e.year===2027)
const url='https://stats.protriathletes.org/race/synthetic-fixture/2027/results'
const fixture={raceId:'t100-spain',year:2027,statsPtoUrl:url,statsPtoVerification:{url,evidenceRef:'SYNTHETIC TEST REVIEW ONLY; not real sporting evidence'}}
test('every2027 edition/view has no inferred URL; baseline slug matches cannot escape guard',()=>{
 assert.ok(future.length>0)
 // Synthetic input proves an established historical slug never authorizes a future URL.
 assert.equal(urls.getStatsPtoUrl(legacy.raceId,legacy.historicalYear),legacy.historicalUrl)
 assert.equal(urls.getStatsPtoUrl(legacy.raceId,legacy.futureYear),undefined)
 assert.equal(urls.resolveEditionStatsPtoUrl({raceId:legacy.raceId,year:legacy.futureYear,statsPtoUrl:legacy.unverifiedUrl}),undefined)
 for(const e of future){assert.equal(e.statsPtoUrl,undefined);assert.equal(urls.getStatsPtoUrl(e.raceId,e.year),undefined);assert.equal(urls.resolveEditionStatsPtoUrl(e),undefined)}
 for(const view of data.allRaceEditionViews.filter(e=>e.year===2027))assert.equal(view.statsPtoUrl,undefined)
 assert.equal(urls.getStatsPtoUrl('challenge-roth',2027),undefined)
})
test('explicit reviewed URL retained exactly; historical slug is not needed',()=>{
 assert.equal(urls.resolveEditionStatsPtoUrl(fixture),url)
 assert.equal(urls.resolveEditionStatsPtoUrl({...fixture,raceId:'synthetic-new-race'}),url)
})
test('supplied string, missing review, empty evidence and mismatched review are not verification',()=>{
 for(const patch of [{statsPtoVerification:undefined},{statsPtoVerification:{url}},{statsPtoVerification:{url,evidenceRef:''}},{statsPtoVerification:{url,evidenceRef:'  '}},{statsPtoVerification:{url:url+'/',evidenceRef:'synthetic'}},{statsPtoUrl:undefined}])assert.equal(urls.resolveEditionStatsPtoUrl({...fixture,...patch}),undefined)
})
test('review cannot admit malformed, foreign, wrong-year or decorated URL',()=>{
 for(const bad of ['bad','https://example.org/race/test/2027/results',url.replace('/2027/','/2026/'),url+'?tracking=1',url+'#fragment',url.replace('https:','http:')])assert.equal(urls.resolveEditionStatsPtoUrl({...fixture,statsPtoUrl:bad,statsPtoVerification:{url:bad,evidenceRef:'synthetic'}}),undefined)
})
test('2024–2026 normalized and presentation URLs exactly match committed history',()=>{
 const actual=rows=>historical(rows).map(e=>[e.id??e.editionId,e.raceId,e.year,e.statsPtoUrl??null])
 const expected=rows=>historical(rows).map(e=>[e.id,e.raceId,e.year,e.url])
 assert.deepEqual(actual(data.raceEditions),expected(old.editions))
 assert.deepEqual(actual(data.allRaceEditionViews),expected(old.views))
 for(const e of historical(old.editions))assert.equal(urls.getStatsPtoUrl(e.raceId,e.year)??null,e.resolverUrl)
 for(const year of [2024,2025,2026])assert.equal(urls.resolveEditionStatsPtoUrl({...fixture,year,statsPtoVerification:undefined}),url) // historical explicit-override behavior unchanged
})
test('Roth historical URL references remain intact',()=>{
 for(const year of [2024,2025,2026]){
  const e=data.raceEditions.find(e=>e.id===`challenge-roth-${year}`),before=historical(old.editions).find(e=>e.id===`challenge-roth-${year}`)
  assert.ok(e.statsPtoUrl);assert.equal(e.statsPtoUrl,before.url)
 }
})
test('all25 future cards/details render without PTO links or unknown URL placeholders',()=>{
 const noOp=()=>{}
 for(const race of data.calendar2027Views){
  const detail=renderToStaticMarkup(React.createElement(Detail,{race,raceEditions:data.allRaceEditionViews,allResults:[],athletes:[],onBack:noOp,onNavigate:noOp,onAthleteClick:noOp}))
  const card=renderToStaticMarkup(React.createElement(Card,{edition:race,...race,onClick:noOp}))
  assert.ok(detail.includes(race.name));assert.ok(card.includes(race.name))
  for(const html of [detail,card]){assert.doesNotMatch(html,/<a\b[^>]*href=["'][^"']*stats\.protriathletes\.org/i);assert.doesNotMatch(html,/href=["'](?:undefined|null)["']/)}
 }
})
