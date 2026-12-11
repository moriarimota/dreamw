/* Runtime caches only. No save, database or localStorage access. */
if(!self.WITCH_OFFLINE)importScripts('./offline-manifest.js');
const MANIFEST=self.WITCH_OFFLINE,CACHE='witchlife-offline-'+MANIFEST.version;
const FILES=MANIFEST.files.map(path=>({path,url:new URL(path,self.registration.scope).href}));
const READY=new URL('__offline_ready__',self.registration.scope).href;
let preparing=null,handoff=false,progress={version:MANIFEST.version,count:0,total:FILES.length,reused:0,phase:'idle'};
// Abort alone is insufficient if a browser leaves a stream/cache promise pending.
function bounded(promise,ms=20000,cancel=()=>{}){
 let timer;return Promise.race([promise,new Promise((resolve,reject)=>{timer=setTimeout(()=>{reject(Error('等待超时'));try{cancel();}catch{}},ms);})]).finally(()=>clearTimeout(timer));
}
async function announce(){try{for(const client of await bounded(self.clients.matchAll({includeUncontrolled:true})))client.postMessage({type:'WITCH_UPDATE_PROGRESS',...progress,complete:!!progress.complete&&!handoff});}catch{}}
async function report(file,stage,received=0){Object.assign(progress,{file:file.path,stage,received,expected:MANIFEST.bytes?.[file.path]||0});await announce();}
async function validBytes(bytes,file){
 const expected=MANIFEST.hashes[file.path];
 if(!expected){try{return file.path==='offline-manifest.js'&&JSON.stringify(JSON.parse(new TextDecoder().decode(bytes).replace(/^self.WITCH_OFFLINE\s*=\s*/,'').trim().replace(/;$/,'')))===JSON.stringify(MANIFEST);}catch{return false;}}
 const digest=await bounded(crypto.subtle.digest('SHA-256',bytes)),actual=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
 return actual===expected;
}
async function valid(response,file){return !!response?.ok&&await validBytes(await bounded(response.clone().arrayBuffer()),file);}
async function download(file){
 let last;
 for(let attempt=0;attempt<2;attempt++){
  const controller=new AbortController();let reader;
  const cancel=()=>{controller.abort();if(reader)reader.cancel().catch(()=>{});};
  try{
   await report(file,attempt?'retrying':'connecting');
   const response=await bounded(fetch(new Request(file.url,{cache:'reload',signal:controller.signal})),20000,cancel);
   if(!response.ok)throw Error('HTTP '+response.status);
   let bytes;
   if(response.body?.getReader){
    reader=response.body.getReader();const chunks=[];let size=0,lastReport=0;
    while(true){
     const part=await bounded(reader.read(),20000,cancel);if(part.done)break;
     chunks.push(part.value);size+=part.value.length;
     if(Date.now()-lastReport>=500){await report(file,'receiving',size);lastReport=Date.now();}
    }
    bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
   }else bytes=await bounded(response.arrayBuffer(),20000,cancel);
   await report(file,'verifying',bytes.byteLength);
   if(!await validBytes(bytes,file))throw Error('素材版本不一致');
   const headers=new Headers(response.headers);headers.delete('content-encoding');headers.delete('content-length');
   return new Response(bytes,{status:response.status,headers});
  }catch(error){last=error;cancel();}
 }
 throw Error(file.path+': '+last.message);
}
async function prepare(){
 const cache=await bounded(caches.open(CACHE)),previous=[];
 for(const name of (await bounded(caches.keys())).reverse())if(name!==CACHE&&name.startsWith('witchlife-offline-'))previous.push(await bounded(caches.open(name)));
 let next=0;progress={version:MANIFEST.version,count:0,total:FILES.length,reused:0,phase:'downloading'};await announce();
 async function lane(){while(next<FILES.length){const file=FILES[next++];try{
   await report(file,'checking');
   let response=await bounded(cache.match(file.url)),reused=false;
   if(!await valid(response,file)){
    response=null;
    if(MANIFEST.hashes[file.path])for(const old of previous){const candidate=await bounded(old.match(file.url,{ignoreSearch:true}));if(await valid(candidate,file)){response=candidate;reused=true;break;}}
    const complete=response||await download(file);await report(file,'storing',MANIFEST.bytes?.[file.path]||0);
    await bounded(cache.put(file.url,complete));
   }else reused=true;
   progress.count++;if(reused)progress.reused++;await announce();
  }catch(error){progress.error=error.name==='QuotaExceededError'?'设备的网页存储空间不足。请先导出原存档备份；不要清除游戏数据。':'部分素材未下载完成，已下载的会保留。请换个网络后点继续下载。';await announce();throw error;}
 }}
 const results=await Promise.allSettled(Array.from({length:3},()=>lane())),failed=results.find(r=>r.status==='rejected');
 if(!failed)await bounded(cache.put(READY,new Response(MANIFEST.version)));
 progress.phase=failed?'failed':'ready';progress.complete=!failed;await announce();if(failed)throw failed.reason;
}
function startPreparation(){
 if(!preparing)preparing=prepare().catch(async error=>{progress.phase='failed';progress.error=progress.error||'暂时无法准备游戏内容，请导出备份后重试。';await announce();throw error;}).finally(()=>{preparing=null;});
 else announce();
 return preparing;
}
// Compatibility for the shipped 0.10.2 recovery screen: it cannot activate a
// waiting worker. Only repair its exact 67/68 cache, never a ready game session.
async function legacyRecovery(){
 if(MANIFEST.version!=='0.10.3')return false;
 if(await bounded((await bounded(caches.open(CACHE))).match(READY)))return false;
 if(!(await bounded(caches.keys())).includes('witchlife-offline-0.10.2'))return false;
 const old=await bounded(caches.open('witchlife-offline-0.10.2'));
 if(await bounded(old.match(READY))||await bounded(old.match(new URL('assets/residents-v2.png',self.registration.scope).href)))return false;
 const response=await bounded(old.match(new URL('offline-manifest.js',self.registration.scope).href));if(!response)return false;
 let manifest;try{manifest=JSON.parse((await bounded(response.text())).replace(/^self.WITCH_OFFLINE\s*=\s*/,'').trim().replace(/;$/,''));}catch{return false;}
 if(manifest.version!=='0.10.2'||manifest.files?.length!==68)return false;
 for(const path of manifest.files)if(path!=='assets/residents-v2.png'&&!await bounded(old.match(new URL(path,self.registration.scope).href)))return false;
 return true;
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 if(await legacyRecovery()){handoff=true;await startPreparation();await self.skipWaiting();}
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();handoff=false;
 const cache=await bounded(caches.open(CACHE));
 if(await bounded(cache.match(READY))){progress={...progress,phase:'ready',complete:true,count:FILES.length};await announce();}
})()));
self.addEventListener('message',event=>{
 if(event.data?.type==='ACTIVATE'){self.skipWaiting();return;}
 if(event.data?.type==='PREPARE'){event.waitUntil(startPreparation().catch(()=>{}));return;}
 if(event.data?.type==='STATUS')event.waitUntil((async()=>{const cache=await bounded(caches.open(CACHE)),found=await Promise.all(FILES.map(f=>bounded(cache.match(f.url)))),count=found.filter(Boolean).length;event.ports[0]?.postMessage({...progress,count,complete:!handoff&&count===FILES.length&&!!await bounded(cache.match(READY))});})());
});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope)||url.pathname.includes('/api/')||url.pathname.endsWith('/__health'))return;
 if(request.mode==='navigate'){event.respondWith((async()=>{try{const cache=await bounded(caches.open(CACHE)),saved=await bounded(cache.match(new URL('index.html',self.registration.scope).href));if(saved&&await bounded(cache.match(READY)))return saved;}catch{}return new Response(self.WITCH_RECOVERY_HTML,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});})());return;}
 if(!FILES.some(f=>f.url===url.href)&&!url.searchParams.has('v'))return;
 event.respondWith((async()=>{const cache=await bounded(caches.open(CACHE));return await bounded(cache.match(request))||await bounded(caches.match(request))||fetch(request);})());
});
