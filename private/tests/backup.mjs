import assert from 'node:assert/strict';
import { generateCodes, digest } from '../scripts/codes.js';
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';

const codes=generateCodes();
const origin='https://example.org';
const password=generateCodes()[0];
const env={...process.env,PORT:'4389',HUB_DB:mkdtempSync(tmpdir()+'/hub-')+'/test.db',
  HUB_SEED:codes.map(digest).join(','),HUB_ORIGIN:origin,HUB_ADMIN_PASSWORD:password};
const host='http://127.0.0.1:4389';
const call=(key,path='login',body)=>fetch(host+'/'+path,{method:'POST',headers:{Origin:origin,Authorization:'Bearer '+key},body});
const server=spawn(process.execPath,['scripts/hosted.js'],{env,stdio:'inherit'});
try{
  for(let i=0;i<60;i++){
    try{await fetch(host);break}catch{await new Promise(resolve=>setTimeout(resolve,100))}
  }
  const results=await Promise.all([call(codes[0]),call(codes[0])]);
  assert.deepEqual(results.map(r=>r.status).sort(),[200,403]);
  let result;
  for(const key of codes.slice(1)) result=await (await call(key)).json();
  assert.equal(new Set(result.codes).size,10);
  assert.equal((await call(codes[9])).status,403);
  assert.equal((await call(result.codes[0])).status,200);
  const {session}=await (await call(password)).json();
  assert.equal((await call(session,'rotate')).status,200);
  assert.equal((await call(result.codes[1])).status,403);
  assert.equal((await call(session,'Projects','[]')).status,200);
  assert.deepEqual(await (await fetch(host+'/public')).json(),{Projects:[]});
  await call(session,'logout');
  assert.equal((await call(session,'read')).status,403);
  console.log('Backup login, replay, rollover, rotation, publishing and logout passed');
}finally{server.kill()}
