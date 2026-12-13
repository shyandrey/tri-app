import test from 'node:test'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
function nodes(root) {
  const out=[]; const walk=n=>{if(Array.isArray(n))return n.forEach(walk);if(!n||typeof n!=='object')return;out.push(n);walk(n.props?.children)};walk(root);return out
}
for (const [mode,primary] of [['production',2026],['season2027-preview',2027]]) {
  const server=await createServer({mode,server:{middlewareMode:true,watch:null,hmr:false},appType:'custom',logLevel:'silent'})
  const [{default:Calendar},{default:Carousel},data]=await Promise.all(['/src/pages/CalendarPage.tsx','/src/components/SeasonCarousel.tsx','/src/data/raceEditions.ts'].map(p=>server.ssrLoadModule(p)))
  await server.close()
  const catalog=data.allRaceEditionViews
  const initial={search:'',filter:'Все',timeFilter:'all',openArchiveYears:[2025]}
  const render=(state=initial,searchRaces=catalog,dataStatus='ready')=>{
    let next,clicked,back=false
    const tree=nodes(Calendar({races:catalog.filter(r=>r.year===primary),searchRaces,dataStatus,viewState:state,onViewStateChange:s=>{next=s},onRaceClick:r=>{clicked=r},onBack:()=>{back=true},onNavigate(){}}))
    return {tree,carousel:tree.find(n=>n.type?.name==='SeasonCarousel'),next:()=>next,clicked:()=>clicked,back:()=>back}
  }
  test(`${mode}: explicit primary and data-derived years; sparse/single/empty accessible markup`,()=>{
    const r=render();assert.equal(r.carousel.props.season,primary)
    assert.deepEqual(r.carousel.props.seasons,[2027,2026,2025,2024])
    for(const years of [[],[2025],[2027,2024,2027]]) {
      const html=renderToStaticMarkup(createElement(Carousel,{seasons:years,season:primary,onSelect(){}}))
      assert.deepEqual([...html.matchAll(/data-year="(\d+)"/g)].map(m=>Number(m[1])),[...new Set(years)].sort())
      assert.match(html,/aria-live="polite"/);assert.doesNotMatch(html,/<select|Предыдущий сезон|Следующий сезон/)
      assert.match(html,new RegExp(String(primary))) // absent primary is never silently promoted
      if(years.length && !years.includes(primary)) {
        assert.match(html,/calendar-season-placeholder/);assert.match(html,/Сезон пока недоступен/)
      }
    }
  })
  test(`${mode}: each existing selection changes only season; card ordering/navigation preserved`,()=>{
    const state={...initial,filter:'Triathlon World Tour',timeFilter:'finished',openArchiveYears:[2025,2024]}
    for(const year of [2024,2025,2026,2027]) {
      const r=render(state);r.carousel.props.onSelect(year);assert.deepEqual(r.next(),{...state,season:year})
      const x=render({...r.next(),timeFilter:'all',openArchiveYears:[]});const cards=x.tree.filter(n=>n.type?.name==='RaceCard')
      assert.ok(cards.length>0);assert.ok(cards.every(n=>n.props.edition.year===year&&n.props.edition.series===state.filter))
      const dates=cards.map(n=>n.props.edition.dateISO);assert.deepEqual(dates,[...dates].sort())
      cards[0].props.onClick();assert.equal(x.clicked(),cards[0].props.edition)
      x.tree.find(n=>n.props?.className==='page-back-button').props.onClick();assert.equal(x.back(),true)
    }
  })
  test(`${mode}: cross-season search and loading/error/empty states are unchanged`,()=>{
    const state={...initial,search:'Roth',filter:'Triathlon World Tour',timeFilter:'upcoming'}
    const r=render(state);r.carousel.props.onSelect(2024);assert.deepEqual(r.next(),{...state,season:2024})
    const ids=x=>x.tree.filter(n=>n.type?.name==='RaceCard').map(n=>n.props.edition.editionId)
    assert.ok(ids(r).length>=4);assert.deepEqual(ids(r),ids(render(r.next())))
    for(const status of ['loading','error']){
      const x=render(initial,[],status);assert.deepEqual(x.carousel.props.seasons,[])
      assert.ok(x.tree.some(n=>n.props?.role===(status==='error'?'alert':'status')))
      assert.ok(!x.tree.some(n=>n.props?.className==='calendar-empty'))
    }
    assert.ok(render({...initial,search:'no-such-race-xyz'}).tree.some(n=>n.props?.className==='calendar-empty'))
  })
}
