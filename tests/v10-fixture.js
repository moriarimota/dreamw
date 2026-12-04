// Isolated development scenario. Never reads or writes the player save.
(function(){const L=WitchLife,E=WitchCountry,V=WitchVillage,at=Date.now()-15000;let s=L.create(at);s.avatar={kind:'original',form:'sprout',body:'#86a576',accent:'#e7c78d',bio:'',portrait:null};s.preferences.name='小罗';s.preferences.utcOffsetMinutes=(12-new Date().getUTCHours())*60;
L.walkTo(s,V.SPOTS.farm,at);L.advance(s,Date.now());s.country.unlocked=12;s.country.seeds.herbs=15;s.country.seeds.turnip=5;s.country.farmingXp=130;s.country.coins=500;
if(new URLSearchParams(location.search).get('scene')==='grown'){['radish','herbs','moonflower','pumpkin','corn','pea','carrot','tomato','spinach','berries','herbs','turnip'].forEach((k,i)=>{s.country.plots[i]={crop:k,sownAt:at,lastAt:s.lastAdvancedAt,workMs:E.CROPS[k].minutes*60000*([1,.65,.3,.05][i%4]),waterUntil:i%2?s.lastAdvancedAt+60000:0};});}
s=L.validate(s,Date.now());WitchStorage.load=async()=>s;WitchStorage.save=async()=>true;
})();
