import test from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'vite'
import {assertHistoricalCalendar,preview} from './calendar-integrity-contract.mjs'
const root=process.env.CALENDAR_INTEGRITY_ROOT??process.cwd()
const s=await createServer({root,server:{middlewareMode:true,hmr:false,watch:null},appType:'custom',logLevel:'silent'})
const {allRaceEditionViews:rows}=await s.ssrLoadModule('/src/data/raceEditions.ts');await s.close()
const mode=process.env.CALENDAR_INTEGRITY_PHASE??'accepted'
test('clean approved Preview positive control preserves original Kona hash',()=>assertHistoricalCalendar(preview,{qatar:'preview'}))
test('actual checkout positive control preserves original Kona hash',()=>assertHistoricalCalendar(rows,{qatar:mode}))
for(const [name,mutate,reason]of [
 ['historical deletion',r=>r.splice(0,1),'inventory/order'],
 ['historical duplication',r=>r.splice(1,0,structuredClone(r[0])),'inventory/order'],
 ['unauthorized addition',r=>r.push({...r[0],editionId:'unapproved'}),'inventory/order'],
 ['historical order',r=>[r[0],r[1]]=[r[1],r[0]],'inventory/order'],
 ...['id','raceId','dateISO','gender','description','city','sof','designation'].map(k=>[k,r=>r[0][k]='unauthorized','historical metadata']),
 ['future date',r=>r.find(e=>e.year===2027).dateISO='2027-01-01','2027 metadata'],
 ['future name',r=>r.find(e=>e.year===2027).name='unapproved','2027 metadata'],
 ['future deletion',r=>r.pop(),'inventory/order'],
 ['future duplicate',r=>r.push(structuredClone(r.at(-1))),'inventory/order'],
])test(`specific rejection: ${name}`,()=>{
 assertHistoricalCalendar(rows,{qatar:mode}) // a pre-existing mismatch cannot make a negative test pass
 const changed=structuredClone(rows);mutate(changed)
 assert.throws(()=>assertHistoricalCalendar(changed,{qatar:mode}),e=>e.code==='ERR_ASSERTION'&&e.message.includes(reason))
})
