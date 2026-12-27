import {projectMultiSeasonEditions} from './calendar-integrity-contract.mjs'
import { projectHistoricalBiographies } from './approved-biography-contract.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { createServer } from 'vite'
import { parseCSV, validateRussianName } from './athlete-name-review.mjs'
import { parseStatsPtoResults, proposeResults, proposeEditionSof, validateSourceURL } from './import-race-results.mjs'

const fixtures=await Promise.all(['nice-world-championship-2026','french-riviera-2026','kona-2026'].map(async stem=>{
 const evidence=JSON.parse(await fs.readFile(`scripts/fixtures/result-imports/${stem}.json`,'utf8'))
 const html=await fs.readFile(evidence.snapshot,'utf8')
 return {evidence,html,parsed:parseStatsPtoResults(html)}
}))
for(const {evidence,html,parsed} of fixtures)test(`source replay: ${evidence.title}`,()=>{
 assert.equal(createHash('sha256').update(html).digest('hex'),evidence.sourceSha256)
 assert.deepEqual(parsed.groups,evidence.groups)
})
test('complete professional fields, source spelling, country, splits, points and DNF retained',()=>{
 const [nice,riviera]=fixtures.map(f=>f.parsed)
 assert.deepEqual(nice.groups.map(g=>[g.gender,g.rows.length]),[['W',50],['M',56]])
 assert.deepEqual(riviera.groups.map(g=>[g.gender,g.rows.length]),[['M',20]])
 assert.deepEqual(nice.groups.map(g=>g.rows.filter(r=>r.result.position==='DNF').length),[2,6])
 const winner=riviera.groups[0].rows[0].result
 assert.equal(winner.totalTime,'3:06:24');assert.equal(winner.countryCode,'NZ');assert.equal(winner.seriesPoints,35)
 const dnf=nice.groups[0].rows.at(-1).result
 assert.equal(dnf.position,'DNF');assert.equal(dnf.totalTime,undefined);assert.equal(dnf.bikeTime,undefined)
})
test('DNS/DSQ preserved; unknown status/columns/gender/empty pages fail closed',()=>{
 const html=fixtures[1].html
 for(const status of ['DNS','DSQ'])assert.equal(parseStatsPtoResults(html.replace('<td>DNF</td>',`<td>${status}</td>`)).groups[0].rows.at(-1).result.position,status)
 for(const changed of [html.replace('<td>DNF</td>','<td>UNKNOWN</td>'),html.replace('>Swim</td>','>Unknown</td>'),html.replace('id="MPRO"','id="AGEGROUP"'),'<html>Login required</html>'])assert.throws(()=>parseStatsPtoResults(changed))
})
test('URLs require explicit primary-source race/year/results without query or redirect aliases',()=>{
 assert.equal(validateSourceURL(fixtures[0].evidence.sourceUrl),fixtures[0].evidence.sourceUrl)
 for(const url of ['https://example.com/race/test/2026/results',fixtures[0].evidence.sourceUrl+'?tracking=1','https://stats.protriathletes.org/athlete/test'])assert.throws(()=>validateSourceURL(url))
})
const server=await createServer({server:{middlewareMode:true,hmr:false},appType:'custom',logLevel:'silent'})
const {athletes:currentAthletes}=await server.ssrLoadModule('/src/data/athletes/index.ts')
const {raceResults:currentResults}=await server.ssrLoadModule('/src/data/results/index.ts')
const {allRaceEditionViews:currentEditions}=await server.ssrLoadModule('/src/data/raceEditions.ts')
const {normalizeAthleteIdentityName,resolveAthleteId}=await server.ssrLoadModule('/src/data/athleteIdentity.ts')
const {calculateAthleteRanking}=await server.ssrLoadModule('/src/utils/athleteRanking.ts')
await server.close()
// DATA-05B: earlier import fixtures describe the pre-Dubai dataset. Verify the
// complete historical boundary before replaying those unchanged contracts.
// Full Dubai rows and all three additions are tested in test-dubai-2026-import.
const dubaiBaseline=JSON.parse(await fs.readFile('scripts/fixtures/result-imports/dubai-baseline-2026.json','utf8'))
const athletes=currentAthletes.filter(a=>a.id<=dubaiBaseline.maxAthleteId)
const raceResults=currentResults.slice(0,dubaiBaseline.resultsCount)
const digest=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex')
assert.equal(currentAthletes.length,1170)
assert.equal(currentResults.length,4676)
assert.equal(digest(athletes),dubaiBaseline.athletesSha256)
assert.equal(digest(raceResults),dubaiBaseline.resultsSha256)
const allRaceEditionViews=projectMultiSeasonEditions(currentEditions).map(e=>{
 if(e.editionId!=='t100-dubai-2026')return e
 assert.deepEqual(e.sof,{women:92.11,men:91.03})
 return {...e,sof:undefined}
})

