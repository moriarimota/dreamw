/* Runtime caches only. No save, database or localStorage access. */
if(!self.WITCH_OFFLINE)importScripts('./offline-manifest.js');
const MANIFEST=self.WITCH_OFFLINE,CACHE='witchlife-offline-'+MANIFEST.version;
const FILES=MANIFEST.files.map(path=>({path,url:new URL(path,self.registration.scope).href}));
const READY=new URL('__offline_ready__',self.registration.scope).href;
let preparing=null,progress={version:MANIFEST.version,count:0,total:FILES.length,reused:0,phase:'idle'};
async function announce(){try{for(const client of await self.clients.matchAll({includeUncontrolled:true}))client.postMessage({type:'WITCH_UPDATE_PROGRESS',...progress});}catch{}}
async function valid(response,file){
 if(!response?.ok)return false;
 const bytes=await response.clone().arrayBuffer(),expected=MANIFEST.hashes[file.path];
 if(!expected){try{return file.path==='offline-manifest.js'&&JSON.stringify(JSON.parse(new TextDecoder().decode(bytes).replace(/^self.WITCH_OFFLINE\s*=\s*/,'').trim().replace(/;$/,'')))===JSON.stringify(MANIFEST);}catch{return false;}}
 const digest=await crypto.subtle.digest('SHA-256',bytes),actual=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
 return actual===expected;
}
async function download(file){
 let last;
 for(let attempt=0;attempt<2;attempt++){
  const controller=new AbortController();let timer=setTimeout(()=>controller.abort(),20000);
  try{const response=await fetch(new Request(file.url,{cache:'reload',signal:controller.signal}));if(!response.ok)throw Error('HTTP '+response.status);let bytes;if(response.body?.getReader){const reader=response.body.getReader(),chunks=[];let size=0;while(true){const part=await reader.read();if(part.done)break;clearTimeout(timer);timer=setTimeout(()=>controller.abort(),20000);chunks.push(part.value);size+=part.value.length;}bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}}else bytes=await response.arrayBuffer();const headers=new Headers(response.headers);headers.delete('content-encoding');headers.delete('content-length');const complete=new Response(bytes,{status:response.status,headers});if(!await valid(complete,file))throw Error('素材版本不一致');return complete;}
  catch(error){last=error;}finally{clearTimeout(timer);}
 }
 throw Error(file.path+': '+last.message);
}
async function prepare(){
 const cache=await caches.open(CACHE),previous=[];
 for(const name of (await caches.keys()).reverse())if(name!==CACHE&&name.startsWith('witchlife-offline-'))previous.push(await caches.open(name));
 let next=0;progress={version:MANIFEST.version,count:0,total:FILES.length,reused:0,phase:'downloading'};await announce();
 async function lane(){while(next<FILES.length){const file=FILES[next++];try{
   progress.file=file.path;
   let response=await cache.match(file.url),reused=false;
   if(!await valid(response,file)){
    response=null;
    if(MANIFEST.hashes[file.path])for(const old of previous){const candidate=await old.match(file.url,{ignoreSearch:true});if(await valid(candidate,file)){response=candidate;reused=true;break;}}
    await cache.put(file.url,response||await download(file));
   }else reused=true;
   progress.count++;if(reused)progress.reused++;await announce();
  }catch(error){progress.error=error.name==='QuotaExceededError'?'设备的网页存储空间不足。请先导出原存档备份；不要清除游戏数据。':'部分素材未下载完成，已下载的会保留。请换个网络后点继续下载。';await announce();throw error;}
 }}
 const results=await Promise.allSettled(Array.from({length:3},()=>lane())),failed=results.find(r=>r.status==='rejected');
 if(!failed)await cache.put(READY,new Response(MANIFEST.version));
 progress.phase=failed?'failed':'ready';progress.complete=!failed;await announce();if(failed)throw failed.reason;
}
function startPreparation(){if(!preparing)preparing=prepare().catch(async error=>{progress.phase='failed';progress.error=progress.error||'暂时无法准备游戏内容，请导出备份后重试。';await announce();throw error;}).finally(()=>{preparing=null;});return preparing;}
// The updater itself is self-contained and installs before any game downloads.
// Activation still requires the old page to save successfully and request it.
self.addEventListener('install',()=>{});
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
 if(event.data?.type==='ACTIVATE'){self.skipWaiting();return;}
 if(event.data?.type==='PREPARE'){event.waitUntil(startPreparation().catch(()=>{}));return;}
 if(event.data?.type==='STATUS')event.waitUntil((async()=>{const cache=await caches.open(CACHE),found=await Promise.all(FILES.map(f=>cache.match(f.url))),count=found.filter(Boolean).length;event.ports[0]?.postMessage({...progress,count,complete:count===FILES.length&&!!await cache.match(READY)});})());
});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope)||url.pathname.includes('/api/')||url.pathname.endsWith('/__health'))return;
 if(request.mode==='navigate'){event.respondWith((async()=>{try{const cache=await caches.open(CACHE),saved=await cache.match(new URL('index.html',self.registration.scope).href);if(saved&&await cache.match(READY))return saved;}catch{}return new Response(self.WITCH_RECOVERY_HTML,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});})());return;}
 if(!FILES.some(f=>f.url===url.href)&&!url.searchParams.has('v'))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(request)||await caches.match(request)||fetch(request);})());
});
