import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {createServer} from 'vite'
import {parseStatsPtoResults, proposeResults} from './import-race-results.mjs'

const hash=x=>createHash('sha256').update(typeof x==='string'?x:JSON.stringify(x)).digest('hex')
// Reviewed LIVE integrity bundle at 0d534ecd2a9a7895d980d34958b449fdebd9ddcc.
const before={athletes:'18acf196dd9aa17ccbda3283ed0b731be173b34752d5519c7c6a3d4ab1e5d9a1',results:'8d61bec893a1386a1ed1372b4edbd1a3f1ee12b4b4e0866de8eb749d476754be'}
const evidence=JSON.parse(await fs.readFile('scripts/fixtures/result-imports/qatar-2026.json','utf8'))
const html=await fs.readFile(evidence.snapshot,'utf8'),parsed=parseStatsPtoResults(html)
const server=await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom',logLevel:'silent'})
let athletes,results,editions,normalize,link
try{
 ;({athletes}=await server.ssrLoadModule('/src/data/athletes/index.ts'))
 ;({raceResults:results}=await server.ssrLoadModule('/src/data/results/index.ts'))
 ;({allRaceEditionViews:editions}=await server.ssrLoadModule('/src/data/raceEditions.ts'))
 ;({normalizeAthleteIdentityName:normalize}=await server.ssrLoadModule('/src/data/athleteIdentity.ts'))
 ;({linkResultsToAthletes:link}=await server.ssrLoadModule('/src/utils/raceResults.ts'))
}finally{await server.close()}
const edition=editions.find(e=>e.editionId==='t100-qatar-2026')
const replay=proposeResults(parsed,[edition],results.slice(0,4633),athletes,normalize)
function verify(catalog,rows,e){
 assert.equal(catalog.length,1170);assert.equal(hash(catalog),before.athletes)
 assert.equal(rows.length,4676);assert.equal(hash(rows.slice(0,4633)),before.results)
 assert.equal(new Set(rows.map(r=>r.id)).size,4676)
 assert.deepEqual(rows.slice(4633),replay.rows.map((r,i)=>({id:4634+i,...r})))
 assert.deepEqual([e.id,e.raceId,e.editionId,e.dateISO,e.gender],[26,'t100-qatar','t100-qatar-2026','2026-12-11','WPRO+MPRO'])
 assert.deepEqual(e.professionalDates,{women:'2026-12-11',men:'2026-12-12'})
 assert.deepEqual(e.sof,{women:94.76,men:93.72})
}
test('approved exact source bytes, complete source fields and all 43 rows replay',()=>{
 assert.equal(hash(html),'12f7aa9fdf3dd3e5cf03bc7eb74ec9cdf815cb52e5ba245afcb53257b387f33a')
 assert.equal(hash(html),evidence.sourceSha256);assert.deepEqual(parsed.groups,evidence.groups)
 assert.equal(evidence.sourceUrl,'https://stats.protriathletes.org/race/qatar-t100/2026/results')
 verify(athletes,results,edition)
 assert.deepEqual(replay.unmatched,[]);assert.equal(replay.matches.length,43)
 assert.deepEqual(replay.editionSof[0].sof,{women:94.76,men:93.72})
 const linked=link(results.slice(4633))
 for(const m of evidence.matches){const r=linked.find(r=>r.athleteName===m.athleteName);assert.equal(r.athleteId,m.athleteId);assert.equal(athletes.find(a=>a.id===m.athleteId).countryCode,r.countryCode)}
})
test('W20 and M21 finishers plus two DNF; absent DNF splits stay absent',()=>{
 const rows=results.slice(4633)
 for(const [gender,total,finishers]of [['W',20,20],['M',23,21]]){
  const group=rows.filter(r=>r.gender===gender);assert.equal(group.length,total)
  assert.deepEqual(group.filter(r=>typeof r.position==='number').map(r=>r.position),Array.from({length:finishers},(_,i)=>i+1))
  assert.equal(group.filter(r=>r.position==='DNF').length,total-finishers)
  assert.ok(group.every(r=>!['DNS','DSQ'].includes(r.position)))
 }
 assert.deepEqual(rows.filter(r=>r.position==='DNF').map(r=>r.athleteName).sort(),['Filipe Azevedo','Marcel Bolbat'])
 for(const r of rows.filter(r=>r.position==='DNF'))for(const k of ['totalTime','bikeTime','t2Time','runTime'])assert.equal(r[k],undefined)
})
for(const field of ['id','athleteName','raceEditionId','gender','position','totalTime','ptoPoints','seriesPoints','countryCode'])test('Qatar exact replay rejects mutation '+field,()=>{
 const r=structuredClone(results);r[4633][field]='changed';assert.throws(()=>verify(athletes,r,edition),assert.AssertionError)
})
for(const kind of ['profile','historical result','historical ID','women SOF','men SOF','edition ID'])test('immutable preservation rejects '+kind,()=>{
 const a=structuredClone(athletes),r=structuredClone(results),e=structuredClone(edition)
 if(kind==='profile')a[1169].name='changed'
 if(kind==='historical result')r[4632].totalTime='00:00:01'
 if(kind==='historical ID')r[0].id=-1
 if(kind==='women SOF')e.sof.women=90
 if(kind==='men SOF')e.sof.men=90
 if(kind==='edition ID')e.id=-1
 assert.throws(()=>verify(a,r,e),assert.AssertionError)
})
