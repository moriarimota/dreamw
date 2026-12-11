(function(root){'use strict';let registration=null,initializing=null,lastError='',reloadAfterUpdate=false;
 function deadline(promise,ms,message){return new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error(message)),ms);Promise.resolve(promise).then(value=>{clearTimeout(timer);resolve(value);},error=>{clearTimeout(timer);reject(error);});});}
 function init(){if(initializing)return initializing;if(!('serviceWorker'in navigator)||!root.isSecureContext){lastError='此入口无法安装离线版，请使用 HTTPS 游戏网址。';return Promise.resolve(null);}initializing=navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{registration=r;navigator.serviceWorker.ready?.then(active=>active.active?.postMessage({type:'PREPARE'})).catch(()=>{});return r;}).catch(()=>{lastError='暂时连不上更新服务，请换个网络后重试。原存档仍在。';initializing=null;return null;});return initializing;}
 navigator.serviceWorker?.addEventListener('controllerchange',()=>{if(reloadAfterUpdate)location.reload();});
 async function status(){try{await deadline(init(),15000,'连接较慢，请保持页面打开，稍后再试。');}catch(e){return{message:e.message};}const worker=registration?.waiting||registration?.installing||registration?.active;if(!worker)return{complete:false,message:lastError||'正在准备离线素材，请保持联网。'};return new Promise(resolve=>{const channel=new MessageChannel(),timer=setTimeout(()=>{channel.port1.close();resolve({message:'正在连接更新服务，稍后再检查。'});},3000);channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();resolve({...e.data,waiting:worker===registration.waiting,installing:worker===registration.installing});};worker.postMessage({type:'STATUS'},[channel.port2]);});}
 function waitForInstall(worker){return new Promise((resolve,reject)=>{const finish=error=>{clearTimeout(timer);worker.removeEventListener('statechange',changed);error?reject(error):resolve();},changed=()=>{if(worker.state==='installed')finish();else if(worker.state==='redundant')finish(Error('更新暂未完成，已下载的素材会保留，请再试一次。'));},timer=setTimeout(()=>finish(Error('还在下载，可以保持页面打开，稍后再点检查更新。')),60000);worker.addEventListener('statechange',changed);changed();});}
 function panel(host,{save,exportSave}){
  host.className='offline-panel';const heading=document.createElement('h3');heading.textContent='iPhone 主屏幕离线版';const state=document.createElement('p');state.className='offline-state';state.setAttribute('role','status');
  const intro=document.createElement('p');intro.textContent='更新时保持联网和页面打开。已有素材会核对后复用；下载中断后可以继续。';const note=document.createElement('p');note.textContent='先导出一份存档备份。请在平时玩的入口更新，Safari 和主屏幕图标可能各自保存进度；不要清除网站数据或删图标来更新。';host.append(heading,state,intro,note);let busy=false,refreshing=false,holdError=false;
  const button=(name,fn)=>{const e=document.createElement('button');e.textContent=name;e.onclick=fn;host.append(e);return e;};
  function render(s){if(!host.isConnected)return;if(s.waiting)state.textContent='v'+s.version+' 更新入口已就绪，点“检查游戏更新”保存并切换。';else if(s.message)state.textContent=s.message;else if(s.phase==='failed')state.textContent=s.error;else if(s.installing||!s.complete&&s.phase!=='ready')state.textContent='准备新版 · '+s.count+' / '+s.total+' 项素材'+(s.reused?'（已复用 '+s.reused+' 项）':'');else if(s.complete||s.phase==='ready')state.textContent=s.complete?'离线已就绪 · v'+s.version+' · '+s.count+' 项素材':'新版已下载，请点“检查游戏更新”切换。';}
  async function refresh(){if(refreshing||holdError)return;refreshing=true;try{const s=await status();if(!busy||s.installing||s.waiting)render(s);}finally{refreshing=false;}}
  const receive=e=>{if(e.data?.type==='WITCH_UPDATE_PROGRESS')render(e.data);};navigator.serviceWorker?.addEventListener('message',receive);
  button('检查离线下载',()=>{holdError=false;return refresh();});
  const update=button('检查游戏更新',async()=>{if(busy)return;busy=true;holdError=false;update.disabled=true;state.textContent='正在检查新版，请保持页面打开……';try{
   await deadline(init(),15000,'连接更新服务超时，请换个网络后重试。');if(!registration)throw Error(lastError);
   if(!registration.waiting&&!registration.installing)await deadline(registration.update(),15000,'连接较慢，原存档仍在。请稍后重试或换个网络。');
   if(registration.installing){refresh();await waitForInstall(registration.installing);}
   if(registration.waiting){if(await save()===false)throw Error('存档未保存成功，请先导出备份。');reloadAfterUpdate=true;state.textContent='进度已保存，正在切换新版……';registration.waiting.postMessage({type:'ACTIVATE'});}
   else{render(await status());state.textContent+=' · 已完成检查';}
  }catch(e){holdError=true;state.textContent=e.message;}finally{busy=false;update.disabled=false;}});
  button('保护本机存储',async()=>{try{const ok=await navigator.storage?.persist?.();state.textContent=ok?'已获得持久存储。清理网站数据前仍请导出备份。':'浏览器暂未授予持久存储，请保留导出的备份。';}catch{state.textContent='暂不支持持久存储，请导出备份。';}});
  button('导出存档备份',exportSave);refresh();function poll(){if(!host.isConnected){navigator.serviceWorker?.removeEventListener('message',receive);return;}refresh();setTimeout(poll,1500);}setTimeout(poll,1500);
 }
 root.WitchOffline={init,status,panel};
})(globalThis);
