import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
const base = process.env.TRI_APP_URL ?? 'http://127.0.0.1:5197'
const cdp = process.env.TRI_CDP_URL ?? 'http://127.0.0.1:9232'
const targets = await (await fetch(cdp + '/json/list')).json()
const socket = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl)
await new Promise(resolve => { socket.onopen = resolve })
let sequence = 0
const pending = new Map()
socket.onmessage = ({ data }) => {
  const r = JSON.parse(data); if (!r.id) return
  const p = pending.get(r.id); pending.delete(r.id)
  if (r.error) p.reject(Error(JSON.stringify(r.error))); else p.resolve(r.result)
}
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++sequence; pending.set(id, { resolve, reject }); socket.send(JSON.stringify({ id, method, params }))
})
const js = async expression => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
  if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description)
  return r.result.value
}
const until = async expression => {
  const deadline = Date.now() + 7000
  while (Date.now() < deadline) { if (await js(expression)) return; await new Promise(r => setTimeout(r, 50)) }
  throw Error('Timed out: ' + expression)
}
const key = async (key, code, windowsVirtualKeyCode) => {
  const text = key === 'Enter' ? '\r' : key === ' ' ? ' ' : undefined
  await send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key, code, windowsVirtualKeyCode, text, unmodifiedText: text })
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code, windowsVirtualKeyCode })
}
const year = () => js("Number(document.querySelector('.calendar-season-track [aria-pressed=true]')?.dataset.year)")
const settled = async expected => {
  await until(`Number(document.querySelector('.calendar-season-track [aria-pressed=true]')?.dataset.year)===${expected}`)
  await until("(()=>{const n=document.querySelector('.calendar-season-track'),b=n.querySelector('[aria-pressed=true]');return b&&Math.abs((b.getBoundingClientRect().left+b.offsetWidth/2)-(n.getBoundingClientRect().left+n.clientWidth/2))<2})()")
}
const capture = async (width, state) => {
  await send('Runtime.evaluate', {expression:'new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))',awaitPromise:true})
  if(process.env.TRI_EVIDENCE_DIR){const image=await send('Page.captureScreenshot',{format:'png'});await fs.writeFile(`${process.env.TRI_EVIDENCE_DIR}/carousel-${width}-${state}.png`,Buffer.from(image.data,'base64'))}
}
const clickYear = async (value, mobile) => {
  const point=await js(`(()=>{const b=document.querySelector('[data-year="${value}"]'),r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`)
  if(mobile)await send('Input.synthesizeTapGesture',{...point,gestureSourceType:'touch'})
  else {await send('Input.dispatchMouseEvent',{type:'mousePressed',...point,button:'left',clickCount:1});await send('Input.dispatchMouseEvent',{type:'mouseReleased',...point,button:'left',clickCount:1})}
  await settled(value)
}
try {
 await send('Page.enable');await send('Runtime.enable')
 for(const [width,height] of [[390,844],[440,900],[1024,900]]){
  const mobile=width<600
  await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile})
  await send('Emulation.setTouchEmulationEnabled',{enabled:mobile,maxTouchPoints:1})
  await send('Page.navigate',{url:base+'/?carouselSmoke='+width+'#/calendar'})
  await settled(2027)
  await capture(width,'latest')
  assert.deepEqual(await js("[...document.querySelectorAll('.calendar-season-track button')].map(b=>Number(b.dataset.year))"),[2024,2025,2026,2027])
  await js("document.querySelector('.calendar-search').focus()")
  await key('Tab','Tab',9)
  assert.equal(await js('document.activeElement.dataset.year'),'2027')
  assert.equal(await js('getComputedStyle(document.activeElement).outlineStyle'),'solid')
  await capture(width,'focus')
  await key('ArrowLeft','ArrowLeft',37);await settled(2026)
  await capture(width,'intermediate')
  await key('Home','Home',36);await settled(2024)
  await key('ArrowLeft','ArrowLeft',37);assert.equal(await year(),2024)
  await capture(width,'earliest')
  await key('End','End',35);await settled(2027)
  await key('ArrowRight','ArrowRight',39);assert.equal(await year(),2027)
  await clickYear(2026,mobile)
  await clickYear(2027,mobile)
  const point=await js("(()=>{const r=document.querySelector('.calendar-season-track').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()")
  if(mobile)await send('Input.synthesizeScrollGesture',{...point,xDistance:width*0.65,yDistance:0,gestureSourceType:'touch',speed:650})
  else await send('Input.dispatchMouseEvent',{type:'mouseWheel',...point,deltaX:-width*0.65,deltaY:0})
  await until("Number(document.querySelector('.calendar-season-track [aria-pressed=true]')?.dataset.year)<2026")
  await settled(await year())
  const swiped=await year()
  await js("document.querySelector('.calendar-season-track [aria-pressed=true]').focus()")
  await key('End','End',35);await settled(2027)
  const verticalBefore=await js('scrollY')
  await send('Input.synthesizeScrollGesture',{...point,xDistance:0,yDistance:-220,gestureSourceType:mobile?'touch':'mouse',speed:600})
  await until(`scrollY>${verticalBefore}+30`)
  assert.equal(await year(),2027)
  await js('scrollTo(0,0)')
  await clickYear(2026,mobile)
  await js("document.querySelector('.calendar-time-filters button:last-child').click()")
  await until("document.querySelector('.calendar-time-filters .filter-active').textContent==='Все'")
  await js("document.querySelector('[aria-label=\"Triathlon World Tour\"]').click()")
  await until("!!document.querySelector('.calendar-archive__toggle')")
  await js("document.querySelector('.calendar-archive__toggle').click()")
  const expanded=await js("[...document.querySelectorAll('.calendar-archive__toggle')].map(b=>b.getAttribute('aria-expanded'))")
  await clickYear(2027,mobile);await clickYear(2026,mobile)
  assert.deepEqual(await js("[...document.querySelectorAll('.calendar-archive__toggle')].map(b=>b.getAttribute('aria-expanded'))"),expanded)
  await js("document.querySelector('.race-card').click()")
  await until("!document.querySelector('.calendar-season-track')")
  await js('history.back()');await settled(2026)
  assert.equal(await js("document.querySelector('.calendar-time-filters .filter-active').textContent"),'Все')
  assert.equal(await js("document.querySelector('.calendar-filters .filter-active').getAttribute('aria-label')"),'Triathlon World Tour')
  assert.deepEqual(await js("[...document.querySelectorAll('.calendar-archive__toggle')].map(b=>b.getAttribute('aria-expanded'))"),expanded)
  await js("document.querySelector('.calendar-search').focus()")
  await send('Input.insertText',{text:'Roth'})
  await until("!!document.querySelector('.calendar-search-notice')")
  const cards=await js("[...document.querySelectorAll('.race-card')].map(b=>b.textContent)")
  assert.ok(cards.length>=4)
  await clickYear(2025,mobile)
  assert.deepEqual(await js("[...document.querySelectorAll('.race-card')].map(b=>b.textContent)"),cards)
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]})
  await clickYear(2026,mobile)
  assert.equal(await js("getComputedStyle(document.querySelector('.calendar-season-track button')).transitionDuration"),'0s')
  await send('Emulation.setEmulatedMedia',{features:[]})
  const geometry=await js("(()=>{const n=document.querySelector('.calendar-season-track');return {pageOverflow:document.documentElement.scrollWidth>innerWidth,trackScrollable:n.scrollWidth>n.clientWidth,buttonHeight:n.querySelector('button').offsetHeight}})()")
  assert.equal(geometry.pageOverflow,false);assert.equal(geometry.trackScrollable,true);assert.ok(geometry.buttonHeight>=44)
  console.log(JSON.stringify({width,keyboard:'PASS',tapClick:'PASS',nativeScrollSnap:'PASS',swiped,verticalScroll:'PASS',filtersArchiveBackSearch:'PASS',reducedMotion:'PASS',geometry,touchEvidence:mobile?'CDP emulation, NOT physical device':'desktop mouse/keyboard'}))
 }
 await send('Page.navigate',{url:base+'/scripts/fixtures/calendar/season-carousel.html'})
 await until("!!window.carouselFixture && !!document.querySelector('.calendar-season-placeholder')")
 assert.equal(await js("document.querySelector('.calendar-season-placeholder').textContent"),'2026')
 await js('carouselFixture.set([2024,2027],2027)');await settled(2027)
 await js("document.querySelector('[data-year=\"2027\"]').focus()")
 await key('ArrowLeft','ArrowLeft',37);await settled(2024)
 await key('ArrowRight','ArrowRight',39);await settled(2027)
 assert.deepEqual(await js('carouselFixture.changes'),[2024,2027])
 await js('carouselFixture.set([2025],2025)');await settled(2025)
 await js("document.querySelector('[data-year=\"2025\"]').focus()")
 await key('ArrowLeft','ArrowLeft',37);await key('ArrowRight','ArrowRight',39)
 assert.equal(await year(),2025)
 await js('carouselFixture.set([2024,2027],2026)')
 await until("document.querySelectorAll('.calendar-season-track button').length===2")
 assert.equal(await js("document.querySelectorAll('.calendar-season-track [aria-pressed=true]').length"),0)
 assert.ok(await js("document.querySelector('.calendar-season-caption').textContent.includes('2026')"))
 await js('carouselFixture.set([],2026)');await until("!!document.querySelector('.calendar-season-placeholder')")
 assert.deepEqual(await js('carouselFixture.changes'),[2024,2027])
 console.log(JSON.stringify({fixture:'sparse/single/empty/late-data/absent-primary',result:'PASS',synthetic:true}))
} finally {socket.close()}