test('SOF is bound to explicit gender panels and existing production editions',()=>{
 assert.deepEqual(fixtures[0].parsed.groups.map(g=>[g.gender,g.sof]),[['W',96.18],['M',96.35]])
 assert.deepEqual(fixtures[1].parsed.groups.map(g=>[g.gender,g.sof]),[['M',96.12]])
 for(const {parsed,evidence} of fixtures){
  const editions=evidence.editions.map(e=>allRaceEditionViews.find(x=>x.editionId===e.editionId))
  const proposed=proposeEditionSof({...parsed,groups:[...parsed.groups].reverse()},editions)
  assert.deepEqual(proposed,evidence.editionSof)
  for(const item of proposed)for(const [gender,sof]of Object.entries(item.sof))assert.equal(editions.find(e=>e.editionId===item.editionId).sof[gender],sof)
 }
 assert.equal(allRaceEditionViews.find(e=>e.editionId==='t100-french-riviera-2026').sof.women,undefined)
})
test('SOF absent stays absent; conflicting/ambiguous/invalid SOF fails before writing',()=>{
 const {html,parsed,evidence}=fixtures[1], edition=allRaceEditionViews.find(e=>e.editionId===evidence.editions[0].editionId)
 const without=parseStatsPtoResults(html.replace(/<div class="d-flex justify-content-between mb-3 sof-heading">.*?<\/div><\/div>/,'')).groups[0]
 assert.equal(without.sof,undefined)
 assert.deepEqual(proposeEditionSof({groups:[without]},[{...edition,sof:undefined}]),[{editionId:edition.editionId,sof:{},missing:['men']}])
 assert.throws(()=>proposeEditionSof(parsed,[{...edition,sof:{men:80}}]),/SOF conflict/)
 assert.throws(()=>proposeResults(parsed,[{...edition,sof:{men:80}}],[],athletes,normalizeAthleteIdentityName),/SOF conflict/)
 assert.throws(()=>parseStatsPtoResults(html.replace('SOF: 96.12','SOF: estimated')),/Unsupported SOF/)
 assert.throws(()=>parseStatsPtoResults(html.replace('SOF: 96.12','SOF: 96.12</div><div class="sof-heading">SOF: 90')),/Ambiguous SOF/)
})
test('ranking uses result gender SOF and neutral factor 1 when absent',()=>{
 const edition={...allRaceEditionViews.find(e=>e.editionId==='t100-french-riviera-2026'),gender:'MPRO',sof:{men:96.12,women:96.18}}
 const asOf=new Date('2026-09-26T12:00:00Z')
 for(const [gender,sof]of [['M',96.12],['W',96.18]]){
  const athlete=athletes.find(a=>a.gender===gender)
  const row={id:1,athleteId:athlete.id,athleteName:athlete.nameEn,gender,position:1,raceEditionId:edition.editionId}
  const calc=e=>calculateAthleteRanking([athlete],[row],[e],asOf)[0].score
  const neutral=calc({...edition,sof:undefined})
  assert.ok(Math.abs(neutral-100*1.1*0.45)<1e-10)
  assert.ok(Math.abs(calc(edition)/neutral-(1+(sof-90)/100))<1e-12)
  assert.equal(calc({...edition,sof:{[gender==='M'?'women':'men']:100}}),neutral)
 }
})
test('production rows exactly match source proposal; unique linkage, canonical countries and correct editions',()=>{
 let total=0
 for(const {parsed,evidence}of fixtures){
  const editions=evidence.editions.map(e=>allRaceEditionViews.find(x=>x.editionId===e.editionId))
  const proposal=proposeResults(parsed,editions,[],athletes,normalizeAthleteIdentityName)
  assert.equal(proposal.unmatched.length,0)
  const actual=raceResults.filter(r=>editions.some(e=>e.editionId===r.raceEditionId)).map(({id,...r})=>{assert.ok(id);assert.ok(resolveAthleteId(r.athleteName));return r})
  assert.deepEqual(actual,proposal.rows)
  total+=actual.length
  assert.equal(new Set(actual.map(r=>`${r.raceEditionId}:${r.gender}:${resolveAthleteId(r.athleteName)}`)).size,actual.length)
 }
 assert.equal(total,225)
})
test('existing editions cannot be overwritten, catalog ambiguity/gender conflicts stop proposals',()=>{
 const {parsed,evidence}=fixtures[1], editions=evidence.editions.map(e=>allRaceEditionViews.find(x=>x.editionId===e.editionId))
 assert.throws(()=>proposeResults(parsed,editions,raceResults,athletes,normalizeAthleteIdentityName),/already has results/)
 assert.throws(()=>proposeResults(parsed,editions,[],[...athletes,athletes[0]],normalizeAthleteIdentityName),/Ambiguous/)
 const conflict=athletes.map(a=>a.nameEn==='Hayden Wilde'?{...a,gender:'W'}:a)
 assert.throws(()=>proposeResults(parsed,editions,[],conflict,normalizeAthleteIdentityName),/Gender conflict/)
})
test('CLI dry-run/write refuse existing edition and wrong source; no production file is overwritten',()=>{
 const {evidence}=fixtures[1]
 const target='src/data/results/2026/t100/french-riviera.ts'
 const args=['scripts/import-race-results.mjs','--url',evidence.sourceUrl,'--race',evidence.editions[0].editionId,'--html',evidence.snapshot]
 for(const extra of [[],['--write','--out',target,'--export','replacement']]){
  const run=spawnSync(process.execPath,[...args,...extra],{encoding:'utf8'})
  assert.equal(run.status,1);assert.match(run.stderr,/already has results/)
 }
})

