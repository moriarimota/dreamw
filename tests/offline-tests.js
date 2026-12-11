/* Isolated worker tests: no real browser storage or player saves. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{webcrypto,createHash}=require('node:crypto');
const source=fs.readFileSync(path.join(__dirname,'../game/offline-worker.js'),'utf8'),scope='https://example.test/dreamw/',digest=b=>createHash('sha256').update(b).digest('hex');
function environment({storage=new Map(),failure,stall,responseFor,fast=false,cacheStall,version='2'}={}){
 const assets={'index.html':Buffer.from('new index'),'app.js?v=2':Buffer.from('new code'),'assets/a.png':Buffer.alloc(120000,17)},manifest={version,files:[...Object.keys(assets),'offline-manifest.js'],hashes:{},bytes:{}};
 for(const [p,b]of Object.entries(assets)){manifest.hashes[p]=digest(b);manifest.bytes[p]=b.length;}
 assets['offline-manifest.js']=Buffer.from('self.WITCH_OFFLINE='+JSON.stringify(manifest)+';');
 const handlers={},requested=[],messages=[];let claimed=false,skipped=false,inflight=0,max=0;
 const key=r=>typeof r==='string'?r:r.url;
 function open(name){if(!storage.has(name))storage.set(name,new Map());const map=storage.get(name);return{async match(r,options={}){let result=map.get(key(r));if(!result&&options.ignoreSearch){const clean=u=>u.split('?')[0];result=[...map].find(([k])=>clean(k)===clean(key(r)))?.[1];}return result?.clone();},async put(r,response){if(cacheStall?.(key(r)))await new Promise(()=>{});map.set(key(r),response.clone());}};}
 const caches={open:async n=>open(n),keys:async()=>[...storage.keys()],match:async r=>{for(const name of storage.keys()){const v=await open(name).match(r);if(v)return v;}}};
 const context={URL,Request,Response,Headers,Promise,console,TextDecoder,Uint8Array,AbortController,crypto:webcrypto,setTimeout:(fn,ms)=>setTimeout(fn,(stall||fast)?25:ms),clearTimeout,caches,self:{WITCH_RECOVERY_HTML:'<h1>Recovery screen</h1>',registration:{scope},location:{origin:'https://example.test'},clients:{claim:async()=>{claimed=true;},matchAll:async()=>[{postMessage:m=>messages.push({...m})}]},skipWaiting:()=>{skipped=true;},addEventListener:(type,fn)=>handlers[type]=fn}};
 context.fetch=async r=>{const p=r.url.slice(scope.length);requested.push(p);inflight++;max=Math.max(max,inflight);try{if(stall?.(p))await new Promise((resolve,reject)=>{if(r.signal.aborted)reject(Error('aborted'));else r.signal.addEventListener('abort',()=>reject(Error('aborted')),{once:true});});if(failure?.(p))throw Error('offline');await Promise.resolve();return responseFor?responseFor(p,assets):new Response(assets[p]);}finally{inflight--;}};
 context.importScripts=()=>{context.self.WITCH_OFFLINE=manifest;};vm.createContext(context);vm.runInContext(source,context);
 async function event(type,data={}){let pending;handlers[type]({...data,waitUntil:p=>{pending=p;}});await pending;}
 return{storage,assets,manifest,requested,messages,open,caches,event,prepare:()=>event('message',{data:{type:'PREPARE'}}),get claimed(){return claimed;},get skipped(){return skipped;},get max(){return max;},async status(){let value;await event('message',{data:{type:'STATUS'},ports:[{postMessage:s=>value=s}]});return value;},request(p,mode='cors',method='GET'){let response;handlers.fetch({request:{url:scope+p,mode,method},respondWith:p=>response=p});return response;}};
}
test('complete installation reports progress, limits concurrency and waits for permission to activate',async()=>{const e=environment();await e.prepare();assert.equal(e.requested.length,4);assert(e.max<=3);assert(e.messages.some(m=>m.count>0&&m.count<4));assert((await e.status()).complete);assert(!e.skipped);await e.event('activate');assert(e.claimed);await e.event('message',{data:{type:'ACTIVATE'}});assert(e.skipped);});
test('verified old images and unchanged versioned code are reused, changed content is fetched',async()=>{const e=environment(),old=await e.caches.open('witchlife-offline-0.8.1');await old.put(scope+'assets/a.png',new Response(e.assets['assets/a.png']));await old.put(scope+'app.js?v=0.8.1',new Response(e.assets['app.js?v=2']));await old.put(scope+'index.html',new Response('stale HTML'));await e.prepare();assert.deepEqual(e.requested.sort(),['index.html','offline-manifest.js']);assert.equal((await e.status()).reused,2);assert(e.storage.has('witchlife-offline-0.8.1'));});
test('same filename with wrong image bytes is not reused',async()=>{const e=environment(),old=await e.caches.open('witchlife-offline-0.8.1');await old.put(scope+'assets/a.png',new Response('wrong image'));await e.prepare();assert(e.requested.includes('assets/a.png'));});
test('failed downloads preserve successful partial files and old cache; retry fetches only the missing file',async()=>{const e=environment({failure:p=>p.startsWith('app.js')});const old=await e.caches.open('witchlife-offline-0.8.1');await old.put(scope+'index.html',new Response('old game'));await e.prepare();assert.equal((await e.status()).phase,'failed');assert.equal((await e.status()).count,3);assert(e.storage.has('witchlife-offline-0.8.1'));const retry=environment({storage:e.storage});await retry.prepare();assert.deepEqual(retry.requested,['app.js?v=2']);assert.equal((await retry.status()).reused,3);});
test('a stalled file is aborted and retried twice without discarding other downloads',async()=>{const e=environment({stall:p=>p.startsWith('app.js')});await e.prepare();assert.equal((await e.status()).phase,'failed');assert.equal(e.requested.filter(p=>p.startsWith('app.js')).length,2);assert.equal((await e.status()).count,3);});
test('mixed release bytes fail verification and cannot complete an installation',async()=>{const e=environment();e.assets['app.js?v=2']=Buffer.from('outdated CDN response');await e.prepare();assert.equal((await e.status()).phase,'failed');assert(!(await e.status()).complete);assert.equal((await e.open('witchlife-offline-2').match(scope+'app.js?v=2')),undefined);});
test('offline navigation and all assets use cache; APIs and writes are not intercepted',async()=>{const e=environment();await e.prepare();e.requested.length=0;assert((await e.request('index.html','navigate')).ok);for(const p of e.manifest.files)assert((await e.request(p)).ok);assert.equal(e.requested.length,0);assert.equal(e.request('api/state'),undefined);assert.equal(e.request('__health'),undefined);assert.equal(e.request('app.js?v=2','cors','POST'),undefined);});
test('unrelated caches with matching file names are not treated as previous releases',async()=>{const e=environment(),other=await e.caches.open('another-project');await other.put(scope+'assets/a.png',new Response(e.assets['assets/a.png']));await e.prepare();assert(e.requested.includes('assets/a.png'));assert(e.storage.has('another-project'));});

test('updater installs without requesting any game file even when all asset requests stall',async()=>{const e=environment({stall:()=>true});await e.event('install');assert.equal(e.requested.length,0);assert(!e.skipped);await e.event('message',{data:{type:'ACTIVATE'}});assert(e.skipped);await e.event('activate');assert(e.claimed);assert.match(await(await e.request('index.html','navigate')).text(),/Recovery screen/);});
test('partial downloads show the built-in recovery screen, never partial game HTML',async()=>{const e=environment({failure:p=>p.startsWith('app.js')});await e.prepare();assert.equal((await e.status()).phase,'failed');assert.match(await(await e.request('index.html','navigate')).text(),/Recovery screen/);assert(!((await e.status()).complete));const retry=environment({storage:e.storage});await retry.prepare();assert.equal(await(await retry.request('index.html','navigate')).text(),'new index');});
test('overlapping preparation requests share one download operation',async()=>{const e=environment();await Promise.all([e.prepare(),e.prepare(),e.prepare()]);assert.equal(e.requested.length,4);assert((await e.status()).complete);});

test('download bytes are reported before the large file completes',async()=>{
 const e=environment();await e.prepare();const receiving=e.messages.filter(m=>m.file==='assets/a.png'&&m.stage==='receiving');
 assert(receiving.some(m=>m.received===120000&&m.expected===120000&&!m.complete));
 assert(e.messages.some(m=>m.stage==='verifying'));assert(e.messages.some(m=>m.stage==='storing'));
});
test('a response body ignoring abort cannot leave preparation pending forever',async()=>{
 const e=environment({fast:true,responseFor:(p,assets)=>p==='assets/a.png'?new Response(new ReadableStream({start(c){c.enqueue(new Uint8Array([1,2]));},cancel(){return new Promise(()=>{});}})):new Response(assets[p])});
 await e.prepare();assert.equal((await e.status()).phase,'failed');assert.equal(e.requested.filter(p=>p==='assets/a.png').length,2);
 const retry=environment({storage:e.storage});await retry.prepare();assert((await retry.status()).complete);assert.deepEqual(retry.requested,['assets/a.png']);
});
test('a fetch ignoring abort and a stalled cache write both release the retry lock',async()=>{
 for(const options of [{responseFor:(p,assets)=>p==='assets/a.png'?new Promise(()=>{}):new Response(assets[p])},{cacheStall:url=>url.endsWith('assets/a.png')}]){
  const e=environment({...options,fast:true});await e.prepare();assert.equal((await e.status()).phase,'failed');assert(!(await e.status()).complete);
  const retry=environment({storage:e.storage});await retry.prepare();assert((await retry.status()).complete);
 }
});
async function seedLegacy(e,{ready=false,missing=false}={}){
 const cache=await e.open('witchlife-offline-0.10.2'),files=['offline-manifest.js',...Array.from({length:66},(_,i)=>'legacy-'+i),'assets/residents-v2.png'];
 for(const path of files.slice(0,missing?66:67))await cache.put(scope+path,new Response(path==='offline-manifest.js'?'self.WITCH_OFFLINE='+JSON.stringify({version:'0.10.2',files})+';':'cached file'));
 if(ready)await cache.put(scope+'__offline_ready__',new Response('0.10.2'));
}
test('exact 0.10.2 recovery is repaired but never reports complete before it controls clients',async()=>{
 const e=environment({version:'0.10.3'});await seedLegacy(e);await e.event('install');assert(e.skipped);assert(!e.claimed);assert(!e.messages.some(m=>m.complete));assert(!(await e.status()).complete);
 await e.event('activate');assert(e.claimed);assert(e.messages.at(-1).complete);assert((await e.status()).complete);
});
test('ready games and other incomplete caches never trigger automatic activation',async()=>{
 for(const options of [{ready:true},{missing:true}]){const e=environment({version:'0.10.3'});await seedLegacy(e,options);await e.event('install');assert(!e.skipped);assert.equal(e.requested.length,0);}
});
test('failed legacy repair preserves the old worker and partial downloads',async()=>{
 const e=environment({version:'0.10.3',failure:p=>p==='assets/a.png'});await seedLegacy(e);await assert.rejects(e.event('install'));assert(!e.skipped);assert(!e.messages.some(m=>m.complete));assert(e.storage.has('witchlife-offline-0.10.2'));
});

test('legacy hotfix never activates over a ready current game or in a future release',async()=>{
 const current=environment({version:'0.10.3'});await seedLegacy(current);await current.prepare();await current.event('install');assert(!current.skipped);
 const future=environment({version:'0.10.4'});await seedLegacy(future);await future.event('install');assert(!future.skipped);assert.equal(future.requested.length,0);
});
