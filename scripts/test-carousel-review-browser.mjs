import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
const base = process.env.TRI_APP_URL ?? 'http://127.0.0.1:5175'
const cdp = process.env.TRI_CDP_URL ?? 'http://127.0.0.1:9242'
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
const value = () => js("({selected:document.querySelector('[data-year][aria-pressed=true]')?.dataset.year,left:document.querySelector('.calendar-season-track')?.scrollLeft,changes:[...carouselFixture.changes]})")
const set = async (years, current) => {
 await js(`carouselFixture.set(${JSON.stringify(years)},${current})`)
 await until(`document.querySelector('[data-year="${current}"][aria-pressed=true]')!==null`)
 await send('Runtime.evaluate',{expression:'new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))',awaitPromise:true})
}
let hook
try {
 await send('Page.enable');await send('Runtime.enable')
 hook = await send('Page.addScriptToEvaluateOnNewDocument',{source:`window.__blockedScrollend=0;const original=EventTarget.prototype.addEventListener;EventTarget.prototype.addEventListener=function(type,...args){if(type==='scrollend'){window.__blockedScrollend++;return}return original.call(this,type,...args)}`})
 await send('Page.navigate',{url:base+'/scripts/fixtures/calendar/season-carousel.html'})
 await until('!!window.carouselFixture')
 await set([2024,2025,2026,2027],2027)
 // Browser-level fault injection: interrupt a pending smooth request with an actual native instant scroll.
 await js(`(()=>{const n=document.querySelector('.calendar-season-track');document.querySelector('[data-year="2024"]').click();const b=n.querySelector('[data-year="2025"]');n.scrollTo({left:b.offsetLeft+b.offsetWidth/2-n.clientWidth/2,behavior:'instant'})})()`)
 await new Promise(r=>setTimeout(r,500))
 console.log(JSON.stringify({scenario:'interrupted target with scrollend unavailable',blockedScrollend:await js('__blockedScrollend'),...await value()}))
 assert.equal((await value()).selected,'2025')
 // All subsequent checks still run with actual scrollend listeners suppressed.
 const aligned = async expected => {
  await until(`document.querySelector('[data-year="${expected}"][aria-pressed=true]')!==null`)
  await until("(()=>{const n=document.querySelector('.calendar-season-track'),b=n.querySelector('[aria-pressed=true]');return b&&Math.abs(b.offsetLeft+b.offsetWidth/2-n.clientWidth/2-n.scrollLeft)<2})()")
 }
 await aligned(2025)
 await set([2024,2025,2026,2027],2027)
 await js(`carouselFixture.changes.length=0;document.querySelector('[data-year="2024"]').click();document.querySelector('[data-year="2026"]').click()`)
 await aligned(2026)
 assert.deepEqual(await js('carouselFixture.changes'),[2026])
 console.log('PASS rapid consecutive selections: one final callback, fallback only')
 await set([2024,2025,2026,2027],2027)
 await js(`(()=>{carouselFixture.changes.length=0;const n=document.querySelector('.calendar-season-track');document.querySelector('[data-year="2024"]').click();n.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));const b=n.querySelector('[data-year="2025"]');n.scrollTo({left:b.offsetLeft+b.offsetWidth/2-n.clientWidth/2,behavior:'instant'});window.dispatchEvent(new PointerEvent('pointerup'))})()`)
 await aligned(2025)
 assert.deepEqual(await js('carouselFixture.changes'),[2025])
 console.log('PASS new gesture during pending navigation: actual final center wins (controlled pointer events)')
 await key('Tab','Tab',9) // establish keyboard modality before testing focus-visible
 for(const [activation,code,keyCode,expected] of [['Enter','Enter',13,2026],[' ','Space',32,2024]]) {
  await js(`document.querySelector('[data-year="${expected}"]').focus({preventScroll:true})`)
  assert.equal(await js('getComputedStyle(document.activeElement).outlineStyle'),'solid')
  await key(activation,code,keyCode)
  await aligned(expected)
  assert.equal(await js('Number(document.activeElement.dataset.year)'),expected)
  console.log('PASS native '+code+' activation + focus + alignment, fallback only')
 }
 // Observe beyond the debounce to detect repeated callbacks rather than silently accepting a timer loop.
 const finalChanges=await js('[...carouselFixture.changes]')
 await new Promise(r=>setTimeout(r,500))
 assert.deepEqual(await js('carouselFixture.changes'),finalChanges)
 await js('carouselFixture.set([2024,2027],2026)')
 await until("!!document.querySelector('.calendar-season-unavailable')")
 assert.equal(await js("document.querySelector('.calendar-season-placeholder').firstChild.textContent"),'2026')
 assert.equal(await js("document.querySelector('.calendar-season-unavailable').textContent"),'Сезон пока недоступен')
 assert.equal(await js("document.querySelectorAll('[data-year][aria-pressed=true]').length"),0)
 if(process.env.TRI_EVIDENCE_DIR){const image=await send('Page.captureScreenshot',{format:'png'});await fs.writeFile(process.env.TRI_EVIDENCE_DIR+'/absent-season.png',Buffer.from(image.data,'base64'))}
 await js('carouselFixture.set([2024,2026,2027],2026)');await aligned(2026)
 assert.equal(await js("!!document.querySelector('.calendar-season-unavailable')"),false)
 assert.deepEqual(await js('carouselFixture.changes'),finalChanges)
 await js('carouselFixture.set([2024,2027],2026)')
 await until("!!document.querySelector('.calendar-season-unavailable')")
 await js("document.querySelector('[data-year=\"2027\"]').focus({preventScroll:true})")
 await key('Enter','Enter',13);await aligned(2027)
 assert.equal(await js("!!document.querySelector('.calendar-season-unavailable')"),false)
 console.log('PASS absent primary visible, late data preserves value, explicit user selection works')
 console.log('PASS actual fallback without scrollend; suppressed registrations='+await js('__blockedScrollend'))
} finally {if(hook)await send('Page.removeScriptToEvaluateOnNewDocument',{identifier:hook.identifier});socket.close()}
