import test from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'vite'
const s=await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom',logLevel:'silent'})
const {nearestUpcomingEdition,showcaseDayLabel}=await s.ssrLoadModule('/src/components/homeShowcaseLabel.ts');await s.close()
const race=(id,date)=>({editionId:id,dateISO:date})
const rows=[race('later','2027-03-20'),race('first','2027-03-01'),race('past','2026-01-01')]
test('nearest chronological race, not array order or active slide',()=>{for(const active of [0,1,2]){void active;const first=nearestUpcomingEdition(rows,'2026-12-19');assert.equal(first,'first');assert.deepEqual(rows.slice(0,2).map(r=>showcaseDayLabel(r,'2026-12-19',first)),['Скоро','Следующая'])}})
test('advance calendar, preserving today and tomorrow labels',()=>{for(const [today,id,label]of [['2027-02-28','first','Завтра'],['2027-03-01','first','Сегодня!'],['2027-03-02','later','Следующая'],['2027-03-19','later','Завтра']]){const nearest=nearestUpcomingEdition(rows,today);assert.equal(nearest,id);assert.equal(showcaseDayLabel(rows.find(r=>r.editionId===id),today,nearest),label)}})
test('empty, invalid, completed, tied dates remain safe and stable',()=>{assert.equal(nearestUpcomingEdition([],'2027-01-01'),undefined);assert.equal(nearestUpcomingEdition([race('x','invalid'),race('y','2020-01-01')],'2027-01-01'),undefined);assert.equal(nearestUpcomingEdition([race('a','2027-02-01'),race('b','2027-02-01')],'2027-01-01'),'a')})