test('import preserves prior rows/IDs and identity except reviewed country corrections/additions',async()=>{
 const baseline=JSON.parse(await fs.readFile('scripts/fixtures/result-imports/ranking-comparison-2026-09-26.json','utf8'))
 const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex')
 // Project only exact reviewed rows (including inherited countries) to the old snapshot.
 const reviewed=[
  [
    2491,
    "Jeremy Maclean",
    "ironman-70-3-swansea-2025",
    "AU",
    "US"
  ],
  [
    3788,
    "Jeremy Maclean",
    "ironman-70-3-elsinore-2026",
    "AU",
    "US"
  ],
  [
    148,
    "Nick Thompson",
    "ironman-texas-2024",
    "US",
    "AU"
  ],
  [
    571,
    "Nick Thompson",
    "ironman-cairns-2024",
    "US",
    "AU"
  ],
  [
    957,
    "Nick Thompson",
    "ironman-frankfurt-2024",
    "US",
    "AU"
  ],
  [
    1185,
    "Nick Thompson",
    "ironman-world-championship-kona-2024-men",
    "US",
    "AU"
  ],
  [
    1259,
    "Nick Thompson",
    "ironman-70-3-western-australia-2024",
    "US",
    "AU"
  ],
  [
    1964,
    "Nick Thompson",
    "ironman-texas-2025",
    "US",
    "AU"
  ],
  [
    2370,
    "Nick Thompson",
    "ironman-cairns-2025",
    "US",
    "AU"
  ],
  [
    2597,
    "Nick Thompson",
    "ironman-70-3-zell-am-see-2025",
    "US",
    "AU"
  ],
  [
    2648,
    "Nick Thompson",
    "ironman-world-championship-nice-2025-men",
    "US",
    "AU"
  ],
  [
    2804,
    "Nick Thompson",
    "ironman-70-3-world-championship-marbella-2025-men",
    "US",
    "AU"
  ],
  [
    3517,
    "Nick Thompson",
    "ironman-texas-2026",
    "US",
    "AU"
  ]
]
 let inheritedProjected=0
 const corrections=new Map([['ironman-70-3-oceanside-2026',[3397,16,'4:33:19']],['ironman-lake-placid-2026',[3923,8,'9:28:45']]])
 let projected=0
 const historicalResults=raceResults.slice(0,baseline.oldResultsPreserved).map(row=>{
  const correction=reviewed.find(([id])=>id===row.id)
  if(correction){
   const [,name,edition,oldCountry,newCountry]=correction
   assert.equal(row.athleteName,name)
   assert.equal(row.raceEditionId,edition)
   assert.equal(row.countryCode,newCountry)
   inheritedProjected++
   return {...row,countryCode:oldCountry}
  }
  const expected=corrections.get(row.raceEditionId)
  if(row.athleteName!=='Lara Hernandez-Tome' || !expected)return row
  assert.deepEqual([row.id,row.position,row.totalTime],expected)
  assert.equal(row.countryCode,'ES')
  projected++
  return {...row,countryCode:'US'}
 })
 assert.equal(projected,2)
 assert.equal(inheritedProjected,13)
 assert.equal(hash(historicalResults),baseline.oldResultsSha256)
 const restored=baseline.oldAthleteIds.map(id=>{
  const a=athletes.find(a=>a.id===id)
  // Approved Lara profile correction; result corrections are checked separately above.
  if(id===10803){assert.equal(a.countryCode,'ES');return {...a,countryCode:'US'}}
  if(id===10435){assert.equal(a.countryCode,'AU');return {...a,countryCode:'US',country:'США',countryEn:'United States'}}
  if(id===10235){assert.equal(a.countryCode,'US');return {...a,countryCode:'AU',country:'Австралия',countryEn:'Australia'}}
  // Wave C filled two previously missing profile countries using official evidence
  // in countryEnrichment.json. Assert the new values before projecting the old
  // snapshot; do not exclude countryCode from the identity guard globally.
  if(id===10144 || id===10541){
   assert.equal(a.countryCode,id===10144?'SE':'DE')
   return {...a,countryCode:undefined}
  }
  return a
 })
 // Derived from 71523cf^ (pre-import catalog), independently reconstructed via Vite.
 // Its FULL object hash equals baseline.oldAthletesSha256. Mutable display names
 // are intentionally excluded; the historical fixture itself is not rewritten.
 const identity = rows => rows.map(({id,nameEn,gender,countryCode})=>({id,nameEn,gender,countryCode}))
 const expectedIdentityHash='91a0f5b0b7788348a88e0cd261f3f905adc865716a6dfa2202756b61c227011b'
 assert.equal(hash(identity(restored)),expectedIdentityHash)
 assert.equal(hash(identity(restored.map(a=>({...a,name:'Reviewed name',image:'/reviewed.png'})))),expectedIdentityHash)
 for(const field of ['id','nameEn','gender','countryCode']){
  const changed=structuredClone(restored);changed[0][field]='different'
  assert.notEqual(hash(identity(changed)),expectedIdentityHash,field)
 }
 for(const row of raceResults.slice(0,baseline.oldResultsPreserved)){
  const old=restored.find(a=>normalizeAthleteIdentityName(a.nameEn)===normalizeAthleteIdentityName(row.athleteName))
  assert.ok(old,`Historical result ${row.id} must still resolve`)
  assert.equal(resolveAthleteId(row.athleteName),old.id)
 }
})


