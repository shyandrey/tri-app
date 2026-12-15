import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import {execFileSync} from 'node:child_process'
import {parseStatsPtoResults} from './import-race-results.mjs'
import {parseFreshTop10} from './prepare-t100-standings.mjs'
import {selectEditions,prepareRace,matchStandings,verifyFreshness,validateStandingsReview,fetchSource,parseArgs,hash} from './prepare-sports-update.mjs'
const url='https://stats.protriathletes.org/race/dubai-t100/2026/results'
const evidence=JSON.parse(await fs.readFile('scripts/fixtures/result-imports/dubai-2026.json'))
const parsed=parseStatsPtoResults(await fs.readFile('scripts/fixtures/result-imports/dubai-2026.html','utf8'))
const normalize=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z]/g,'')
const athletes=parsed.groups.flatMap(g=>g.rows).map((r,i)=>({id:500+i,nameEn:r.result.athleteName,gender:r.result.gender,countryCode:r.result.countryCode}))
const editions=evidence.editions.map(e=>({...e,statsPtoUrl:url}))
test('full source fields/statuses and stable matched IDs preserved without mutations',()=>{
 const before=structuredClone({parsed,athletes,editions});const p=prepareRace(parsed,editions,[],athletes,normalize,[])
 assert.equal(p.rows.length,41);assert.equal(p.counts.MPRO.total,21);assert.equal(p.counts.WPRO.total,20);assert.equal(p.counts.MPRO.DNF+p.counts.WPRO.DNF,4);assert.equal(p.blockers.length,0)
 assert.deepEqual(p.matches.map(x=>x.athleteId).sort(),athletes.map(a=>a.id).sort());assert.deepEqual({parsed,athletes,editions},before)
 for(const r of p.rows){const source=parsed.groups.flatMap(g=>g.rows).find(x=>x.result.athleteName===r.athleteName).result;assert.deepEqual(r,{...source,raceEditionId:editions[0].editionId})}
})
test('edition/source/year/date/full-gender guards',()=>{
 assert.equal(selectEditions([editions[0].editionId],url,editions,parsed,'2026-11-15').length,1)
 for(const mutate of [x=>x[0].dateISO='2026-11-13',x=>x[0].gender='MPRO',x=>x[0].statsPtoUrl=url+'x']){const e=structuredClone(editions);mutate(e);assert.throws(()=>selectEditions([e[0].editionId],url,e,parsed,'2026-11-15'))}
 assert.throws(()=>selectEditions(['missing'],url,editions,parsed));assert.throws(()=>selectEditions([editions[0].editionId],url,editions,parsed,'2026-11-01'))
})
test('existing results, duplicate/ambiguous identity and source profile conflicts block',()=>{
 assert.throws(()=>prepareRace(parsed,editions,[{raceEditionId:editions[0].editionId}],athletes,normalize,[]))
 assert.throws(()=>prepareRace(parsed,editions,[],[...athletes,athletes[0]],normalize,[]))
 const p=structuredClone(parsed);p.groups[0].rows.push(p.groups[0].rows[0]);assert.throws(()=>prepareRace(p,editions,[],athletes,normalize,[]))
 assert.ok(prepareRace(parsed,editions,[],athletes,normalize,[{id:athletes[0].id,url:'https://stats.protriathletes.org/athlete/wrong'}]).blockers.length)
})
test('unmatched profiles/names remain proposals with no invented IDs or transliteration',()=>{
 const p=prepareRace(parsed,editions,[],[],normalize,[]);assert.equal(p.proposals.length,41);assert.ok(p.blockers.length);assert.ok(p.proposals.every(x=>x.athleteId===null&&x.proposedNameRu===null))
})
test('DNS/DSQ retained by existing parser/proposal mechanism',()=>{
 const p=structuredClone(parsed);p.groups[0].rows[0].result.position='DNS';p.groups[0].rows[1].result.position='DSQ';const r=prepareRace(p,editions,[],athletes,normalize,[]);assert.equal(r.counts.WPRO.DNS,1);assert.equal(r.counts.WPRO.DSQ,1)
})
const dubaiStandings=JSON.parse(await fs.readFile('scripts/fixtures/official-standings/t100-post-dubai-2026.json','utf8'))
const tables=[]
for(const [g,sex]of [['M','men'],['W','women']]){
 const html=await fs.readFile(`scripts/fixtures/official-standings/t100-2026-post-dubai-${sex}.html`,'utf8')
 const approved=dubaiStandings.tables.find(t=>t.gender===g)
 assert.equal(hash(html),approved.snapshotSha256)
 test('fresh T100 '+g+' exact source TOP10 and approved stable IDs',()=>{
  const t=parseFreshTop10(html,g,2026),a=approved.rows.map(r=>({id:r.athleteId,nameEn:r.athleteName,gender:g,countryCode:r.nationalityNormalized})),m=approved.rows.map(r=>({id:r.athleteId,url:r.athleteSourceUrl,approvedBy:'owner'}))
  assert.deepEqual(t.rows,approved.rows.map(({athleteId,...row})=>row))
  const matched=matchStandings(t,a,m,normalize);assert.deepEqual(matched.rows.map(r=>[r.athleteId,r.officialRank,r.officialPoints]),approved.rows.map(r=>[r.athleteId,r.officialRank,r.officialPoints]));assert.throws(()=>matchStandings(t,a.slice(1),m,normalize));assert.throws(()=>matchStandings(t,[...a,a[0]],m,normalize))
 })
 test('T100 '+g+' rejects wrong season/missing table/points',()=>{assert.throws(()=>parseFreshTop10(html,g,2025));assert.throws(()=>parseFreshTop10('',g,2026));assert.throws(()=>parseFreshTop10(html.replace('class="points">','class="missing">'),g,2026))})
 tables.push({...parseFreshTop10(html,g,2026),source:{method:'OFFICIAL_HTML',url:approved.sourceUrl,sha256:hash(html),observedAt:'2026-11-15T00:00:00Z'}})
}
test('source order and tied points preserved; equal official ranks not renumbered',()=>{
 assert.deepEqual(tables[1].rows.slice(7,9).map(r=>[r.officialRank,r.officialPoints]),[[8,41],[9,41]])
 const t=structuredClone(tables[1]);t.rows=t.rows.map((r,i)=>({...r,athleteId:i+1}));t.rows[8].officialRank=8;validateStandingsReview(t);assert.equal(t.rows[8].officialRank,8)
})
test('common IRONMAN review interface, no scraper or runtime integration',()=>{
 const t=structuredClone(tables[0]);t.series='IRONMAN_PRO_SERIES';t.source.method='OWNER_OFFICIAL_SCREENSHOT';t.source.url='https://www.ironman.com/proseries/standings/2026';t.rows=t.rows.map((r,i)=>({...r,athleteId:i+1}));validateStandingsReview(t);t.rows[0].athleteId=null;assert.throws(()=>validateStandingsReview(t))
})
test('freshness is explicit, expires, binds both snapshots and after-race identity',()=>{
 const now=Date.parse('2026-11-15T12:00:00Z'),e={afterRace:url,reviewedBy:'test-reviewer',reviewedAt:'2026-11-15T11:00:00Z',statement:'synthetic reviewed fixture',tables:tables.map(t=>({sourceUrl:t.sourceUrl,sha256:t.source.sha256,evidenceUrl:url,explanation:'test only'}))}
 verifyFreshness(e,tables,url,now);assert.throws(()=>verifyFreshness(null,tables,url,now));assert.throws(()=>verifyFreshness(e,tables,url,now+86400001));assert.throws(()=>verifyFreshness(e,tables,url+'x',now));e.tables[0].sha256='0'.repeat(64);assert.throws(()=>verifyFreshness(e,tables,url,now))
})
test('HTTP/source failures and unsupported CLI fail closed',async()=>{
 await assert.rejects(fetchSource(url,async()=>({status:404})));await assert.rejects(fetchSource(url,async()=>{throw Error('redirect')}));assert.throws(()=>parseArgs(['results','--url',url,'--race','x','--out','relative']));assert.throws(()=>parseArgs(['results','--url',url,'--race','x','--out','/tmp/x','--write','true']))
})
test('historical data, IDs, registries and TRI formula unchanged in candidate',()=>{assert.equal(execFileSync('git',['diff','HEAD','--','src/data','src/utils/athleteRanking.ts'],{encoding:'utf8'}),'')})

