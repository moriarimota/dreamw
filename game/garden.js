/* Home garden: scene interaction and visual feedback; all lasting changes go through life.js. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;root.WitchGarden=api;})(globalThis,function(){
 'use strict';
 function stage(plot,crops){if(!plot.crop)return -1;const p=plot.workMs/(crops[plot.crop].minutes*60000);return p>=1?3:p>=.55?2:p>=.16?1:0;}
 function intent(s,index,tool,crop,at,E){
  if(!Number.isInteger(index)||index<0||index>=s.country.plots.length)throw Error('没有这块田。');
  if(index>=s.country.unlocked)throw Error('这块地还没开垦，可以在田地手册里查看。');
  const p=s.country.plots[index],kind=tool==='auto'?(p.crop?(E.ripe(p)?'harvest':'water'):'plant'):tool;
  if(!['plant','water','harvest'].includes(kind))throw Error('先选一样工具。');
  if(kind==='plant'){
   if(p.crop)throw Error('这里已经有小苗了，换一块空田吧。');
   if(!Object.hasOwn(E.CROPS,crop)||!E.canPlant(s,crop,at))throw Error('这份种子要等合适的季节和种植等级。');
   if(!s.country.seeds[crop])throw Error('这包种子用完了，可以去阿栗的店补一点。');
  }else if(!p.crop)throw Error('先在这块地种下一颗种子。');
  else if(kind==='water'&&E.ripe(p))throw Error('已经成熟啦，换上收获篮吧。');
  else if(kind==='water'&&p.waterUntil>at)throw Error('土还湿润着，先让小苗慢慢长。');
  else if(kind==='harvest'&&!E.ripe(p))throw Error('还没长好，再给它一点时间。');
  return{kind,plot:index,crop:kind==='plant'?crop:p.crop};
 }
 function description(s,i,E,at){const p=s.country.plots[i];if(i>=s.country.unlocked)return '第 '+(i+1)+' 块田 · 待开垦';if(!p.crop)return '第 '+(i+1)+' 块空田';return '第 '+(i+1)+' 块田 · '+E.CROPS[p.crop].name+' · '+(['刚刚播下','嫩芽','正在长大','可以收获'][stage(p,E.CROPS)])+(p.waterUntil>at?' · 土壤湿润':'');}
 function screenRect(q,c){const z=c.zoom;return{x:(q.x-c.scrollX)*z+c.width*(1-z)/2+(c.x||0),y:(q.y-c.scrollY)*z+c.height*(1-z)/2+(c.y||0),w:q.w*z,h:q.h*z};}
 function mount(host,api){
  const E=globalThis.WitchCountry,V=globalThis.WitchVillage,D=globalThis.WitchSeasons;
  const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
  const button=(text,fn,cls)=>{const b=make('button',text,cls);b.type='button';b.onclick=fn;return b;};
  let active=false,tool='auto',crop='herbs',job=null,timer=null,revision=0,lastSignature='';
  const dock=make('section',undefined,'garden-dock'),head=make('div',undefined,'garden-heading'),title=make('strong','家门口的小田'),note=make('p','选种子，点眼前的田。','garden-note'),tools=make('div',undefined,'garden-tools'),seeds=make('div',undefined,'garden-seeds'),targets=make('div',undefined,'garden-targets');
  dock.setAttribute('aria-label','小院农具');note.setAttribute('role','status');seeds.setAttribute('aria-label','种子袋');targets.setAttribute('aria-label','小院田地');dock.hidden=targets.hidden=true;
  head.append(title,button('田地手册',()=>api.onLedger(),'garden-text-button'),button('收起',()=>leave(),'garden-text-button'));dock.append(head,note,tools,seeds);host.append(targets,dock);
  // Phaser listens for releases on the window. A HUD gesture belongs only to the HUD.
  for(const node of [targets,dock])for(const type of ['pointerdown','pointerup','mousedown','mouseup','touchstart','touchend','click'])node.addEventListener(type,e=>e.stopPropagation());
  const plotButtons=V.PLOTS.map((p,i)=>{const b=button('',()=>request(i),'garden-plot-target');b.dataset.plot=i;targets.append(b);return b;});
  for(const [key,label]of [['auto','随手照料'],['plant','种子袋'],['water','水壶'],['harvest','收获篮']]){const b=button(label,()=>{cancel();api.cancelWalk();tool=key;refresh(true);});b.dataset.tool=key;tools.append(b);}
  function cancel(){revision++;clearTimeout(timer);timer=null;job=null;api.clearEffect();targets.removeAttribute('aria-busy');plotButtons.forEach(b=>b.classList.remove('selected'));}
  function enter(){active=true;host.classList.add('gardening');dock.hidden=false;targets.hidden=false;api.focus();refresh(true);}
  function leave(){cancel();api.cancelWalk();active=false;host.classList.remove('gardening');dock.hidden=targets.hidden=true;api.focus();}
  function refresh(force=false){
   if(!active)return;const s=api.state(),at=s.lastAdvancedAt;
   const eligible=Object.keys(E.CROPS).filter(k=>s.country.seeds[k]>0&&E.canPlant(s,k,at));
   if(!eligible.includes(crop))crop=eligible[0]||'herbs';
   const sig=JSON.stringify([tool,crop,s.country.seeds,s.country.plots.map(p=>[p.crop,stage(p,E.CROPS),p.waterUntil>at]),s.country.unlocked]);
   if(!force&&sig===lastSignature)return;lastSignature=sig;
   for(const b of tools.children)b.setAttribute('aria-pressed',String(b.dataset.tool===tool));
   seeds.hidden=!['auto','plant'].includes(tool);seeds.replaceChildren();
   for(const k of eligible){const b=button(E.CROPS[k].name+' ×'+s.country.seeds[k],()=>{cancel();api.cancelWalk();crop=k;tool='plant';refresh(true);},'garden-seed');b.setAttribute('aria-pressed',String(k===crop));seeds.append(b);}
   if(!eligible.length)seeds.append(button('去阿栗的店买种子',()=>{leave();api.onShop();},'garden-seed'));
   plotButtons.forEach((b,i)=>{b.setAttribute('aria-label',description(s,i,E,at));b.title=description(s,i,E,at);b.classList.toggle('locked',i>=s.country.unlocked);});
   if(!job)note.textContent=tool==='plant'?'拿好种子，点一块空田。':tool==='water'?'水落下，土色就会变深。':tool==='harvest'?'点成熟的作物，把收成装进篮子。':'空田播种，小苗浇水，成熟就收获。';
  }
  function request(i){
   if(job?.working)return;
   if(!active)enter();
   try{const s=api.state(),action=intent(s,i,tool,crop,s.lastAdvancedAt,E);cancel();api.move(V.plotApproach(i),'garden:'+i);job={...action,activityId:api.state().activity.id,revision};plotButtons[i].classList.add('selected');note.textContent='走到第 '+(i+1)+' 块田边……';}
   catch(e){note.textContent=e.message;}
  }
  function arrive(i){
   if(!active||!job||job.working||job.plot!==i)return;
   const current=job,rev=revision;current.working=true;targets.setAttribute('aria-busy','true');note.textContent=({plant:'弯下腰，把种子埋好……',water:'给小苗浇一点水……',harvest:'把成熟的收成摘下来……'})[job.kind];api.effect(job);
   timer=setTimeout(()=>{
    if(!active||rev!==revision||job!==current)return;
    try{if(document.hidden||api.state().activity.id!==current.activityId)throw Error('先收好工具，等会儿再来。');const message=api.act(current.kind,{plot:i,crop:current.crop});api.complete(current);job=null;targets.removeAttribute('aria-busy');refresh(true);note.textContent=message;}
    catch(e){cancel();note.textContent=e.message;}
   },620);
  }
  function frame(camera,p,visible){
   if(!active)return;const show=visible&&p.area==='village';dock.hidden=!show;targets.hidden=!show;
   if(!show){if(job)cancel();return;}
   V.PLOTS.forEach((q,i)=>{const b=plotButtons[i],r=screenRect(q,camera);b.style.left=r.x+'px';b.style.top=r.y+'px';b.style.width=r.w+'px';b.style.height=r.h+'px';});
  }
  function visibility(){if(document.hidden)cancel();}document.addEventListener('visibilitychange',visibility);
  function key(e){if(e.key==='Escape'&&active&&document.getElementById('sheet').hidden)leave();}document.addEventListener('keydown',key);
  return{enter,leave,cancel,refresh,request,arrive,frame,get active(){return active;},get selected(){return job?.plot??-1;},destroy(){leave();document.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',visibility);dock.remove();targets.remove();}};
 }
 /* Shape families and visible stages replace the shared generic green stem. */
 function drawPlot(g,p,spot,crops,at){
  const x=spot.x,y=spot.y,w=spot.w,h=spot.h;g.clear();
  if(p.waterUntil>at){g.fillStyle(0x3e3027,.65);g.fillRoundedRect(x+2,y+2,w-4,h-4,4);g.lineStyle(1,0x89705c,.5);for(let k=0;k<3;k++)g.lineBetween(x+7,y+10+k*12,x+w-7,y+10+k*12);}
  if(!p.crop)return;const d=crops[p.crop],s=stage(p,crops),color=parseInt(d.color.slice(1),16);
  for(let i=0;i<3;i++){
   const px=x+13+(i%2)*30+(i===2?10:0),py=y+14+Math.floor(i/2)*24;
   if(s===0){g.fillStyle(0x392d24,1);g.fillEllipse(px,py,10,4);g.fillStyle(0xd5b482,1);g.fillEllipse(px,py-1,4,2);continue;}
   const height=s===1?8:s===2?16:23;g.lineStyle(2,0x46643b,1);g.lineBetween(px,py,px,py-height);
   g.fillStyle(0x77954d,1);g.fillEllipse(px-4,py-height+3,s===1?7:12,5);g.fillStyle(0x98b56a,1);g.fillEllipse(px+4,py-height,s===1?7:13,5);
   if(s===1)continue;
   if(['香草','叶菜'].includes(d.group)){
    for(let j=0;j<5;j++){g.fillStyle(j%2?color:0x567e46,1);g.fillEllipse(px+(j-2)*4,py-6-(j%2)*4,6,s===3?21:13);}g.lineStyle(1,0xd0d78b,.6);g.lineBetween(px,py-1,px,py-height);
   }else if(d.group==='根茎'){
    g.fillStyle(s===3?color:0x7b9753,1);g.fillEllipse(px,py-3,s===3?15:8,s===3?13:7);g.fillStyle(0xeee3b4,.65);g.fillEllipse(px-3,py-6,4,3);
   }else if(d.group==='花卉'){
    for(let j=0;j<(s===3?5:1);j++){g.fillStyle(s===3?color:0x799657,1);g.fillCircle(px+Math.cos(j*1.256)*4,py-height+Math.sin(j*1.256)*4,s===3?4:3);}if(s===3){g.fillStyle(0xd6ac56,1);g.fillCircle(px,py-height,2.5);}
   }else if(d.group==='谷物'){
    for(let j=0;j<4;j++){g.fillStyle(s===3?color:0x809657,1);g.fillEllipse(px-3,py-height+j*4,5,3);g.fillEllipse(px+3,py-height+j*4-2,5,3);}
   }else if(d.group==='豆类'){
    g.lineStyle(2,0x957850,1);g.lineBetween(px+7,py+2,px+7,py-27);g.fillStyle(s===3?color:0x68894d,1);g.fillEllipse(px+3,py-12,5,s===3?14:7);g.fillEllipse(px-4,py-6,5,s===3?13:6);
   }else{
    g.fillStyle(0x628247,1);g.fillEllipse(px,py-7,21,9);g.fillStyle(s===3?color:0x829756,1);
    if(['pumpkin','watermelon','melon'].includes(p.crop)){g.fillEllipse(px,py-4,s===3?21:12,s===3?16:9);g.lineStyle(1,0x647146,.7);g.strokeEllipse(px,py-4,s===3?9:5,s===3?16:9);}
    else {g.fillCircle(px-5,py-10,s===3?5:3);g.fillCircle(px+5,py-6,s===3?5:3);g.fillStyle(0xffedbe,.6);g.fillCircle(px-6,py-12,1.5);}
   }
  }
  if(s===3){g.fillStyle(0xf3db96,.9);g.fillTriangle(x+w-8,y+3,x+w-5,y+8,x+w-11,y+8);}
 }
 return{stage,intent,description,screenRect,mount,drawPlot};
});