// Preserve the original full-profile baseline. Only byte-pinned, owner-approved
// display names may project back to their previous Latin fallback; every other
// field, profile and unapproved display name stays in the historical hash.
// ATH-BIO-01: exact approved biographies are independently checked and projected
// to their pinned previous values; the historical hash itself remains unchanged.
const konaBaseline=JSON.parse(await fs.readFile('scripts/fixtures/result-imports/kona-baseline-2026.json','utf8'))
const approvedNames=new Map()
const approvedBatches=[
 ['001','32aa4a10d839a1b53537191d572eaedbba340976ef6ea3b2bbe400d74a5e4a64'],
 ['002','66a87f21e92984e9037448052257ec881bd7d68b692b148407d6a83e1ddb72a6'],
]
for(const [batch,digest] of approvedBatches){
 const approvedCsv=await fs.readFile(`scripts/fixtures/approved-athlete-names/batch-${batch}.csv`)
 assert.equal(createHash('sha256').update(approvedCsv).digest('hex'),digest)
 const approvedText=approvedCsv.toString('utf8').replace(/^\uFEFF/,'')
 assert.equal(approvedText.split(/\r?\n/)[0],'athlete_id,name_en,name_ru,approval')
 const rows=parseCSV(approvedText.replace(/^athlete_id,name_en,name_ru,approval/,'athlete_id,ranking,name_en,name_ru'))
 assert.equal(rows.length,115)
 for(const [id,nameEn,nameRu,status] of rows){
  assert.equal(status,'owner_approved');validateRussianName(nameRu,id)
  assert.ok(!approvedNames.has(Number(id)));approvedNames.set(Number(id),{nameEn,nameRu})
 }
}
assert.equal(approvedNames.size,230)
function assertKonaIntegrity(catalog,results){
 const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex')
 assert.equal(catalog.length,konaBaseline.athletesCount)
 assert.equal(new Set(catalog.map(a=>a.id)).size,catalog.length)
 for(const [id,review] of approvedNames){
  const athlete=catalog.find(a=>a.id===id);assert.ok(athlete,`Approved athlete ${id} missing`)
  assert.equal(athlete.nameEn,review.nameEn,`Latin identity ${id}`)
  assert.equal(athlete.name,review.nameRu,`Approved Russian spelling ${id}`)
 }
 const historical=projectHistoricalBiographies(catalog).map(a=>approvedNames.has(a.id)?{...a,name:approvedNames.get(a.id).nameEn}:a)
 assert.equal(hash(historical),konaBaseline.athletesSha256,'Protected profiles and unapproved names must remain unchanged')
 assert.equal(hash(results.slice(0,konaBaseline.resultsCount)),konaBaseline.resultsSha256,'Historical result records/mappings must remain unchanged')
 const byName=new Map(catalog.map(a=>[normalizeAthleteIdentityName(a.nameEn),a.id]))
 for(const row of results){
  const expected=byName.get(normalizeAthleteIdentityName(row.athleteName))
  assert.ok(expected,`Result ${row.id} identity unresolved`)
  assert.equal(resolveAthleteId(row.athleteName),expected)
  if(row.athleteId!==undefined)assert.equal(row.athleteId,expected,`Result ${row.id} mapping changed`)
 }
}
for(const [label,mutate] of [
 ['athlete ID',(a)=>{a[0].id=-1}],
 ['original Latin name',(a)=>{a[0].nameEn+=' changed'}],
 ['country',(a)=>{a[0].countryCode='XX'}],
 ['protected biography',(a)=>{a[0].bio='Unexpected biography'}],
 ['protected photo',(a)=>{a[0].image='/unexpected.webp'}],
 ['unapproved Russian name',(a)=>{a.find(x=>!approvedNames.has(x.id)).name='Непроверенное имя'}],
 ['approved Russian spelling',(a)=>{a.find(x=>approvedNames.has(x.id)).name='Неверное имя'}],
 ['historical result mapping',(_a,r)=>{r[0].athleteId=-1}],
 ['new Kona result mapping',(_a,r)=>{r.at(-1).athleteId=-1}],
 ['result time',(_a,r)=>{r[0].totalTime='0:00:01'}],
])test(`Kona guard rejects ${label}`,()=>{
 const catalog=structuredClone(athletes),results=structuredClone(raceResults)
 mutate(catalog,results);assert.throws(()=>assertKonaIntegrity(catalog,results),assert.AssertionError)
})

