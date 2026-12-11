'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../tools/update-recovery.html'),'utf8'),source=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function setup({raw='{"version":7,"fragments":[{"text":"原文不能改"}]}',registration=true,waiting=false}={}){
 const elements={},listeners={},timers=new Map(),posts=[],reads=[];let id=0,reloads=0,download;
 const element=()=>({textContent:'',value:'',disabled:false,hidden:true,append(){},remove(){},click(){}});
 const worker={postMessage:m=>posts.push(m)},context={navigator:{serviceWorker:{getRegistration:async()=>registration?{active:worker}:undefined,controller:null,addEventListener:(type,fn)=>listeners[type]=fn}},document:{getElementById:name=>elements[name]??=element(),createElement:()=>element(),body:{append(){}}},localStorage:{getItem:key=>{reads.push(key);return raw;}},Blob,URL:{createObjectURL:blob=>{download=blob;return'blob:backup';},revokeObjectURL(){}},location:{reload(){reloads++;}},setTimeout:(fn,ms)=>{timers.set(++id,{fn,ms});return id;},clearTimeout:id=>timers.delete(id),Date};
 if(waiting){context.navigator.serviceWorker.getRegistration=async()=>({active:worker,waiting:{postMessage:m=>posts.push({waiting:true,...m})},update:async()=>{}});}
 vm.runInNewContext(source,context);
 return{elements,reads,posts,timers,controllerChange:()=>listeners.controllerchange(),get download(){return download;},get reloads(){return reloads;},emit:data=>listeners.message({data:{type:'WITCH_UPDATE_PROGRESS',...data}})};
}
test('recovery starts only public downloads and exports the exact original save bytes',async()=>{const raw=' {"private":"梦种原文\\n仍保留"} ',e=setup({raw});await new Promise(r=>setImmediate(r));assert.equal(e.posts[0].type,'PREPARE');assert.equal(e.reads.length,0);e.elements.backup.onclick();assert.equal(await e.download.text(),raw);e.elements['show-backup'].onclick();assert.equal(e.elements['backup-text'].value,raw);assert.deepEqual(e.reads,['witchlife-world-v2','witchlife-world-v2']);});
test('failed download exposes retry without reloading or writing a save',async()=>{const e=setup();await new Promise(r=>setImmediate(r));e.emit({phase:'failed',error:'测试断网',count:12,total:68,version:'0.10.2'});assert.equal(e.elements.retry.disabled,false);assert.equal(e.elements.state.textContent,'测试断网');assert.equal(e.reloads,0);await e.elements.retry.onclick();assert.equal(e.posts.length,2);assert.equal(e.reads.length,0);});
test('unresponsive worker has a visible bounded wait and only complete downloads enter the game',async()=>{const e=setup();await new Promise(r=>setImmediate(r));[...e.timers.values()].find(t=>t.ms===25000).fn();assert.equal(e.elements.retry.disabled,false);assert.match(e.elements.state.textContent,/暂时没有收到/);e.emit({complete:false,count:67,total:68});assert.equal(e.reloads,0);e.emit({complete:true,count:68,total:68});e.emit({complete:true,count:68,total:68});assert.equal(e.reloads,1);});
test('missing save never creates a replacement world and explains the original-entry boundary',async()=>{const e=setup({raw:null});await new Promise(r=>setImmediate(r));e.elements.backup.onclick();assert.equal(e.download,undefined);assert.match(e.elements['backup-state'].textContent,/未找到原存档/);});

test('last-file bytes remain visible and reset the no-progress watchdog',async()=>{
 const e=setup();await new Promise(r=>setImmediate(r));const old=[...e.timers.keys()];
 e.emit({count:67,total:68,stage:'receiving',received:1048576,expected:1635554,version:'0.10.3'});
 assert.match(e.elements.state.textContent,/67 \/ 68.*1.00 MB \/ 1.56 MB/);assert(old.every(id=>!e.timers.has(id)));assert.equal(e.reloads,0);
 e.emit({count:67,total:68,stage:'verifying'});assert.match(e.elements.state.textContent,/正在校验/);
});
test('recovery accepts a waiting updater without reading or writing a world',async()=>{
 const e=setup({waiting:true});await new Promise(r=>setImmediate(r));assert(e.posts.some(m=>m.waiting&&m.type==='ACTIVATE'));assert.equal(e.reads.length,0);
 e.controllerChange();e.controllerChange();assert.equal(e.reloads,1);
});
