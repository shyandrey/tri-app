import test from 'node:test'
import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {createServer} from 'vite'
const s=await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom',logLevel:'silent'})
const [dates,data,{default:Calendar},{homeRaceDisplayDates},{getRankingDatasetClock},{athletes},{raceResults},{linkResultsToAthletes}]=await Promise.all(['/src/utils/raceDate.ts','/src/data/raceEditions.ts','/src/pages/CalendarPage.tsx','/src/utils/homeRacePresentation.ts','/src/utils/rankingDatasetClock.ts','/src/data/athletes/index.ts','/src/data/results/index.ts','/src/utils/raceResults.ts'].map(p=>s.ssrLoadModule(p)));await s.close()
const q=data.allRaceEditionViews.find(e=>e.editionId==='t100-qatar-2026'),before=JSON.stringify(q)
test('verified Qatar professional days display one event range with optional year',()=>{
 assert.equal(dates.getRaceDateText(q),'11 – 12 декабря')
 assert.equal(dates.getRaceDateText(q,{includeYear:true}),'11 – 12 декабря 2026')
 assert.equal(dates.getRaceDateText(homeRaceDisplayDates(q)),'11 – 12 декабря')
 assert.equal(q.dateISO,'2026-12-11');assert.equal(q.id,26)
 assert.equal(data.allRaceEditionViews.filter(e=>e.editionId===q.editionId).length,1)
 assert.equal(JSON.stringify(q),before)
})
for(const [instant,present]of [['2026-12-10T21:00:00Z',true],['2026-12-11T21:00:00Z',true],['2026-12-12T20:59:59.999Z',true],['2026-12-12T21:00:00Z',false]])test(`Qatar complete-event Moscow boundary ${instant}`,t=>{
 t.mock.timers.enable({apis:['Date'],now:new Date(instant)})
 assert.equal(dates.isRaceUpcoming(q),present);assert.equal(dates.isRaceFinished(q),!present)
 for(const timeFilter of ['upcoming','finished']){
  const html=renderToStaticMarkup(createElement(Calendar,{races:data.currentRaceEditions,searchRaces:data.allRaceEditionViews,viewState:{season:2026,search:'',filter:'Все',timeFilter,openArchiveYears:[]},onBack(){},onRaceClick(){},onNavigate(){},onViewStateChange(){}}))
  assert.equal(html.includes('Открыть гонку: Qatar T100 Final, 11 – 12 декабря'),timeFilter==='upcoming'?present:!present)
 }
 assert.equal(JSON.stringify(q),before)
})
test('explicit longer event end wins; professional days can extend shorter explicit end',()=>{
 assert.equal(dates.getRaceDateText({...q,dateEndISO:'2026-12-13'}),'11 – 13 декабря')
 assert.equal(dates.isRaceFinished({...q,dateEndISO:'2026-12-13'},'2026-12-13'),false)
 assert.equal(dates.getRaceDateText({...q,dateEndISO:'2026-12-11'}),'11 – 12 декабря')
 assert.equal(dates.getRaceDateText({...q,professionalDates:{men:'2026-12-11',women:'2026-12-12'}}),'11 – 12 декабря')
})
test('same-day, absent and invalid professional dates preserve existing display/boundaries',()=>{
 for(const professionalDates of [undefined,{}, {women:'2026-12-11',men:'2026-12-11'},{women:'2026-02-31',men:'invalid'}]){
  assert.equal(dates.getRaceDateText({...q,professionalDates}),'11 декабря')
  assert.equal(dates.isRaceFinished({...q,professionalDates},'2026-12-12'),true)
  assert.equal(dates.getRaceDateText({...q,professionalDates,dateEndISO:'2026-12-13'}),'11 – 13 декабря')
 }
 assert.equal(dates.getRaceDateText({dateISO:'',dateEndISO:''}),'Дата уточняется')
 assert.equal(dates.isRaceFinished({dateISO:'',dateEndISO:''},'2026-12-12'),false)
 assert.equal(dates.getRaceDateText({dateISO:'2026-12-31',professionalDates:{men:'2027-01-01'}}).replace(/\s/g,' '),'31 декабря 2026 г. – 1 января 2027 г.')
})
test('ranking clock remains event-start-based, December 11 noon UTC',()=>{
 assert.equal(getRankingDatasetClock(athletes,linkResultsToAthletes(raceResults),data.allRaceEditionViews).toISOString(),'2026-12-11T12:00:00.000Z')
})
