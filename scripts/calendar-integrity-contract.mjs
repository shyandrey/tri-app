// Test-only projections of fixed approved revisions, never runtime transforms.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
export const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex')
export const kona=JSON.parse(readFileSync(new URL('./fixtures/calendar/integrity/kona-954310b-views.json',import.meta.url)))
export const preview=JSON.parse(readFileSync(new URL('./fixtures/calendar/integrity/preview-d0afedc-views.json',import.meta.url)))
assert.equal(digest(kona),'a73f06963eb1e39ee3c7c3669bb9c4591124f2d46734ad552664bcff70992003','original Kona fixture integrity')
assert.equal(digest(preview),'1edd283dd011076657197249bb89e29f15a0ef420bd72c5061859bb85202ec44','approved Preview fixture integrity')
const clean=x=>JSON.parse(JSON.stringify(x))
const qatarId='t100-qatar-2026'
export function projectMultiSeasonEditions(rows,{qatar='accepted'}={}) {
 assert.ok(['accepted','preview'].includes(qatar),'explicit Qatar state')
 const actual=clean(rows)
 assert.deepEqual(actual.map(e=>e.editionId),preview.map(e=>e.editionId),'exact edition inventory/order')
 assert.equal(new Set(actual.map(e=>e.editionId)).size,112,'unique editions')
 // Independent exact future-calendar contract, including all fields and IDs.
 assert.deepEqual(actual.filter(e=>e.year===2027),preview.filter(e=>e.year===2027),'approved 2027 metadata')
 for(const row of actual.filter(e=>e.year!==2027)){
  const expected=structuredClone(preview.find(e=>e.editionId===row.editionId))
  if(qatar==='accepted'&&row.editionId===qatarId)Object.assign(expected,{date:'11–12 декабря',gender:'WPRO+MPRO',professionalDates:{women:'2026-12-11',men:'2026-12-12'},sof:{women:94.76,men:93.72}})
  assert.deepEqual(row,expected,`approved historical metadata: ${row.editionId}`)
 }
 assert.deepEqual(actual.filter(e=>e.year!==2027).map(e=>e.editionId),kona.map(e=>e.editionId),'original 87 inventory/order')
 return kona.map(old=>{
  const row=structuredClone(actual.find(e=>e.editionId===old.editionId))
  // Approved multi-season presentation: 60 designations, exact values checked above.
  delete row.designation
  // CAL venue correction; current approved spelling checked above before reversal.
  if(row.editionId==='t100-spain-2025')row.city=old.city
  // Restore historical serialization order without omitting unknown fields.
  return Object.fromEntries([...new Set([...Object.keys(old),...Object.keys(row)])].filter(k=>Object.hasOwn(row,k)).map(k=>[k,row[k]]))
 })
}
export function assertHistoricalCalendar(rows,options){
 const old=projectMultiSeasonEditions(rows,options).map(e=>{
  const copy={...e}
  if(e.editionId==='ironman-world-championship-kona-2026')delete copy.sof
  if(e.editionId==='t100-dubai-2026'){delete copy.sof;copy.gender='WPRO';copy.description='Женский этап T100 Triathlon World Tour 2026 в Дубае.'}
  if(e.editionId===qatarId){delete copy.professionalDates;delete copy.sof;copy.gender='ALL';copy.date='11 декабря'}
  return copy
 })
 assert.equal(digest(old),'a73f06963eb1e39ee3c7c3669bb9c4591124f2d46734ad552664bcff70992003','unchanged original Kona hash')
 return old
}
