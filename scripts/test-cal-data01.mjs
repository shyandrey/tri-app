import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import path from 'node:path'
import {createServer} from 'vite'
const master=JSON.parse(readFileSync('data/calendar/2027-master.json'))
const baseline=JSON.parse(execFileSync('git',['show','HEAD:data/calendar/2027-master.json'],{encoding:'utf8'}))
async function load(old=false){
 const files=['data/calendar/2027-master.json','src/data/calendar2027.ts']
 const s=await createServer({server:{middlewareMode:true,watch:null,hmr:false},appType:'custom',logLevel:'silent',plugins:old?[{name:'approved-baseline',enforce:'pre',load(id){const p=path.relative(process.cwd(),id);if(files.includes(p))return execFileSync('git',['show','HEAD:'+p],{encoding:'utf8'})}}]:[]})
 try{return await s.ssrLoadModule('/src/data/raceEditions.ts')}finally{await s.close()}
}
const current=await load(),old=await load(true)
const expected=[
 ['02-06','Маскат','Оман'],['03-06','Таупо','Новая Зеландия'],['03-21','Джилонг','Австралия'],['04-03','Оушенсайд','США'],['04-18','Валенсия','Испания'],['04-24','Вудлендс','США'],['05-15','Лансароте','Испания'],['05-23','Стейт-Колледж','США'],['06-06','Тур','Франция'],['06-20','Мон-Тремблан','Канада'],['06-27','Франкфурт','Германия'],['07-11','Йёнчёпинг','Швеция'],['07-25','Лейк-Плэсид','США'],['08-08','Лейпциг','Германия'],['08-28','Чаттануга','США'],['10-09','Кона','США'],
]
test('16 official IM schedule rows,25 total; dates/geography/provenance projected into editions',()=>{
 assert.equal(master.races.length,25)
 const rows=current.calendar2027Views.filter(r=>r.series==='IRONMAN Pro Series');assert.equal(rows.length,16)
 rows.forEach((r,i)=>{assert.deepEqual([r.dateISO,r.city,r.country],['2027-'+expected[i][0],...expected[i].slice(1)]);assert.equal(r.dateEndISO,i===14?'2027-08-29':r.dateISO);assert.equal(r.sourceUrl,'https://www.ironman.com/proseries/pro-series-schedule');assert.match(master.races[i].sourceVerification,/schedule_level/);assert.equal(r.statsPtoUrl,undefined);assert.equal(r.sof,undefined)})
})
test('regional championships confirmed; Pennsylvania regular; Worlds range and categories retained',()=>{
 const rows=current.calendar2027Views
 rows.slice(0,16).forEach((r,i)=>assert.equal(r.designation,[0,5,10].includes(i)?'continental_championship':i===14?'world_championship_70_3':i===15?'world_championship_ironman':'regular'))
 for(const [i,label] of [[0,'Middle East'],[5,'North American'],[10,'European']])assert.ok(rows[i].name.includes(label+' Championship'))
 assert.doesNotMatch(rows[7].name,/Championship/)
 assert.match(rows[14].description,/уточняется/)
})
test('stable IDs, all historical runtime editions and T100/Roth remain identical',()=>{
 assert.deepEqual(master.races.slice(16),baseline.races.slice(16))
 assert.deepEqual(current.allRaceEditionViews.filter(r=>r.year<2027),old.allRaceEditionViews.filter(r=>r.year<2027))
 assert.deepEqual(current.calendar2027Views.slice(16),old.calendar2027Views.slice(16))
 const ids=d=>d.allRaceEditionViews.map(r=>[r.id,r.raceId,r.editionId]);assert.deepEqual(ids(current),ids(old))
})
test('no2027 inferred PTO URLs; historical URLs retained',()=>{
 for(const r of current.raceEditions.filter(r=>r.year===2027))assert.equal(r.statsPtoUrl,undefined)
 const urls=d=>d.raceEditions.filter(r=>r.year<2027).map(r=>[r.id,r.statsPtoUrl]);assert.deepEqual(urls(current),urls(old))
})
test('protected sporting data, rankings and season config unchanged',()=>{
 assert.equal(execFileSync('git',['diff','HEAD','--','src/data/results','src/data/athletes','src/data/officialStandings/ironman','src/data/officialStandings/t100','src/utils/athleteRanking.ts','season.config.json'],{encoding:'utf8'}),'')
})
