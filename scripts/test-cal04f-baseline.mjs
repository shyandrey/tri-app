// Disposable Git-state simulation; never stages or commits the candidate.
import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
const root=process.cwd()
const git=(cwd,args)=>execFileSync('git',args,{cwd,encoding:'utf8'})
test('PTO historical expectations are independent of dirty, staged and committed states',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'cal04f-state-fixture-'))
 git(root,['clone','--no-hardlinks','--no-checkout',root,dir])
 git(dir,['checkout','--detach','3f1da3fb3cb2ccf748bd3fcf4e93a8fcf7ea5409'])
 git(dir,['remote','remove','origin'])
 const files=[...new Set([...git(root,['diff','--name-only','HEAD']).trim().split('\n'),...git(root,['ls-files','--others','--exclude-standard']).trim().split('\n')])].filter(Boolean)
 for(const p of files){assert.ok(!p.startsWith('src/assets/showcase/2027/'));fs.mkdirSync(path.dirname(path.join(dir,p)),{recursive:true});fs.copyFileSync(path.join(root,p),path.join(dir,p))}
 fs.symlinkSync(path.join(root,'node_modules'),path.join(dir,'node_modules'),'dir')
 const results=[]
 const env={...process.env};delete env.NODE_TEST_CONTEXT
 for(const state of ['dirty','staged','committed']){
  if(state==='staged')git(dir,['add','--',...files])
  if(state==='committed')git(dir,['-c','user.name=CAL04F Test Only','-c','user.email=fixture@invalid.example','commit','-m','TEST ONLY: disposable baseline state simulation'])
  const status=git(dir,['status','--porcelain'])
  if(state==='committed')assert.equal(status,'');else assert.notEqual(status,'')
  const output=execFileSync(process.execPath,['--test','--test-reporter=tap','scripts/test-cal04b-pto-urls.mjs'],{cwd:dir,env,encoding:'utf8',timeout:60000})
  fs.writeFileSync(path.join(os.tmpdir(),path.basename(dir)+'-'+state+'.log'),output)
  assert.match(output,/pass 8/);assert.match(output,/fail 0/);results.push({state,exitCode:0,tests:8})
 }
 fs.writeFileSync(path.join(os.tmpdir(),path.basename(dir)+'-results.json'),JSON.stringify({dir,results},null,2))
 console.log('Disposable fixture evidence:',dir,JSON.stringify(results))
})
