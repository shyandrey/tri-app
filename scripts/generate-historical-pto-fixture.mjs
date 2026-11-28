// Read-only export from the independently checked out pre-CAL reference.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {createServer} from 'vite'
import fs from 'node:fs/promises'
import path from 'node:path'
const sha='b97aad29e0468b6ea4a98449ebb7d97e9de12239'
const root=path.resolve(process.argv[2]??'')
assert.equal(execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),sha)
assert.equal(execFileSync('git',['status','--porcelain','--untracked-files=no'],{cwd:root,encoding:'utf8'}).trim(),'')
const server=await createServer({root,configFile:false,server:{middlewareMode:true,watch:null,hmr:false},appType:'custom',logLevel:'silent'})
try {
 const data=await server.ssrLoadModule('/src/data/raceEditions.ts'),urls=await server.ssrLoadModule('/src/data/statsPtoRaceUrls.ts')
 const history=rows=>rows.filter(e=>e.year>=2024&&e.year<=2026).map(e=>({id:e.id??e.editionId,raceId:e.raceId,year:e.year,url:e.statsPtoUrl??null,resolverUrl:urls.getStatsPtoUrl(e.raceId,e.year)??null}))
 assert.equal(data.allRaceEditionViews.length,87);assert.ok(data.allRaceEditionViews.every(e=>e.year<=2026))
 const sources={}
 for(const p of ['src/data/raceEditions.ts','src/data/statsPtoRaceUrls.ts'])sources[p]=createHash('sha256').update(await fs.readFile(path.join(root,p))).digest('hex')
 process.stdout.write(JSON.stringify({sourceSha:sha,repository:'shyandrey/tri-app',provenance:'Independent pre-CAL Git revision; export normalized and presentation URL identity projections without candidate modules',generator:'scripts/generate-historical-pto-fixture.mjs',sources,editions:history(data.raceEditions),views:history(data.allRaceEditionViews)},null,2)+'\n')
}finally{await server.close()}