// CAL-01: verify the two source-confirmed Dubai fields before projecting only
// those fields back into the unchanged historical edition hash.
function historicalCalendarEditions(editions) {
 assert.equal(editions.filter(e=>e.editionId==='t100-dubai-2026').length,1)
 assert.equal(editions.filter(e=>e.editionId==='t100-qatar-2026').length,1)
 return editions.map(e=>{
  // FIX-02: verify the exact approved delta, then project back to the
  // unchanged historical hash. All other fields remain hash-protected.
  if(e.editionId==='t100-qatar-2026'){
   assert.equal(e.id,26)
   assert.equal(e.raceId,'t100-qatar')
   assert.equal(e.dateISO,'2026-12-11')
   assert.equal(e.gender,'WPRO+MPRO')
   assert.equal(e.date,'11–12 декабря')
   assert.deepEqual(e.professionalDates,{women:'2026-12-11',men:'2026-12-12'})
   assert.deepEqual(e.sof,{women:94.76,men:93.72})
   const {professionalDates,sof,...historical}=e
   return {...historical,gender:'ALL',date:'11 декабря'}
  }
  if(e.editionId!=='t100-dubai-2026')return e
  assert.equal(e.gender,'WPRO+MPRO')
  assert.equal(e.description,'Мужской и женский этап T100 Triathlon World Tour 2026 в Дубае.')
  return {...e,gender:'WPRO',description:'Женский этап T100 Triathlon World Tour 2026 в Дубае.'}
 })
}
for(const field of ['id','raceId','dateISO','gender','description'])test(`CAL-01 historical edition guard rejects unexpected ${field}`,()=>{
 const editions=structuredClone(allRaceEditionViews)
 editions.find(e=>e.editionId==='t100-dubai-2026')[field]=field==='id'?-1:'Unexpected'
 assert.throws(()=>{
  const old=historicalCalendarEditions(editions).map(e=>{if(e.editionId!=='ironman-world-championship-kona-2026')return e;const {sof,...rest}=e;assert.deepEqual(sof,{women:96.82,men:92.79});return rest})
  assert.equal(createHash('sha256').update(JSON.stringify(old)).digest('hex'),konaBaseline.editionsSha256)
 },assert.AssertionError)
})