// Synthetic CLI capture: fixture HTML via a mocked fetch, never external network.
// This models LIVE_GET provenance for validator tests, not actual sports evidence.
const {readBundle}=await import('./sports-candidate.mjs')
const {resumeLiveTables,freshnessBlocker}=await import('./prepare-sports-update.mjs')
const {createServer}=await import('vite')
const {spawnSync}=await import('node:child_process')
const os=await import('node:os'),path=await import('node:path')
const temp=await fs.mkdtemp(path.join(os.tmpdir(),'sports-resume-test-'))
const capture=path.join(temp,'capture'),freshFile=path.join(temp,'freshness.json'),mock=path.join(temp,'capture-fetch.mjs'),deny=path.join(temp,'deny-fetch.mjs')
await fs.writeFile(mock,`import fs from 'node:fs/promises';globalThis.fetch=async url=>{const sex=url.endsWith('/men')?'men':url.endsWith('/women')?'women':null;if(!sex)throw Error('Unexpected request');const html=await fs.readFile(${JSON.stringify(process.cwd())}+'/scripts/fixtures/official-standings/t100-2026-post-dubai-'+sex+'.html','utf8');return {status:200,headers:new Map([['content-type','text/html']]),text:async()=>html}};`)
await fs.writeFile(deny,"globalThis.fetch=()=>{throw Error('NETWORK FORBIDDEN IN RESUME TEST')};")
const cli=(preload,args)=>spawnSync(process.execPath,['--import',preload,'scripts/prepare-sports-update.mjs','t100','--season','2026','--after-race',url,...args],{encoding:'utf8'})
const captured=cli(mock,['--out',capture]);assert.equal(captured.status,1,captured.stderr)
const liveBundle=await readBundle(capture),report=JSON.parse(liveBundle.files['review.json']),integrity=JSON.parse(liveBundle.files['integrity.json'])
assert.deepEqual(report.blockers,[freshnessBlocker])
const review={...JSON.parse(liveBundle.files['freshness-template.json']),reviewedBy:'synthetic test reviewer',reviewedAt:new Date().toISOString(),statement:'Fixture-only post-race evidence',tables:JSON.parse(liveBundle.files['freshness-template.json']).tables.map(t=>({...t,evidenceUrl:url,explanation:'Synthetic test fixture'}))}
await fs.writeFile(freshFile,JSON.stringify(review))
const vs=await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom',logLevel:'silent'})
let liveData
try{const a=await vs.ssrLoadModule('/src/data/athletes/index.ts'),r=await vs.ssrLoadModule('/src/data/results/index.ts'),n=await vs.ssrLoadModule('/src/data/athleteIdentity.ts');liveData={athletes:a.athletes,results:r.raceResults,normalize:n.normalizeAthleteIdentityName}}finally{await vs.close()}
const liveMappings=JSON.parse(await fs.readFile('src/data/athletes/ptoProfileMappings.json')).mappings
const opts={season:2026,'after-race':url}
const runResume=(b=liveBundle,f=review,o=opts,base=report.base,protectedHashes=integrity.protectedFiles)=>resumeLiveTables(b,o,base,protectedHashes,liveData,liveMappings,f)
const mutateFile=(bundle,file,change)=>{const j=JSON.parse(bundle.files[file]);change(j);bundle.files[file]=JSON.stringify(j);bundle.manifest.files[file]=hash(bundle.files[file])}
test('resume CLI uses zero network, preserves exact bytes/timestamps, seals new bundle, leaves input intact',async()=>{
 const before=await readBundle(capture),output=path.join(temp,'resumed');const r=cli(deny,['--resume-live-bundle',capture,'--freshness',freshFile,'--out',output]);assert.equal(r.status,0,r.stderr+r.stdout)
 const after=await readBundle(output);assert.equal(JSON.parse(after.files['review.json']).status,'READY_FOR_OWNER_REVIEW')
 for(const name of ['men.html','women.html','standings-proposal.json'])assert.equal(after.files[name],before.files[name])
 assert.deepEqual(await readBundle(capture),before);assert.equal(runResume().length,2)
})
test('readBundle rejects changed bytes and standalone HTML input',async()=>{
 const target=path.join(temp,'tamper');await fs.cp(capture,target,{recursive:true});await fs.appendFile(path.join(target,'men.html'),'changed')
 await assert.rejects(readBundle(target),/digest mismatch/);await assert.rejects(readBundle(path.join(capture,'men.html')))
})
for(const [label,file,change]of [
 ['additional blocker','review.json',r=>r.blockers.push('identity conflict')],
 ['different blocker','review.json',r=>r.blockers=['Changed source since freshness review']],
 ['test marker','review.json',r=>r.testOnly={id:'fixture'}],
 ['offline mode','review.json',r=>r.sourceMode='TEST_ONLY_OFFLINE'],
 ['wrong base','integrity.json',r=>r.base='0'.repeat(40)],
 ['wrong report base','review.json',r=>r.base='0'.repeat(40)],
 ['wrong season','review.json',r=>r.year=2025],
 ['wrong source','review.json',r=>r.source='https://example.com'],
 ['wrong after-race','review.json',r=>r.afterRace=url.replace('dubai','qatar')],
 ['wrong template after-race','freshness-template.json',r=>r.afterRace=url.replace('dubai','qatar')],
 ['protected drift','integrity.json',r=>r.protectedFiles.extra='x'],
 ['proposal points','standings-proposal.json',r=>r.tables[0].rows[0].officialPoints++],
 ['proposal URL','standings-proposal.json',r=>r.tables[0].source.url='https://example.com'],
 ['proposal hash','standings-proposal.json',r=>r.tables[0].source.sha256='0'.repeat(64)],
 ['template hash','freshness-template.json',r=>r.tables[0].sha256='0'.repeat(64)],
 ['stale observation','standings-proposal.json',r=>r.tables[0].source.observedAt=new Date(Date.now()-86400001).toISOString()],
 ['future observation','standings-proposal.json',r=>r.tables[0].source.observedAt=new Date(Date.now()+86400000).toISOString()],
 ['offline table','standings-proposal.json',r=>r.tables[0].source.mode='TEST_ONLY_OFFLINE'],
])test('resume rejects '+label,()=>{const b=structuredClone(liveBundle);mutateFile(b,file,change);assert.throws(()=>runResume(b))})
test('resume rejects stale/future review, wrong review hash, and untrusted evidence',()=>{
 for(const change of [f=>f.reviewedAt=new Date(Date.now()-86400001).toISOString(),f=>f.reviewedAt=new Date(Date.now()+86400000).toISOString(),f=>f.tables[0].sha256='0'.repeat(64),f=>f.tables[0].evidenceUrl='https://example.com']){const f=structuredClone(review);change(f);assert.throws(()=>runResume(liveBundle,f))}
})
test('resume rejects extra offline evidence even with valid local digest',()=>{const b=structuredClone(liveBundle);b.files['fixture-provenance.json']='{}';b.manifest.files['fixture-provenance.json']=hash('{}');assert.throws(()=>runResume(b))})
test('resume arguments reject offline/test modes, relative paths and missing freshness',()=>{
 const base=['t100','--season','2026','--after-race',url,'--out',path.join(temp,'unused')]
 for(const extras of [['--resume-live-bundle',capture],['--resume-live-bundle','relative','--freshness',freshFile],['--resume-live-bundle',capture,'--freshness',freshFile,'--test-only','true'],['--resume-live-bundle',capture,'--freshness',freshFile,'--html','anything']])assert.throws(()=>parseArgs([...base,...extras]))
})
test.after(async()=>{await fs.rm(temp,{recursive:true,force:true})})
