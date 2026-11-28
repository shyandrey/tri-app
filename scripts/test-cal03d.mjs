import {imageSourcePath} from './showcase-source.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {createServer} from 'vite'
import sharp from 'sharp'
const delivery=JSON.parse(await fs.readFile('docs/design/2027-artwork-delivery.json'))
const records=JSON.parse(await fs.readFile('src/generated/image-variants.json'))
const hash=b=>createHash('sha256').update(b).digest('hex')
test('21 approved originals: exact bytes, decoded dimensions, unique editions,63 aspect-preserving derivatives',async()=>{
 assert.equal(delivery.assets.length,21);assert.equal(new Set(delivery.assets.map(a=>a.editionId)).size,21)
 for(const a of delivery.assets){
  const source=`src/assets/showcase/2027/${a.editionId}.png`,b=await fs.readFile(imageSourcePath(source)),m=await sharp(b).metadata()
  assert.equal(hash(b),a.sha256);assert.equal(b.length,a.bytes);assert.equal(m.width,a.width);assert.equal(m.height,a.height)
  const vs=records.filter(r=>r.source===source).sort((a,b)=>a.width-b.width);assert.equal(vs.length,3)
  for(const [i,v] of vs.entries()){const d=await sharp(v.file).metadata();assert.equal(d.width,Math.min([640,1280,1672][i],a.width));assert.ok(Math.abs(d.height-a.height*d.width/a.width)<=1);assert.equal(d.format,'webp')}
 }
})
test('historical assets and all non-showcase derivatives remain byte-identical',async()=>{
 const before=JSON.parse(execFileSync('git',['show','3f1da3fb3cb2ccf748bd3fcf4e93a8fcf7ea5409:src/generated/image-variants.json'],{encoding:'utf8'}))
 for(const r of before){assert.deepEqual(records.find(v=>v.file===r.file),r);assert.equal(hash(await fs.readFile(r.file)),hash(execFileSync('git',['show','3f1da3fb3cb2ccf748bd3fcf4e93a8fcf7ea5409:'+r.file])))}
})
test('25 exact edition mappings;4 reuse and all historical lookups preserved',async()=>{
 const s=await createServer({server:{middlewareMode:true,watch:null,hmr:false},appType:'custom',logLevel:'silent'})
 try{
 const {calendar2027Views,allRaceEditionViews}=await s.ssrLoadModule('/src/data/raceEditions.ts')
 const images=await s.ssrLoadModule('/src/data/showcaseImages.ts')
 assert.equal(calendar2027Views.length,25)
 for(const a of delivery.assets)assert.deepEqual(images.showcaseImageKeys(calendar2027Views.find(r=>r.editionId===a.editionId)),[a.editionId])
 const before=execFileSync('git',['show','3f1da3fb3cb2ccf748bd3fcf4e93a8fcf7ea5409:src/data/showcaseImages.ts'],{encoding:'utf8'})
 const current=await fs.readFile('src/data/showcaseImages.ts','utf8')
 const stripped=current.replace('  // CAL-03D: owner-approved illustrative originals; final rendered crop approval pending.\n','').split('\n').filter(l=>!delivery.assets.some(a=>l===`  '${a.editionId}': ['${a.editionId}'],`)).join('\n')
 assert.equal(stripped,before)
 for(const id of delivery.reuseEditionIds)assert.ok(images.pickShowcaseImage(calendar2027Views.find(r=>r.editionId===id)))
 assert.ok(allRaceEditionViews.filter(r=>r.year<2027).length>0)
 assert.deepEqual(images.showcaseImageKeys({raceId:'ironman-70-3-world-championship',editionId:'unknown'}),[])
 }finally{await s.close()}
})