for(const field of ['id','raceId','editionId','dateISO','gender','date','professionalDates','description'])test(`FIX-02 historical edition guard rejects unexpected ${field}`,()=>{
 const editions=structuredClone(allRaceEditionViews)
 editions.find(e=>e.editionId==='t100-qatar-2026')[field]=field==='id'?-1:'Unexpected'
 assert.throws(()=>{
  const old=historicalCalendarEditions(editions).map(e=>{if(e.editionId!=='ironman-world-championship-kona-2026')return e;const {sof,...rest}=e;assert.deepEqual(sof,{women:96.82,men:92.79});return rest})
  assert.equal(createHash('sha256').update(JSON.stringify(old)).digest('hex'),konaBaseline.editionsSha256)
 },assert.AssertionError)
})

test('Kona incremental import preserves every prior row/profile and exact source statuses',async()=>{
 const baseline=JSON.parse(await fs.readFile('scripts/fixtures/result-imports/kona-baseline-2026.json','utf8'))
 const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex')
 assert.equal(athletes.length,baseline.athletesCount)
 assertKonaIntegrity(athletes,raceResults)
 const editionId='ironman-world-championship-kona-2026'
 const oldEditions=historicalCalendarEditions(allRaceEditionViews).map(e=>{if(e.editionId!==editionId)return e;const {sof,...old}=e;assert.deepEqual(sof,{women:96.82,men:92.79});return old})
 assert.equal(hash(oldEditions),baseline.editionsSha256)
 const rows=raceResults.slice(baseline.resultsCount)
 assert.equal(rows.length,99)
 assert.ok(rows.every((r,i)=>r.raceEditionId===editionId && r.id===4494+i && resolveAthleteId(r.athleteName)))
 for(const [gender,count,finish] of [['M',52,41],['W',47,36]]){
  const group=rows.filter(r=>r.gender===gender)
  assert.equal(group.length,count)
  assert.equal(group.filter(r=>typeof r.position==='number').length,finish)
  assert.equal(group.filter(r=>r.position==='DNF').length,11)
 }
 const proposal=proposeResults(fixtures[2].parsed,[allRaceEditionViews.find(e=>e.editionId===editionId)],[],athletes,normalizeAthleteIdentityName)
 assert.equal(proposal.matches.length,99)
 assert.equal(proposal.unmatched.length,0)
 assert.equal(proposal.anomalies.length,22)
 assert.ok(proposal.anomalies.every(a=>a.type==='missing-splits' && a.status==='DNF'))
})

test('Missing localization is reported without blocking verified source rows or IDs',()=>{
 const {parsed,evidence}=fixtures[1]
 const editions=evidence.editions.map(e=>allRaceEditionViews.find(x=>x.editionId===e.editionId))
 const fallbackCatalog=athletes.map(a=>({...a,name:a.nameEn}))
 const original=proposeResults(parsed,editions,[],athletes,normalizeAthleteIdentityName)
 const proposed=proposeResults(parsed,editions,[],fallbackCatalog,normalizeAthleteIdentityName)
 assert.deepEqual(proposed.rows,original.rows)
 assert.deepEqual(proposed.matches,original.matches)
 assert.ok(proposed.localizationReview.length>0)
 assert.ok(proposed.localizationReview.every(r=>r.status==='LOCALIZATION_REVIEW_REQUIRED'&&r.blocking===false))
})

for(const sof of [{women:94.75,men:93.72},{women:94.76,men:93.71},{women:94.76},{women:94.76,men:93.72,other:90},undefined])test('Qatar SOF historical projection rejects '+JSON.stringify(sof),()=>{
 const editions=structuredClone(allRaceEditionViews);editions.find(e=>e.editionId==='t100-qatar-2026').sof=sof
 assert.throws(()=>historicalCalendarEditions(editions),assert.AssertionError)
})
