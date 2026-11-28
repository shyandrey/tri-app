// CAL-03D local built-app crop gallery. No remote API/Feedback calls.
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import {spawn} from 'node:child_process'
import {preview,createServer} from 'vite'
import {assertBrowserPortFree,waitForBrowserTarget,stopBrowser} from './preview-browser-readiness.mjs'
const out=process.env.TRI_CAL03D_EVIDENCE??'/private/tmp/300w-cal03d-gallery'
await fs.mkdir(out+'/renders',{recursive:true})
const loader=await createServer({mode:'season2027-preview',server:{middlewareMode:true,watch:null,hmr:false},appType:'custom',logLevel:'silent'})
const {calendar2027Views:races}=await loader.ssrLoadModule('/src/data/raceEditions.ts')
await loader.close()
const server=await preview({preview:{host:'127.0.0.1',port:5198,strictPort:true},logLevel:'silent'})
const matrix=[[320,700],[375,812],[390,844],[440,956],[667,375],[844,390],[956,440],[1200,1600]]
let browser,socket;const errors=[],startup={observations:[],stderr:'',exit:null},renders=[],network=[]
try{
 await assertBrowserPortFree()
 browser=spawn(process.env.CHROME_BIN??'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--no-first-run','--no-default-browser-check','--remote-debugging-port=9387','--user-data-dir='+out+'/chrome','about:blank'],{stdio:['ignore','ignore','pipe']})
 browser.stderr.on('data',b=>startup.stderr+=b.toString());browser.on('error',e=>startup.spawnError=e.message);browser.on('exit',(code,signal)=>startup.exit={code,signal})
 const target=await waitForBrowserTarget({browser,startup});socket=new WebSocket(target.webSocketDebuggerUrl);await new Promise((r,j)=>{socket.onopen=r;socket.onerror=j})
 let seq=0;const pending=new Map()
 socket.onmessage=e=>{const d=JSON.parse(e.data);if(d.id){const p=pending.get(d.id);pending.delete(d.id);clearTimeout(p.timer);d.error?p.reject(Error(JSON.stringify(d.error))):p.resolve(d.result)}else if(d.method==='Runtime.exceptionThrown')errors.push(d.params.exceptionDetails.text);else if(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error')errors.push(JSON.stringify(d.params.args));else if(d.method==='Network.responseReceived'&&d.params.type==='Image')network.push({url:d.params.response.url,status:d.params.response.status,cache:d.params.response.fromDiskCache,bytes:d.params.response.encodedDataLength})}
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;const timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout '+method))},15000);pending.set(id,{resolve,reject,timer});socket.send(JSON.stringify({id,method,params}))})
 const js=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});assert.ok(!r.exceptionDetails,JSON.stringify(r.exceptionDetails));return r.result.value}
 const until=async expression=>{const end=Date.now()+15000;while(Date.now()<end){if(await js(expression))return;await new Promise(r=>setTimeout(r,30))}throw Error('UI timeout '+expression)}
 await send('Page.enable');await send('Runtime.enable');await send('Network.enable')
 await send('Page.addScriptToEvaluateOnNewDocument',{source:`const clock=new URLSearchParams(location.search).get('clock');const D=Date;window.Date=class extends D{constructor(...a){super(...(a.length?a:[clock]))}static now(){return D.parse(clock)}};Math.random=()=>0;const f=fetch;window.fetch=(u,o)=>{if(String(u).includes('/api/'))return Promise.resolve(new Response(JSON.stringify({items:[]}),{headers:{'Content-Type':'application/json'}}));return f(u,o)};`})
 for(const theme of ['dark','light']){
  await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'},{name:'prefers-color-scheme',value:theme}]})
  for(const [width,height] of matrix){
   await send('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:width<1024})
   for(const r of races.filter(r=>!process.env.TRI_CAL03D_EDITIONS||process.env.TRI_CAL03D_EDITIONS.split(',').includes(r.editionId))){
    await send('Page.navigate',{url:`http://127.0.0.1:5198/?clock=${r.dateISO}T12:00:00Z#/home`})
    const selector=`[...document.querySelectorAll('.showcase-card')].find(c=>c.querySelector('button')?.getAttribute('aria-label')===${JSON.stringify('Открыть '+r.name)})`
    await until(`!!(${selector})`)
    await js(`window.reviewCard=${selector};reviewCard.scrollIntoView({block:'center',inline:'center',behavior:'instant'})`)
    await until('reviewCard.querySelector("img")?.complete&&reviewCard.querySelector("img").naturalWidth>0')
    await js('reviewCard.querySelector("img").decode()')
    // Navigation scroll restoration and compositor snapping must settle before capture.
    await js(`new Promise((resolve,reject)=>{const end=performance.now()+4000;let stable=0,last;function frame(){const t=reviewCard.parentElement;t.scrollTo({left:reviewCard.offsetLeft-(t.clientWidth-reviewCard.clientWidth)/2,behavior:'instant'});const r=reviewCard.getBoundingClientRect(),value=[r.x,r.y,t.scrollLeft].join(',');stable=value===last?stable+1:0;last=value;if(stable>=24&&r.x>=0&&r.right<=innerWidth+1)return resolve();if(performance.now()>end)return reject(Error('Showcase did not settle'));requestAnimationFrame(frame)}frame()})`)

    const measure=()=>js(`(()=>{const c=reviewCard,h=c.querySelector('h2'),content=c.querySelector('.showcase-card__content'),b=c.querySelector('button'),i=c.querySelector('img');const rect=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom}};return {card:rect(c),title:rect(h),content:rect(content),button:rect(b),image:rect(i),src:i.currentSrc,fit:getComputedStyle(i).objectFit,position:getComputedStyle(i).objectPosition,titleOverflow:h.scrollWidth>h.clientWidth+1,bodyOverflow:document.documentElement.scrollWidth>innerWidth+1,background:getComputedStyle(document.body).backgroundColor,text:c.innerText}})()`)
    const m=await measure();await js('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))');const settled=await measure()
    assert.ok(Math.abs(m.card.height-settled.card.height)<=1,'image-induced card shift');assert.equal(m.fit,'cover');assert.equal(m.position,'50% 50%');assert.equal(m.bodyOverflow,false)
    const issues=[]
    if(m.titleOverflow)issues.push('Title horizontal overflow')
    if(m.content.y<m.card.y||m.content.bottom>m.card.bottom)issues.push('Overlay content outside card')
    if(m.title.right>m.button.x)issues.push('Title/action horizontal overlap')
    const file=`renders/${r.editionId}-${width}-${theme}.png`
    const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false,clip:{x:m.card.x,y:m.card.y,width:m.card.width,height:m.card.height,scale:1}})
    await fs.writeFile(out+'/'+file,Buffer.from(shot.data,'base64'))
    renders.push({editionId:r.editionId,name:r.name,width,height,theme,dpr:1,file,issues,...m})
    if(width===390&&theme==='dark'){
     await js('reviewCard.querySelector("button").click()');await until(`location.hash===${JSON.stringify('#/race/'+r.editionId)}&&!!document.querySelector('.race-detail')`)
    }
   }
   await fs.writeFile(out+'/renders.json',JSON.stringify(renders,null,2));console.log('Captured',theme,width,renders.length)
  }
 }
 assert.deepEqual(errors,[])
 await fs.writeFile(out+'/result.json',JSON.stringify({status:'PASS',renders:renders.length,matrix,themes:['dark','light OS preferences; app controlled dark theme'],dpr:1,errors,layoutReviews:renders.filter(r=>r.issues.length).length,ownerCropApproval:'PENDING',physicalDevice:'NOT RUN'},null,2))
}finally{socket?.close();if(browser)await stopBrowser(browser);await new Promise(r=>server.httpServer.close(r));await fs.writeFile(out+'/chrome-diagnostics.json',JSON.stringify(startup,null,2));await fs.writeFile(out+'/network.json',JSON.stringify(network,null,2));await fs.writeFile(out+'/errors.json',JSON.stringify(errors,null,2))}
