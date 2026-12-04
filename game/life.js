/* 那边的生活 — local, finite life rules. No network or model calls. */
(function (root, factory) {
  const api = factory(root.WitchGames || (typeof require === 'function' ? require('./games.js') : null));
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.WitchLife = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (G) {
  'use strict';
  const H=globalThis.WitchHobbies||(typeof require==='function'?require('./hobbies.js'):null), A=globalThis.WitchArcade||(typeof require==='function'?require('./arcade.js'):null);
  const E=globalThis.WitchCountry||(typeof require==='function'?require('./country.js'):null), C=globalThis.WitchCompanions||(typeof require==='function'?require('./companions.js'):null);
  const K=globalThis.WitchKitchen||(typeof require==='function'?require('./kitchen.js'):null),Library=globalThis.WitchLibrary||(typeof require==='function'?require('./library.js'):null);
  const V=globalThis.WitchVillage||(typeof require==='function'?require('./village.js'):null);
  const MINUTE = 60000, HOUR = 60 * MINUTE, DAY = 24 * HOUR;
  const LIMITS = Object.freeze({ text: 600, fragments: 240, creations: 120, memories: 80, fileBytes: 1500000 });
  const BOOKS = [
    { id: 'moss', title: '苔藓邮差的旅行簿', chapters: [
      ['没有地址的信', '苔藓邮差出门前，总要把口袋翻过来。桌上落下三颗草籽、一截红线，还有昨天没送出去的信。信封上没有街名，只写着：给愿意在雨停以前等一等的人。\n\n他把红线系在信角，免得它和普通信件混在一起。杂货铺的阿姨正往门口搬豆子，见他停下，便指指天：“肯等雨的人，今天可不难找。”他帮她把最后一袋豆子搬过门槛，袖口沾了一点面粉。阿姨要给他一块饼，他说留到回来吧，今天的路还不知道有多长。\n\n出了村口，口袋里的草籽漏在泥地上。他蹲下捡了两颗，第三颗已经藏进一道细缝。邮差把细缝旁的石子挪开，插了一根短枝作记号。他在旅行簿上画下这条岔路，又写：寄件人不详，收件人待找，途中种下一颗不知道名字的草。\n\n渡口传来收帆的声音。他摸了摸那封信，往有屋檐的方向走去。'],
      ['雨停以前', '渡口的屋檐下挤着两个空木桶和一张窄凳。邮差坐下时，鞋尖正好碰到凳子下面的一只小碗。碗里没有水，只有一滴雨悬在它上方，圆圆的，迟迟不肯落下。\n\n“等谁呢？”邮差问。雨滴晃了晃，里面映出一弯小小的月亮。白天明明还没有过去，月亮却已经提前来屋檐里歇脚。雨滴说，它想练习把月亮倒映完整，每次快成的时候，风就会把边缘吹皱。邮差把湿帽子挂在风来的那一侧，自己挪到凳子的另一头。\n\n他们等到渡船靠岸，又等到船夫收好绳子。雨滴终于稳住了。它落进碗里，发出很轻的一声，月亮散成几片，又慢慢合在一起。邮差正要拿出信，碗边却爬出一只背着青色小壳的蜗牛。“这封信，”蜗牛看了看红线，“也许是给门槛那边的人。”\n\n邮差望向门槛另一头。那里不过几步远，但蜗牛已经认真地把触角转向了那边。'],
      ['借来的鞋', '蜗牛借走了邮差的靴子，说要去很远的地方。邮差原以为它要把靴子穿在脚上，后来才发现，蜗牛把一只当成行李箱，另一只倒过来，当成路上避雨的小屋。\n\n第一天，它绕过了凳腿。第二天，它遇见一道比壳还宽的木纹，沿着纹路走了很久，才找到可以跨过去的地方。邮差白天照常送信，傍晚回来便在附近坐一坐。他没有替蜗牛搬行李，只把自己的水壶放在它够得着的地方。\n\n第三天，蜗牛到了门槛另一头。它打开行李箱，取出一张叠得很小的纸。纸上画着另一只蜗牛，旁边写：我以前住在这里，你来时可以看看我看过的河。邮差蹲下来，第一次从那么低的地方望出去。门槛遮住了道路，远处的河却正好从草叶之间露出来。\n\n“这是一次远行。”他说。蜗牛点点头。它把靴子还给他，又请他把那封系着红线的信带到河边。它今天已经走得够远，剩下的路，要明天才有力气继续。'],
      ['夜航灯', '邮差沿河走到一座没有桥的小渡口。岸边有七盏灯，河里也有七盏。风过来时，河水把它们揉碎，又一片一片地拼回去。\n\n他数了三遍，总觉得其中一盏的位置不对。岸上最小的灯在最左边，水里最小的灯却躲在芦苇后面。他提着灯走近，才看见芦苇里拴着一只很旧的小船。船头的灯罩裂了一道缝，光就从那里漏下来，看着像多出的一盏。\n\n船夫正拿布擦干椅面。他说今夜没有乘客，但会等到对岸的灯熄了再回去，有时那边会有人来不及赶上最后一班。邮差摸摸信封，问他认不认识愿意等雨停的人。船夫笑了：“我每天都等，雨停了还得等人。可这封信上的红线，我没见过。”\n\n邮差帮他把裂开的灯罩转向背风处。两个人分了一块有点硬的饼，坐着看水面渐渐安静。对岸的灯亮了很久。他把旅行簿翻开，在渡口的图旁添上一只小船，决定今晚不赶路了。'],
      ['一封空白信', '天快亮的时候，对岸来了一个提着空篮子的老婆婆。她过河去看一棵老树，树上的最后一片叶子落了，她便捡起来，夹在篮子的布衬里。\n\n船夫把小船推近岸边。老婆婆看见邮差信封上的红线，停了一下：“线是我系的。信里没有地址，因为写信时，我也不知道要寄给谁。”她说去年有人陪她在这座渡口等雨，临走前留下一只装热水的小瓶。她想道谢，却连那个人的名字也没有问。\n\n邮差打开信。里面没有字，只有一片干燥的叶子，和篮子里的那片长得很像。老婆婆把它放进热水里，叶脉慢慢舒展开，屋檐下有了一点青草和旧木头的气味。她给每个人倒了一杯，给那只仍在门槛边休息的蜗牛，也留了一滴。\n\n“那信算送到了吗？”船夫问。邮差看着空信封，想了一会儿，在旅行簿的收件人一栏写下：渡口今日在场的人。他没有盖上最后的印章，想等蜗牛醒来以后，再问问它的意见。'],
      ['明天的路', '蜗牛醒来后，认真闻了那滴叶子水。它说这很像一个地方的气味，但它还没去过那个地方，所以暂时不能确定。邮差把这句话也记进旅行簿，才在信封背面盖上送达的印章。\n\n回村的路比来时干燥。杂货铺阿姨把留好的饼递给他，饼已经凉了，边缘却还是脆的。她问今天送了多少封信。邮差数了数，有地址的都送到了，没有地址的那封，也找到了一个还不错的去处。\n\n经过岔路时，他看见自己插下的短枝歪了。旁边的泥土拱起一点，露出一颗很小的芽。他蹲下，把枝重新扶直，没有替它取名字。那也许是一株花，也许只是常见的草；等它长出第二片叶子，再看也来得及。\n\n有人在路口问：“明天还出门吗？”邮差拍了拍鼓起来的种子口袋。他想把靴子的针脚补好，给渡口带一块新灯罩，还答应蜗牛描一张门槛附近的地图。回到家，他没有把这些写成一长列待办，只在旅行簿最后留了一页空白。\n\n明天的路，会从门口开始。']
    ] },
    { id: 'kitchen', title: '不太可靠的魔法厨房', chapters: [
      ['汤匙的意见', '汤匙说今天不适合煮汤。她问为什么，汤匙回答：因为昨天也是汤。'],
      ['会迷路的盐', '这瓶盐总把甜点当成自己的家。厨师画了张地图贴在瓶口，最后蛋糕还是有一点咸。'],
      ['给云烤面包', '云喜欢刚出炉的面包，但讨厌留下脚印。于是面包房的烟囱每天都会冒出一小串香气。'],
      ['蘑菇的时钟', '蘑菇煮熟之前会敲三下锅盖。没有敲的时候，可能只是它忘了数到几。'],
      ['晚餐客人', '她多摆了一只杯子。月亮路过窗前时，轻轻往杯子里添了一点光。'],
      ['留下最后一口', '食谱在最后一页写着：留下的一口甜饼，明早配热茶刚刚好。']
    ] },
    { id: 'stars', title: '小星星的野外观察', chapters: [
      ['辨认星迹', '星星落到地上会变得很小，通常和石子一样大。最可靠的辨认办法，是看看它有没有在偷偷打哈欠。'],
      ['口袋天气', '不要把阴天和晴天放在同一个口袋里。它们会聊天，然后谁也不肯出来。'],
      ['停在树上的风', '那阵风每晚都来同一根树枝休息。第三晚，我终于看清它带了一本非常薄的书。'],
      ['不发光的夜晚', '不发光的时候，星星也没有坏掉。它只是在认真听远处有人讲故事。'],
      ['借一条轨道', '迷路的小星星问萤火虫借路。萤火虫说我也不知道去哪里，但可以一起走一段。'],
      ['观察者的注记', '所有记录后面都留一页空白。明天遇见的东西，不一定愿意照着今天的名字生长。']
    ] }
  ];
  BOOKS.push(...Library.BOOKS);
  const ACTIVITIES = {
    recipe:{title:"在厨房准备一餐",place:"fire",detail:"把自己的收获洗净，按食谱慢慢料理。",durations:[12,18]},
    forage:{title:'到林间找些草叶',place:'forestForage',detail:'沿着蕨叶小径看看，带一点香草回家。',durations:[18,25,35]},
    sketch:{title:'在树梢下画一张速写',place:'forestView',detail:'看看这一季的叶色，画下眼前的池塘和树影。',durations:[20,30]},
    help:{title:'帮灰团整理手作棚',place:'forestStudio',detail:'帮忙整理木盒、种子袋和画纸，完成后收到一份星砂谢礼。',durations:[15,22]},
    deliver:{title:'替邻居送一封信',place:'forestCamp',detail:'把小纸信带到营地，再沿林间小路散散步。',durations:[12,20]},
    walk: {title:'陪你在街区走一会儿',place:'gardenPath',detail:'沿路慢慢走，到地方后停一会儿，再接着原来的计划。',durations:[1]},
    garden: {title:'去小院照料菜地',place:'riverFarm',detail:'看看哪块地该种下种子、添一点水，或收下成熟的作物。',durations:[12,18,25]},
    fish: {title:'带着鱼竿去河边',place:'riverJetty',detail:'鱼饵放进了小罐，去木栈桥安静等一条鱼。',durations:[20,30,40]},
    market: {title:'去河畔商店看一看',place:'riverShop',detail:'看看种子和渔具，记下想买的东西。逛逛不会擅自花掉你的星砂。',durations:[12,18]},
    read: { title: '在窗边慢慢看书', place: 'bed', detail: '书页夹着一片叶子。你随时可以坐下来，一起读她正读的这一段。', durations: [150, 180, 210] },
    tea: { title: '在炉边煮一壶茶', place: 'fire', detail: '她打算等茶香出来再熄火，顺便想想刚才读到的故事。', durations: [25, 35, 45] },
    research: { title: '观察桌上的梦种', place: 'desk', detail: '她正在比较暖光和月光里的叶片，偶尔低头记几笔。', durations: [70, 95, 120] },
    rest: { title: '窝着休息一会儿', place: 'rug', detail: '帽子有点沉，她想放空脑袋。等精神回来，再继续自己的小计划。', durations: [45, 70, 90] },
    break: { title: '在窗边听天气', place: 'window', detail: '她看着窗外的叶子，想到什么就让它慢慢飘过去。', durations: [20, 35, 50] },
    game: { title: '陪你玩会儿游戏', place: 'rug', detail: '书签已经夹好。现在这段时间，留给你们一起。', durations: [60] },
    cook: { title: '在炉边做一点茶点', place: 'fire', detail: '把院里带回来的香气放进小锅，慢慢等它变成茶点。', durations: [15, 22, 30] },
    tidy: { title: '收拾散在屋里的小东西', place: 'shelf', detail: '把书放回架上，拍平软垫，再给喜欢的东西留个位置。', durations: [12, 18, 25] },
    gather: { title: '去小院走走，找一点材料', place: 'gardenPath', detail: '沿着熟悉的石子路走走，看看香草和浆果今天有没有新变化。', durations: [20, 30, 40] },
    birdwatch: { title: '坐在院里看小鸟', place: 'gardenBench', detail: '树枝动的时候，她会抬头看看。鸟儿不着急，她也不着急。', durations: [15, 25, 35] },
    stargaze: { title: '在小院认一认星星', place: 'gardenBench', detail: '她把灯调暗，想辨认今晚树梢上方的那颗星。', durations: [25, 40, 55] },
    picnic: { title: '把茶点带到小院吃', place: 'gardenBench', detail: '在长椅上铺一方小布，给你留出半边位置。', durations: [15, 25] },
    craft: { title: '把生活碎片做成小东西', place: 'desk', detail: '她把材料排在桌上，试着让你的日常在这里留下形状。', durations: [0.75] }
  };
  for(const k of H.ids){const d=H.PROJECTS[k];ACTIVITIES[k]={title:d.name,detail:d.steps[0][2],place:d.steps[0][1],durations:[25,40,20]};}
  const WEATHER = ['晴朗', '薄云', '小雨', '雨后'];
  const ENERGY_RATE = {recipe:-4,forage:-8,sketch:3,help:-8,deliver:-5, garden:-9, fish:-5, market:-3, read: -3, research: -9, craft: -10, tea: 12, rest: 24, break: 6, game: -4, cook:-6, tidy:-10, gather:-12, birdwatch:8, stargaze:4, picnic:15 };
  for(const k of H.ids)ENERGY_RATE[k]=-7;
  function hourAt(s, at) { return Math.floor(((at + (s.preferences.utcOffsetMinutes === undefined ? 480 : s.preferences.utcOffsetMinutes) * MINUTE) % DAY + DAY) % DAY / HOUR); }
  function weatherAt(s, at) { return WEATHER[hash(String(s.createdAt) + ':' + Math.floor(at / (6 * HOUR))) % WEATHER.length]; }
  function updateWorld(s, at) {
    s.world.weather = weatherAt(s, at);
    s.world.day = Math.floor((at + (s.preferences.utcOffsetMinutes === undefined ? 480 : s.preferences.utcOffsetMinutes) * MINUTE) / DAY);
    s.world.hour = hourAt(s, at);s.world.season=E.season(s,at);
    if (s.activity) s.world.energy = Math.max(5, Math.min(100, (s.activity.energyAtStart === undefined ? 76 : s.activity.energyAtStart) + Math.max(0, at - s.activity.startedAt) / HOUR * (ENERGY_RATE[s.activity.kind] || 0)));
    s.world.lastUpdatedAt = at;
  }
  function event(s, key, type, text, at, sources) {
    const old = s.events.find(e => e.key === key); if (old) return old;
    const e = { id: id(s, 'event'), key, type, text, at, sourceIds: [...new Set(sources || [])].slice(0, 8) };
    s.events.push(e); s.events = s.events.slice(-160); return e;
  }
  function learn(s, key, label, at, sourceIds) {
    const existing = s.knowledge.find(k => k.key === key); if (existing) return existing;
    const e = event(s, 'knowledge:' + key, 'knowledge', label, at, sourceIds);
    const k = { id: id(s, 'knowledge'), key, label, learnedAt: at, sourceIds: [...sourceIds], eventId: e.id };
    s.knowledge.push(k); return k;
  }
  function scores(s, at, previous) {
    const weather = weatherAt(s, at), energy = s.world.energy;
    const hour = hourAt(s, at), p = s.preferences;
    const seed = s.fragments.find(f => ['accepted', 'studying', 'queued'].includes(f.status) && f.isDreamSeed);
    const known = seed && s.knowledge.some(k => k.key === 'seed:' + seed.id);
    const plantReady = seed && seed.proposal.kind === 'plant' && known;
    const rows = [
      { kind: 'read', score: 20 + p.bookish * 20 + (weather === '小雨' ? 14 : 0), eligible: true, reasons: ['她喜欢把一本书慢慢读完', ...(weather === '小雨' ? ['窗外在下雨，读书很合适'] : [])] },
      { kind: 'tea', score: 17 + (energy < 55 ? 18 : 0) + (weather === '小雨' ? 10 : 0), eligible: true, reasons: [energy < 55 ? '有些疲倦，热茶能让她缓一缓' : '她想在活动之间留一点喝茶的时间'] },
      { kind: 'research', score: 18 + p.curiosity * 30 + (seed && !known ? 50 : 0), eligible: energy >= 18 && !!seed, reasons: [seed && !known ? '你留下的梦种还没有弄明白，需要先查资料' : '梦种的叶片还有一个没弄明白的小变化'] },
      { kind: 'rest', score: 8 + Math.max(0, 60 - energy) * 1.8 + (hour >= 22 || hour < 7 ? 30 : 0), eligible: true, reasons: [energy < 45 ? '精神不足，先休息更合适' : hour >= 22 || hour < 7 ? '夜深了，身体想慢下来' : '她也想留一点不做事的时间'] },
      { kind: 'break', score: 13 + p.quiet * 15 + (weather === '雨后' ? 18 : 0), eligible: true, reasons: [weather === '雨后' ? '雨刚停，窗边有新鲜的气味' : '看看窗外，给脑袋换一点空气'] },
      { kind: 'cook', score: 13 + (s.home.pantry.snacks < 2 ? 24 : 0), eligible: s.home.pantry.herbs+s.home.pantry.berries>0 && energy>18, reasons:[s.home.pantry.snacks<2?'茶点快吃完了，想用已有材料做一点':'想试试院里带回来的材料'] },
      { kind: 'tidy', score: 8 + Math.max(0,75-s.home.comfort)*.55, eligible:energy>=25, reasons:[s.home.comfort<65?'屋里有些零散的小东西，收好会更舒服':'想换一换小物件的摆放'] },
      { kind: 'gather', score: 12 + p.curiosity*14 + (s.home.pantry.herbs+s.home.pantry.berries<4?28:0) + (weather==='雨后'?12:weather==='小雨'?-16:0), eligible: energy>=25 && hour>=6 && hour<21, reasons:[s.home.pantry.herbs+s.home.pantry.berries<4?'材料少了，院里的香草和浆果可以看看':weather==='雨后'?'雨后的叶子很精神，想去小院转转':'想换到院子里活动一下',...(weather==='小雨'?['外面有雨，所以不太想待久']:[])] },
      { kind: 'birdwatch', score:10+p.quiet*16+(s.home.birdWater>0?10:0), eligible:hour>=6&&hour<20, reasons:[s.home.birdWater>0?'鸟饮盆里有水，想看看有没有小鸟来':'白天的树枝很热闹，想安静看看'] },
      { kind: 'stargaze', score:18+p.curiosity*12+(weather==='晴朗'?15:0), eligible:(hour>=19||hour<5)&&weather!=='小雨', reasons:[hour>=19||hour<5?'天暗下来，可以去院里看看星星':'白天还看不清星星'] },
      { kind: 'picnic', score:12+(energy<60?18:0), eligible:s.home.pantry.snacks>0&&hour>=7&&hour<20&&weather!=='小雨', reasons:[s.home.pantry.snacks>0?'有做好的茶点，可以带到院里一起吃':'先做一点茶点，再带到院里'] },
      { kind: 'plant', score: plantReady ? 80 : 0, eligible: !!plantReady, reasons: [plantReady ? '已经学会这颗梦种的种植方法' : seed && seed.proposal.kind === 'plant' ? '先研究这颗梦种，不能凭空知道怎么种' : '目前没有已经学会种法的植物提案'] },
      {kind:'garden',score:30+(E.task(s,at)?.type==='harvest'?35:0)+(weather==='小雨'?-15:0),eligible:!!E.task(s,at)&&energy>=20&&hour>=6&&hour<21,reasons:[E.task(s,at)?.type==='harvest'?'田里已有成熟的作物':E.task(s,at)?.type==='plant'?'还有种子和空田，可以种一点新东西':'田里的幼苗可以添一点水']},
      {kind:'market',score:13+p.curiosity*10,eligible:hour>=8&&hour<21&&energy>=25,reasons:['想去河边看看种子与鱼竿，想买的东西先记住']},
      {kind:'fish',score:20+p.quiet*15+(weather==='小雨'?-10:0),eligible:!!s.country.rod&&s.country.bait>0&&energy>=25&&!['waiting','hooked'].includes(s.country.session?.stage),reasons:[!s.country.rod?'还没有鱼竿，可以在河畔商店买到':!s.country.bait?'鱼饵用完了，先准备鱼饵':'已经有鱼竿和鱼饵，可以去木栈桥试试',...(weather==='小雨'?['雨天可能遇到喜欢雨水的鱼']:[])]}
    ];
    rows.push(...H.rows(s,at));rows.push({kind:'recipe',score:20+(s.world.energy<50?12:0),eligible:hour>=7&&hour<22&&Object.keys(K.RECIPES).some(id=>K.available(s,id)),reasons:['餐篮里可以添一道新菜，现有的食材已经够了']});
    rows.push({kind:'forage',score:19+p.curiosity*12,eligible:hour>=7&&hour<20&&energy>25&&weather!=='小雨',reasons:['林间有草叶可以采，想换条路散步']},
    {kind:'sketch',score:14+p.quiet*12,eligible:hour>=7&&hour<20&&weather!=='小雨',reasons:['想把这一季的叶色画下来']},
    {kind:'help',score:14+(s.country.coins<20?16:0),eligible:hour>=8&&hour<20&&energy>30&&at-s.country.lastJobAt>=3*HOUR,reasons:[s.country.coins<20?'想买新种子，去手作棚帮一会儿忙':'灰团的手作棚有一些整理工作']},
    {kind:'deliver',score:12+p.curiosity*10,eligible:hour>=8&&hour<20&&weather!=='小雨'&&energy>25&&at-s.country.lastJobAt>=3*HOUR,reasons:['顺路把邻居的小纸信带到营地']});
    for (const row of rows) { if (row.kind === previous) { row.score *= .3; row.reasons.push('刚做过，暂时更想换件事'); } row.score = Math.round(row.score); row.reason = row.reasons.join('；'); }
    return rows;
  }
  function decision(s, at, previous) {
    const candidates = scores(s, at, previous);
    const available = candidates.filter(c => c.eligible && c.kind !== 'plant' && c.score > 0);
    let value = random(s) * available.reduce((sum, c) => sum + c.score, 0);
    let chosen = available[available.length - 1];
    for (const c of available) { value -= c.score; if (value <= 0) { chosen = c; break; } }
    return { kind: chosen.kind, reasons: chosen.reasons, reason: chosen.reason, candidates, sourceIds: [] };
  }
  function hash(text) { let n = 2166136261; for (const c of text) { n ^= c.codePointAt(0); n = Math.imul(n, 16777619); } return n >>> 0; }
  function random(s) { let x = s.rng >>> 0; x ^= x << 13; x ^= x >>> 17; x ^= x << 5; s.rng = x >>> 0 || 1; return s.rng / 4294967296; }
  function id(s, prefix) { s.serial += 1; return prefix + '-' + s.serial; }
  function time(now) { if (!Number.isFinite(now) || now < 0 || now > 8640000000000000) throw new Error('时间无效'); return Math.floor(now); }
  function progress(a, now) { return Math.max(0, Math.min(1, (a.progressBase || 0) + Math.max(0, now - a.startedAt) / a.durationMs)); }
  function remember(s, key, text, at, kind) {
    if (s.memories.some(m => m.key === key)) return;
    s.memories.push({ id: id(s, 'memory'), key, text, at, kind: kind || 'moment' });
    s.memories = s.memories.slice(-LIMITS.memories);
  }
  function spec(s, kind) {
    if(H.ids.includes(kind))return H.spec(s,kind);
    const d = ACTIVITIES[kind];
    const a = { kind, title: d.title, detail: d.detail, place: d.place, durationMs: d.durations[Math.floor(random(s) * d.durations.length)] * MINUTE };
    if(kind==='recipe'){const choices=Object.keys(K.RECIPES).filter(id=>K.available(s,id));a.recipeId=choices[Math.floor(random(s)*choices.length)]||'herbtea';a.portions=1;const d=K.RECIPES[a.recipeId];a.title='做一份'+d.name;a.detail=d.description;a.durationMs=d.minutes*MINUTE;}
    if(kind==='help'){const choices=Object.keys(K.JOBS).filter(id=>s.world.lastUpdatedAt-s.kitchen.jobAt[id]>=3*HOUR);a.jobId=choices[Math.floor(random(s)*choices.length)]||'ember';const j=K.JOBS[a.jobId];a.title='帮'+V.NPCS[a.jobId].name+j.name;a.detail='完成后收到 '+j.pay+' 星砂谢礼。';a.place=j.place;a.durationMs=j.minutes*MINUTE;}
    if(kind==='fish'&&s.country.fishingPlace==='pond')a.place='forestPond';
    if(kind==='garden'){a.gardenJob=E.task(s,s.world.lastUpdatedAt);if(a.gardenJob){a.title=({plant:'种下一颗',water:'给幼苗添水 · ',harvest:'收下成熟的'})[a.gardenJob.type]+E.CROPS[a.gardenJob.crop].name;a.detail='第 '+(a.gardenJob.plot+1)+' 块田地：'+a.title+'。种子、雨水和之前的照料会留下真实的进度。';}}
    if (kind === 'read') {
      const candidates = BOOKS.filter(b => b.id !== s.lastBookId);
      const b = candidates[Math.floor(random(s) * candidates.length)];
      a.bookId = b.id; a.title = '在读《' + b.title + '》';
    }
    if (kind === 'cook') { a.material = s.home.pantry.herbs ? 'herbs' : 'berries'; a.title = a.material === 'herbs' ? '煮一壶香草茶' : '烤一小盘浆果饼'; a.detail = '用一份' + (a.material === 'herbs' ? '香草' : '浆果') + '做两份茶点。材料已经放进锅里了。'; }
    if (kind === 'gather') a.material = s.home.pantry.herbs <= s.home.pantry.berries ? 'herbs' : 'berries';
    return a;
  }
  function plan(s, previous, at) { const d = decision(s, at === undefined ? s.lastAdvancedAt : at, previous),a=spec(s,d.kind);if(a.kind==='help'){d.reasons=['想帮'+V.NPCS[a.jobId].name+'完成'+K.JOBS[a.jobId].name,...(s.country.coins<20?['也想攒一点买种子的钱']:[])];d.reason=d.reasons.join('；');}return{...a,decision:d}; }
  function fillQueue(s) {
    // Plans are wishes. Actual choices are re-evaluated against the world when an activity ends.
    const committed = s.queue.filter(a => a.kind === 'craft' || a.studyFragmentId);
    const rows = scores(s, s.world.lastUpdatedAt, s.activity.kind).filter(c => c.eligible && ACTIVITIES[c.kind]).sort((a, b) => b.score - a.score);
    s.queue = committed.concat(rows.slice(0, 3).map(c => ({ kind: c.kind, title: ACTIVITIES[c.kind].title, detail: ACTIVITIES[c.kind].detail, place: ACTIVITIES[c.kind].place, durationMs: ACTIVITIES[c.kind].durations[0] * MINUTE, ...(c.kind === 'read' ? { bookId: 'moss' } : {}), tentative: true }))).slice(0, 12);
  }
  function start(s, a, now) {
    if(a.kind==='recipe')K.begin(s,a);
    if(a.kind==='fish')a.fishSpecies=E.beginAutoFish(s,now);
    if (a.kind === 'cook') { if (!a.material) a.material = s.home.pantry.herbs ? 'herbs' : 'berries'; if (!s.home.pantry[a.material]) throw new Error('先去小院采一点材料吧'); s.home.pantry[a.material]--; }
    if (a.kind === 'picnic') { if (!s.home.pantry.snacks) throw new Error('先在炉边做一点茶点吧'); s.home.pantry.snacks--; }
    if (a.kind === 'craft' && a.fragmentId && !s.knowledge.some(k => k.key === 'seed:' + a.fragmentId)) throw new Error('还没有理解这颗梦种的材料和制作方法');
    if (a.knowledgeFragmentId && !s.knowledge.some(k => k.key === 'seed:' + a.knowledgeFragmentId)) throw new Error('还没有理解这颗梦种的材料和制作方法');
    if (a.plantFragmentId && !s.knowledge.some(k => k.key === 'seed:' + a.plantFragmentId)) throw new Error('还没有学会这颗梦种的种植方法');
    s.activity = { ...a, id: id(s, 'activity'), startedAt: now, endsAt: now + a.durationMs, progressBase: 0, energyAtStart: s.world.energy };
    if (!s.activity.decision) s.activity.decision = { reasons: ['你们一起决定了接下来做这件事'], reason: '你们一起决定了接下来做这件事', candidates: scores(s, now), sourceIds: a.fragmentId ? [a.fragmentId] : [] };
    if (a.fragmentId) { const f = s.fragments.find(v => v.id === a.fragmentId); if (f) f.status = 'making'; }
    if (a.studyFragmentId) { const f = s.fragments.find(v => v.id === a.studyFragmentId); if (f) f.status = 'studying'; }
    if(H.ids.includes(a.kind)){H.begin(s,s.activity,now);}
    const travel = V ? V.begin(s,s.activity,now) : 0;
    s.activity.startedAt += travel; s.activity.endsAt += travel;
    event(s, 'activity:' + s.activity.id, 'decision', s.activity.title + '：' + s.activity.decision.reason, now, s.activity.decision.sourceIds);
  }
  function pause(s, now) {
    if (!s.activity || s.activity.kind === 'game') return;
    s.paused.push({ ...s.activity, progressBase: progress(s.activity, now), pausedAt: now });
    s.paused = s.paused.slice(-8);
  }
  function restore(s, now) {
    const a = s.paused.pop();
    if (!a) return false;
    delete a.pausedAt;
    a.startedAt = now; a.endsAt = now + Math.max(1, (1 - a.progressBase) * a.durationMs); a.energyAtStart = s.world.energy;
    s.activity = a;
    const travel = V ? V.begin(s,a,now) : 0; a.startedAt += travel; a.endsAt += travel;
    return true;
  }
  function next(s, now) {
    const committedIndex = s.queue.findIndex(a => (a.kind === 'craft' || a.studyFragmentId) && (!a.knowledgeFragmentId || s.knowledge.some(k => k.key === 'seed:' + a.knowledgeFragmentId)) && (!a.plantFragmentId || s.knowledge.some(k => k.key === 'seed:' + a.plantFragmentId)));
    if (committedIndex >= 0) { const a = s.queue.splice(committedIndex, 1)[0]; start(s, a, now); fillQueue(s); return; }
    if(s.activity.userInitiated&&H.ids.includes(s.activity.kind)&&s.hobbies.projects[s.activity.kind].stage>0){const a={...H.spec(s,s.activity.kind),durationMs:MINUTE,userInitiated:true,decision:{reason:'刚才一起完成了一步，接着把这件手作做完。',reasons:['继续你们一起开始的手作'],candidates:[],sourceIds:[s.activity.id]}};start(s,a,now);fillQueue(s);return;}
    if (restore(s, now)) return;
    const a = plan(s, s.activity.kind, now);
    start(s, a, now); fillQueue(s);
  }
  function finish(s, at) {
    const a = s.activity;
    const h = s.home;
    if(a.kind==='recipe'){const result=K.finish(s,a);event(s,'result:'+a.id,'daily',result,at,[a.id]);remember(s,'recipe:'+a.recipeId,result,at,'together');}
    if(['forage','sketch','help','deliver'].includes(a.kind)){let result='';if(a.kind==='forage'){h.pantry.herbs=Math.min(24,h.pantry.herbs+2);result='她从林间带回了两份香草，叶子上还留着露水。';}if(a.kind==='sketch')result='她在树梢观景处画了一张速写，把这一季的树影和池塘收进画纸。';if(a.kind==='help'||a.kind==='deliver'){const job=K.JOBS[a.jobId||'ember'],reward=a.kind==='help'?job.pay:8;if(a.kind==='help'){s.kitchen.jobDone[a.jobId||'ember']=Math.min(1000000,s.kitchen.jobDone[a.jobId||'ember']+1);s.kitchen.jobAt[a.jobId||'ember']=at;}s.country.coins=Math.min(1000000,s.country.coins+reward);s.country.jobs++;s.country.lastJobAt=at;result=a.kind==='help'?'她帮'+V.NPCS[a.jobId||'ember'].name+'完成了'+job.name+'，收下 '+job.pay+' 星砂谢礼。':'她把邻居的小纸信送到营地，收到 8 星砂和一声谢谢。';}event(s,'result:'+a.id,'daily',result,at,[a.id]);remember(s,'first:'+a.kind,result,at,'together');}
    if(['garden','fish','market'].includes(a.kind)){const result=a.kind==='garden'?E.finishGarden(s,a,at):a.kind==='fish'?E.finishAutoFish(s,a.fishSpecies):E.action(s,'visit',{},at);if(result){event(s,'result:'+a.id,'country',result,at,[a.id]);if((a.kind==='garden'&&s.country.harvests===1)||(a.kind==='fish'&&s.country.caught[a.fishSpecies]===1)){remember(s,'country:'+a.kind+':'+(a.fishSpecies||'first'),result,at,'discovery');learn(s,'country:'+a.kind+':'+(a.fishSpecies||'first'),result,at,[a.id]);}}}
    if(H.ids.includes(a.kind)){const outcome=H.finish(s,a,at,id(s,'keepsake'));if(outcome){event(s,'result:'+a.id,'hobby',outcome.text,at,outcome.sources);if(outcome.done){remember(s,'hobby:'+outcome.work.id,outcome.text,at,'creation');learn(s,'hobby:'+a.kind,'学会了'+H.PROJECTS[a.kind].name+'：'+H.PROJECTS[a.kind].steps.map(v=>v[0]).join(' → ')+'。',at,outcome.sources);}}}
    if (['cook','tidy','gather','birdwatch','stargaze','picnic'].includes(a.kind)) {
      h.counts[a.kind]++;
      let result = '';
      if (a.kind === 'cook') { h.pantry.snacks = Math.min(24,h.pantry.snacks+2); result='她把茶点装进小盒子，现在可以带去小院野餐。'; }
      if (a.kind === 'gather') { const m=a.material||'herbs'; h.pantry[m]=Math.min(24,h.pantry[m]+2); result='她从小院带回两份'+(m==='herbs'?'香草':'浆果')+'，可以拿来做茶点。'; }
      if (a.kind === 'tidy') { h.comfort=Math.min(100,h.comfort+20); result='她把屋里收拾得更舒服了，还给新收藏留了空位。'; }
      if (a.kind === 'picnic') { h.comfort=Math.min(100,h.comfort+8); result='你们给小院留下一点茶香，把半边长椅留给彼此。'; }
      if (a.kind === 'birdwatch') { if(h.birdWater>0){h.birdWater--;h.birdVisits++;result='小鸟在饮水盆边停了一会儿。她记得，是之前添的水把它留住了。';}else result='她认了认枝头的鸟声。给饮水盆添水，下次可以近一点看。'; }
      if (a.kind === 'stargaze') { learn(s,'sky:first','她在小院认出树梢上的星迹；晴夜更容易观察，下雨时先留在屋里。',at,[a.id]);result='她把今晚看见的星迹画在书页边上。'; }
      event(s,'result:'+a.id,'daily',result,at,[a.id]);
      if(h.counts[a.kind]===1)remember(s,'first:'+a.kind,result,at,'together');
    }
    if (a.studyFragmentId) {
      const f = s.fragments.find(v => v.id === a.studyFragmentId);
      if (f) {
        const isPlant = f.proposal.kind === 'plant';
        const k = learn(s, 'seed:' + f.id, isPlant ? '学会了「' + f.proposal.name + '」需要松土和水分，雨水也能帮助它生长。' : '理解了「' + f.proposal.name + '」的材料搭配和定形方法，也记住它来自哪一段日常。', at, [f.id, a.id]);
        f.knowledgeId = k.id;
        remember(s, 'study:' + f.id, isPlant ? '她查过《小星星的野外观察》的附页，弄明白了这颗梦种的种法。' : '她查过材料札记，弄明白了怎样把这颗梦种做成「' + f.proposal.name + '」。', at, 'knowledge');
      }
    }
    if (a.kind === 'craft' && a.fragmentId) {
      const f = s.fragments.find(v => v.id === a.fragmentId);
      if (f && f.status !== 'made') {
        const existing = s.creations.find(v => v.fragmentId === f.id);
        if (!existing) {
          const c = { ...f.proposal, id: id(s, 'creation'), fragmentId: f.id, createdAt: at };
          s.creations.push(c); f.creationId = c.id;
          if (a.plantFragmentId) {
            const plant = { id: id(s, 'plant'), creationId: c.id, fragmentId: f.id, plantedAt: at, lastUpdatedAt: at, growth: 0, hydration: 1, anchorAt: at, growthAnchor: 0, hydrationAnchor: 1, bloomed: false, invitationId: null, sourceIds: [f.id, ...(f.knowledgeId ? [f.knowledgeId] : [])] };
            s.plants.push(plant); f.plantId = plant.id;
            event(s, 'plant:' + plant.id, 'planting', '掌握种法后，她把「' + c.name + '」种在窗边，并浇了第一遍水。', at, plant.sourceIds);
          }
          remember(s, 'creation:' + f.id, '她做出了「' + c.name + '」。这件小东西来自你留下的生活碎片。', at, 'creation');
        }
        f.status = 'made';
      }
    } else if (a.kind === 'read') {
      const book = BOOKS.find(b => b.id === a.bookId);
      if (book) {
        s.lastBookId = book.id;
        const record = s.books.find(b => b.id === book.id); record.readCount += 1; record.lastReadAt = at;
        if (record.readCount === 1) remember(s, 'book:' + book.id, '她读完了《' + book.title + '》，把最喜欢的一页折了一个小角。', at, 'book');
        if (book.id === 'stars') learn(s, 'book:stars', '认识了梦种：先观察，再尝试；水分和天气会影响生长。', at, [a.id]);
      }
    }
  }
  function growPlants(s, now) {
    E.grow(s,now,weatherAt);
    for (const p of s.plants) {
      let cursor = p.lastUpdatedAt;
      while (!p.bloomed && cursor < now) {
        const boundary = (Math.floor(cursor / (6 * HOUR)) + 1) * 6 * HOUR;
        const end = Math.min(now, boundary), rain = weatherAt(s, cursor) === '小雨';
        const duration = end - p.anchorAt, waterMs = rain ? duration : Math.min(duration, p.hydrationAnchor * 180000);
        const needed = (1 - p.growthAnchor) * (rain ? 65000 : 90000);
        const used = Math.min(waterMs, needed), effectiveDuration = Math.min(duration, needed);
        p.growth = Math.min(1, p.growthAnchor + used / (rain ? 65000 : 90000));
        p.hydration = rain ? Math.min(1, p.hydrationAnchor + effectiveDuration / 90000) : Math.max(0, p.hydrationAnchor - effectiveDuration / 180000);
        if (p.growth >= 1 - 1e-10) {
          p.growth = 1; p.bloomed = true;
          const at = Math.round(p.anchorAt + used), c = s.creations.find(c => c.id === p.creationId);
          const title = '一封来自旧温室的邀请';
          const d = { id: id(s, 'discovery'), kind: 'invitation', title, text: '窗边的新芽引来了一只纸鹤。它放下一张便笺：“我在旧温室见过相似的叶子。哪天有空，可以带着你的观察笔记来看看。” 她把便笺收好了；温室路线会在后续版本展开。', createdAt: at, sourceIds: [...p.sourceIds, p.creationId], plantId: p.id };
          if (!s.discoveries.some(v => v.plantId === p.id)) { s.discoveries.push(d); p.invitationId = d.id; }
          event(s, 'bloom:' + p.id, 'growth', '「' + (c ? c.name : '窗边的植物') + '」长出了新叶。' + (rain ? '这阵雨给了它水分。' : '种下时浇的水帮助它慢慢长大。'), at, p.sourceIds);
          remember(s, 'invitation:' + p.id, '梦种长出了新叶，一只纸鹤送来旧温室的便笺。新的去处，先留在心里。', at, 'discovery');
        }
        cursor = end;
        if (!p.bloomed && end === boundary) { p.anchorAt = end; p.growthAnchor = p.growth; p.hydrationAnchor = p.hydration; }
        if (!rain && p.hydration <= 0 && !p.bloomed && now - cursor > 7 * DAY) {
          // A future rain bucket is reached in bounded steps even after a very long absence.
          let found = false;
          for (let i = 0; i < 128; i += 1) { const nextAt = cursor + i * 6 * HOUR; if (nextAt > now) break; if (weatherAt(s, nextAt) === '小雨') { cursor = nextAt; found = true; break; } }
          if (!found) cursor = now;
        }
      }
      p.lastUpdatedAt = Math.max(p.lastUpdatedAt, now);
    }
  }
  function waterPlant(s, pid, now) {
    advance(s, now); const p = s.plants.find(p => p.id === pid);
    if (!p) throw new Error('没有找到这株植物');
    p.hydration = 1;
    p.anchorAt = s.lastAdvancedAt; p.growthAnchor = p.growth; p.hydrationAnchor = 1;
    event(s, 'water:' + pid + ':' + Math.floor(s.lastAdvancedAt / MINUTE), 'care', '你给窗边的植物添了一点水。', s.lastAdvancedAt, [p.fragmentId, p.creationId]);
    return p;
  }
  function freshHome() { return { pantry:{herbs:2,berries:2,snacks:1},comfort:55,lamp:true,displayMode:'shelf',birdWater:0,birdVisits:0,counts:{cook:0,tidy:0,gather:0,birdwatch:0,stargaze:0,picnic:0} }; }
  function cleanHome(h) {
    if(!h) return freshHome();
    const clean=freshHome();
    for(const k of Object.keys(clean.pantry)) clean.pantry[k]=number(h.pantry && h.pantry[k],0,24,'材料');
    for(const k of Object.keys(clean.counts)) clean.counts[k]=number(h.counts && h.counts[k],0,1000000,'经历次数');
    clean.comfort=number(h.comfort,0,100,'舒适');clean.lamp=h.lamp===true;clean.displayMode=allowed(h.displayMode,['shelf','window']);
    clean.birdWater=number(h.birdWater,0,3,'鸟饮水');clean.birdVisits=number(h.birdVisits,0,1000000,'小鸟拜访');return clean;
  }
  function create(now) {
    now = time(now === undefined ? Date.now() : now);
    const s = { version: 7, conversation:cleanConversation(), kitchen:K.fresh(), country:E.fresh(), avatar:C.fresh(), learning:{go:0}, hobbies:H.fresh(), arcadeProgress:A.cleanProgress(null), home:freshHome(), playbox:G.cleanBox(null), serial: 0, rng: hash('a-little-witch:' + now) || 1, createdAt: now, lastAdvancedAt: now,
      activity: null, queue: [], paused: [], books: BOOKS.map(b => ({ id: b.id, readCount: 0, lastReadAt: null })),
      fragments: [], creations: [], memories: [], preferences: { name: '新伙伴', curiosity: .78, bookish: .7, quiet: .62, utcOffsetMinutes:480 }, board: null, position: { x: 480, y: 895 }, lastBookId: null,
      world: { weather: '薄云', energy: 78, day: 0, hour: 0, lastUpdatedAt: now }, knowledge: [], events: [], plants: [], discoveries: [] };
    updateWorld(s, now);
    const initial = { ...spec(s, 'read'), durationMs: 3 * HOUR, bookId: 'moss', title: '在读《苔藓邮差的旅行簿》', decision: { reason: '她想慢慢读完这本书，在你来之前已经读了一会儿', reasons: ['她喜欢读书', '这本旅行簿还没有读完'], candidates: scores(s, now), sourceIds: [] } };
    start(s, initial, Math.max(0, now - 37 * MINUTE)); fillQueue(s);
    if(V)s.village=V.fresh(s.activity);
    remember(s, 'hello', '她给你留了一个位置。你忙的时候，她会继续自己的生活。', now, 'meeting');
    return s;
  }
  function advance(s, now) {
    now = Math.max(time(now === undefined ? Date.now() : now), s.lastAdvancedAt);
    let completed = 0;
    while (s.activity.endsAt <= now) {
      const at = s.activity.endsAt;
      if(V)V.settle(s,at);
      growPlants(s, at); updateWorld(s, at);
      finish(s, at); next(s, at); completed += 1;
      // Exact event-time catch-up: opening frequently and returning later produce the same state.
      if (completed > 50000) throw new Error('设备时间跨越过大，请检查时钟后再打开存档');
    }
    growPlants(s, now); updateWorld(s, now);
    if(V)V.settle(s,now);
    s.lastAdvancedAt = now;
    return s;
  }
  function currentView(s, now) {
    now = Math.max(time(now === undefined ? Date.now() : now), s.lastAdvancedAt);
    const a = s.activity, p = progress(a, now), b = BOOKS.find(v => v.id === a.bookId);
    let excerpt = null;
    if (a.kind === 'read' && b) { const i = Math.min(b.chapters.length - 1, Math.floor(p * b.chapters.length)); excerpt = { book: b.title, bookId: b.id, chapter: '第 ' + (i + 1) + ' 章 · ' + b.chapters[i][0], text: b.chapters[i][1] }; }
    if (a.studyFragmentId) {
      const f = s.fragments.find(f => f.id === a.studyFragmentId), isPlant = f && f.proposal.kind === 'plant';
      excerpt = isPlant ? { book: '小星星的野外观察', bookId: 'stars', chapter: '附页 · 梦种的第一片叶子', text: '先观察梦种的颜色，记下它从哪里来。松软的土和一点水能让它伸展；雨天可以借窗外的水汽。没有弄明白以前，先别急着种。新叶会吸引送信的纸鹤，但纸鹤从不承诺哪一天抵达。' } : { book: '小星星的野外观察', bookId: 'stars', chapter: '附页 · 日常材料的保存', text: '日常留下的梦种没有固定形状。先辨认材料，再选择容器：气味适合封在瓶中，想法可以编成书页，温暖可以藏进食物。定形以前要试一小份，并在标签上写下它的来历。' };
    }
    const thoughts = {
      read: ['这段很有意思，你要一起看吗？', '我想把这一页读慢一点。', '等这本看完，我想试试里面那个小点子。'],
      tea: ['先别急，茶叶还没有舒展开呢。', '杯子给你也留了一只。', '我想等茶凉一点，再翻下一页。'],
      research: ['这片叶子刚才是不是动了一下？', '我把不同的光照记下来了，晚一点再比较。', '好像快看出一点规律了。'],
      rest: ['你来了呀，坐一会儿？', '我什么都没忙，也挺舒服的。', '再歇一会儿，就有精神了。'],
      break: ['今天窗外的光很好看。', '你想换个事情做的话，我听着呢。', '等会儿回去接着做，也不着急。'],
      cook:['这次用的是院里带回来的材料。','等香气出来就差不多啦。','做好以后，我们可以带去小院。'],
      gather:['这边的叶子闻起来很香。','只带走一点点，留一些给明天。','要不要想想拿它做什么？'],
      tidy:['喜欢的东西，要给它留个位置。','这里空出一点地方了。'],
      birdwatch:['轻一点，听听枝头。','饮水盆边也许会有小客人。'],
      stargaze:['那颗星刚才好像眨了眨眼。','我想把它画在书页边上。'],
      picnic:['给你留了半边长椅。','今天的茶点有小院的味道。'],
      game: ['轮到你了。我把刚才的事情记着呢。'], craft: ['你的那一点日常，正在慢慢有了形状。', '我想把边角也弄得圆圆的。', '快好了，等下放到收藏架上。']
    };
    const lines = H.ids.includes(a.kind)?[a.detail,'这个做到一半了。你想加入，或先玩会儿游戏都可以。']:thoughts[a.kind] || thoughts.rest;
    const travelling=!!(s.village?.journey&&now<s.village.journey.endsAt);
    const actual=V&&s.village?V.position(s,now):null;
    return { title: travelling?'正在前往 · '+a.title:a.title, detail: travelling?'沿着小路过去，到了再开始。'+a.decision.reason:a.detail, progress: p, remainingMs: Math.max(0, a.endsAt - now), place: a.place, excerpt:travelling?null:excerpt, travelling, actual,
      thought: lines[Math.min(lines.length - 1, Math.floor(p * lines.length))], next: [...s.paused].reverse().map(v => '继续' + v.title).concat(s.queue.map(v => v.title)).slice(0, 3),
      paused: s.paused.length ? s.paused[s.paused.length - 1].title : null, kind: a.kind, scene:a.place.startsWith('river')?'riverbank':a.place.startsWith('garden')?'courtyard':'cottage',
      reason: a.decision ? a.decision.reason : '她正在继续之前的计划', reasons: a.decision ? a.decision.reasons : ['她正在继续之前的计划'],
      candidateScores: scores(s, now, a.kind), facts: [s.world.weather + ' · 精神 ' + Math.round(s.world.energy) + '/100', '已学会 ' + s.knowledge.length + ' 条知识', '记下 ' + s.fragments.length + ' 颗梦种'],
      seedStage: s.fragments.some(f => f.status === 'studying') ? '正在查书研究' : s.plants.some(p => !p.bloomed) ? '窗边正在生长' : s.discoveries.length ? '收到一封邀请' : null };
  }
  function interrupt(s, kind, now) {
    if (!['break', 'tea', 'read', 'game'].includes(kind)) throw new Error('还没有这种活动');
    advance(s, now); now = s.lastAdvancedAt;
    if (s.activity.kind === kind) return s.activity;
    pause(s, now); const a = spec(s, kind); a.userInitiated = true;
    if (kind === 'break') a.durationMs = 8 * MINUTE;
    if (kind === 'game') a.durationMs = 4 * HOUR;
    start(s, a, now); return s.activity;
  }
  function invite(s,kind,options,now) {
    options=options||{};advance(s,now);now=s.lastAdvancedAt;
    if(!['read','tea','break','rest','cook','tidy','gather','birdwatch','stargaze','picnic','garden','fish','market','forage','sketch','help','deliver','recipe',...H.ids].includes(kind))throw Error('这件事还没准备好');
    if(H.ids.includes(kind)){if(stateProjectResume(s,kind,now))return s.activity;if(!H.available(s,kind))throw Error('先去小院采一份'+(H.PROJECTS[kind].cost==='herbs'?'香草':'浆果')+'吧');}
    const row=scores(s,now).find(c=>c.kind===kind);if(row&&!row.eligible&&!(kind==='recipe'&&options.recipeId)&&!(kind==='help'&&options.jobId&&s.world.hour>=8&&s.world.hour<20&&s.world.energy>30))throw Error(kind==='stargaze'?'等夜色来了、雨停了，再一起看星星吧':kind==='picnic'?'白天不下雨时，带一份茶点再去野餐吧':'现在有点晚或有些累，先歇歇再来吧');
    const a=spec(s,kind);a.userInitiated=true;if(kind==='recipe'){a.recipeId=allowed(options.recipeId||a.recipeId,Object.keys(K.RECIPES));a.portions=options.portions??1;if(!K.available(s,a.recipeId,a.portions))throw Error('食材不足，先看看食谱里缺少的材料。');const d=K.RECIPES[a.recipeId];a.title='一起做'+d.name;a.detail=d.description;a.durationMs=(60+a.portions*30)*1000;}if(kind==='help'){a.jobId=allowed(options.jobId||'ember',Object.keys(K.JOBS));const j=K.JOBS[a.jobId];if(now-s.kitchen.jobAt[a.jobId]<3*HOUR)throw Error('刚帮过这位邻居，过一会儿再来吧。');a.title='帮'+V.NPCS[a.jobId].name+j.name;a.detail='完成后收到 '+j.pay+' 星砂。';a.place=j.place;a.durationMs=j.minutes*MINUTE;}
    if(kind==='cook'||kind==='gather') {
      a.material=allowed(options.material||a.material,['herbs','berries']);
      if(kind==='cook'&&!s.home.pantry[a.material])throw Error('这种材料用完啦，先去小院采一点');
      a.title=kind==='cook'?(a.material==='herbs'?'一起煮香草茶':'一起烤浆果小饼'):(a.material==='herbs'?'一起采一小把香草':'一起摘几颗浆果');
      a.detail=kind==='cook'?'一份材料，做成两份茶点。装盒后可以带到小院吃。':'沿小路找找成熟的'+(a.material==='herbs'?'香草':'浆果')+'，这一趟带回两份。';
    }
    if(kind==='read'&&options.bookId){a.bookId=allowed(options.bookId,BOOKS.map(b=>b.id));a.title='在读《'+BOOKS.find(b=>b.id===a.bookId).title+'》';}
    if(H.ids.includes(kind))a.durationMs=60000;
    if(['cook','tidy','gather','birdwatch','stargaze','picnic','garden','market'].includes(kind))a.durationMs=90000;
    if(kind==='help'&&row){row.reasons=['这会儿可以帮'+V.NPCS[a.jobId].name+K.JOBS[a.jobId].name];row.reason=row.reasons[0];}
    a.decision={reason:'你邀请她一起'+a.title.replace(/^一起/, '')+'；'+(row?row.reason:'想在日常里留一点共同的时间'),reasons:['你邀请她一起做这件事',...(row?row.reasons:[])],candidates:scores(s,now),sourceIds:[]};
    pause(s,now);start(s,a,now);fillQueue(s);return s.activity;
  }
  function stateProjectResume(s,kind,now){if(s.activity.kind===kind)return true;const index=s.paused.findIndex(a=>a.kind===kind);if(index<0)return false;const a=s.paused.splice(index,1)[0];pause(s,now);s.paused.push(a);restore(s,now);return true;}
  function focusHobby(s,kind,now){advance(s,now);if(kind!==null&&!H.ids.includes(kind))throw Error('没有这种兴趣');s.hobbies.focus=kind;fillQueue(s);}
  function walkTo(s,target,now){
    advance(s,now); now=s.lastAdvancedAt;
    if(!V||!s.village)throw Error('地图还没有准备好');
    const p=typeof target==='string'?V.SPOTS[target]:target;
    if(!p||!['inside','village','forest'].includes(p.area)||!Number.isFinite(p.x)||!Number.isFinite(p.y))throw Error('没有这个目的地');
    const destination=V.nearest(p); V.route(V.position(s,now),destination);
    if(s.activity.kind==='walk'){s.activity.destination=destination;s.activity.title=p.name?'去'+p.name:'陪你沿小路走走';const travel=V.begin(s,s.activity,now);s.activity.startedAt=now+travel;s.activity.endsAt=s.activity.startedAt+s.activity.durationMs;s.activity.progressBase=0;s.activity.energyAtStart=s.world.energy;return s.activity;}
    if(s.activity.kind!=='walk')pause(s,now);
    start(s,{...spec(s,'walk'),destination,userInitiated:true,title:p.name?'去'+p.name:'陪你沿小路走走',durationMs:60000,decision:{reason:'你邀请她去这里，手头的事情已经记好进度。',reasons:['你邀请她一起散步'],candidates:[],sourceIds:[]}},now);
    return s.activity;
  }
  function residents(s,now){return V?Object.keys(V.NPCS).map(id=>V.npc(s,id,now===undefined?s.lastAdvancedAt:now,weatherAt,hourAt)):[];}
  function neighborAction(s,npcId,action,now){
    advance(s,now);now=s.lastAdvancedAt;const n=residents(s,now).find(n=>n.id===npcId);
    if(!n)throw Error('这位邻居还没搬来');
    if(V.position(s,now).area!==n.area||V.dist(V.position(s,now),n)>180)throw Error(n.name+'正去了别处，走近一点再聊吧。');
    const c=s.village.contacts[npcId];let text='',key=null,sources=[];
    if(action==='talk'){c.talks=Math.min(1000000,c.talks+1);if(!c.met){c.met=true;key='neighbor:met:'+npcId;text='认识了'+n.name+'。'+n.intro;}else text=n.name+'：'+n.reason;}
    else if(action==='borrow'){if(npcId!=='moss')throw Error('这位邻居没有这本书');if(c.borrowed)throw Error('苔米的书已经借过了。');c.met=true;c.borrowed=true;c.readBefore=s.books.find(b=>b.id==='stars').readCount;text='苔米借给你们一本《小星星的野外观察》，请你们留意附页的梦种植物。';key='neighbor:borrow';}
    else if(action==='return'){if(npcId!=='moss'||!c.borrowed||c.returned)throw Error('现在没有需要归还的书');if(s.books.find(b=>b.id==='stars').readCount<=c.readBefore)throw Error('先读完借来的这一本，再来交流发现吧。');if(s.country.seeds.moonflower>=1000000)throw Error('种子盒满了，先种下一些吧');c.returned=true;s.country.seeds.moonflower++;text='还书时，你们和苔米聊了植物附页。她送来一颗月见花种子，可以种进家门口的小田。';key='neighbor:return';sources=s.knowledge.filter(k=>k.key==='book:stars').map(k=>k.id);}
    else if(action==='show'){const creation=s.creations.find(p=>!c.seen.includes(p.id));if(!creation)throw Error('先留颗梦种，让它变成一件东西，再来分享吧。');c.met=true;c.seen.push(creation.id);text=n.name+'记住了你们分享的「'+creation.name+'」，它来自你留下的一颗梦种。';sources=[creation.id,creation.fragmentId];key='neighbor:show:'+npcId+':'+creation.id;}
    else throw Error('还没有这种互动');
    if(key){event(s,key,'neighbor',text,now,sources);remember(s,key,text,now,'neighbor');}return text;
  }
  function kitchenAction(s,kind,recipe,quantity,now){advance(s,now);const text=K.action(s,kind,recipe,quantity);event(s,'kitchen:'+id(s,'meal'),'daily',text,s.lastAdvancedAt,[]);return text;}
  function homeAction(s,kind,now) {
    advance(s,now);const h=s.home;let message;
    if(kind==='lamp'){h.lamp=!h.lamp;message=h.lamp?'小灯亮起来了。':'把小灯调暗，留一点安静。';}
    else if(kind==='display'){h.displayMode=h.displayMode==='shelf'?'window':'shelf';message=h.displayMode==='window'?'把收藏搬到窗边，借一点天光。':'把收藏放回架上，排得整整齐齐。';}
    else if(kind==='birdwater'){h.birdWater=3;message='饮水盆添满了，之后看鸟时会有小客人停留。';}
    else if(kind==='hello'){h.comfort=Math.min(100,h.comfort+2);message='你们靠在一起，安静待了一会儿。';remember(s,'hello:'+s.world.day,message,s.lastAdvancedAt,'together');}
    else throw Error('还没有这种互动');
    event(s,'home:'+kind+':'+Math.floor(s.lastAdvancedAt/MINUTE),'care',message,s.lastAdvancedAt,[]);return message;
  }
  function gardenAction(s,kind,data,now){
    if(!['plant','water','harvest'].includes(kind))throw Error('这件事不在田边做');
    const target=V.plotApproach(data?.plot),at=Math.max(now,s.lastAdvancedAt),p=V.position(s,at);
    if(p.moving||(s.village.journey&&s.village.journey.endsAt>at)||V.dist(p,target)>48)throw Error('先走到这块田边，再动手。');
    advance(s,now);const settled=V.position(s,s.lastAdvancedAt);if(s.village.journey||V.dist(settled,target)>48)throw Error('她已经动身，先回到这块田边吧。');
    return countryAction(s,kind,data,s.lastAdvancedAt);
  }
  function countryAction(s,kind,data,now){if(s.activity.kind==='game')holdGame(s,now);else advance(s,now);const message=E.action(s,kind,data||{},s.lastAdvancedAt);event(s,'country:'+id(s,'care'),'country',message,s.lastAdvancedAt,[]);if(kind==='harvest'&&s.country.harvests===1)remember(s,'country:garden:first',message,s.lastAdvancedAt,'discovery');if(s.country.session?.stage==='caught'&&s.country.caught[s.country.session.species]===1)remember(s,'country:fish:'+s.country.session.species,message,s.lastAdvancedAt,'discovery');fillQueue(s);return message;}
  function setProfile(s,data){const keep=s.avatar.kind==='original'&&data.form==='original',p=C.proposal({...data,form:keep?'sprout':data.form}),avatar=C.clean(data.portrait?{...p.avatar,kind:'portrait',portrait:data.portrait}:keep?{...s.avatar,bio:p.avatar.bio}:p.avatar);const preferences={...s.preferences,name:p.name,...p.personality};if(new TextEncoder().encode(JSON.stringify({...s,preferences,avatar})).length>LIMITS.fileBytes)throw Error('这张图片让存档超过容量，请换一张更小的角色图片');s.preferences=preferences;s.avatar=avatar;}
  function setClockOffset(s,offset,now){number(offset,-840,840,'时区');if(!Number.isInteger(offset))throw Error('时区无效');advance(s,now);s.preferences.utcOffsetMinutes=offset;updateWorld(s,s.lastAdvancedAt);}
  function recordMiniGame(s,kind,value,now){const b=G.cleanBox({[kind]:value})[kind];const done=globalThis.WitchFestival?.ids.includes(kind)?b.over:kind==='sudoku'?G.isSudokuDone(b):kind==='puzzle'?G.isPuzzleDone(b):kind==='pairs'?G.isPairsDone(b):kind==='link'?A.isLinkDone(b):kind==='match3'?A.isMatchDone(b):kind==='nonogram'?b.cells.every((v,i)=>(v===1)===(b.solution[i]===1)):kind==='merge'?b.won:['go','xiangqi'].includes(kind)?!!b.winner:false;if(!done)throw Error('这一局还没完成');if(kind==='link'){const table=b.mode==='legacy'?s.arcadeProgress.link:(s.arcadeProgress.linkVariants[b.mode+'-'+b.flow]||=Array(36).fill(0));table[b.level-1]=Math.max(table[b.level-1],Math.max(1,3-Math.min(2,b.helps)));}if(kind==='match3'){const table=b.mode==='classic'?s.arcadeProgress.match3:(s.arcadeProgress.matchVariants[b.mode]||=Array(20).fill(0));table[b.level-1]=Math.max(table[b.level-1],b.score);}const names={...Object.fromEntries((globalThis.WitchFestival?.ids||[]).map(k=>[k,'一起玩完了'+globalThis.WitchFestival.CATALOG[k][0]+'第 '+b.level+' 档'])),nonogram:'一起完成了一张 '+b.size+' × '+b.size+' 数织小图',merge:'一起把星砂合成了 2048',go:'一起下完了一盘围棋练习',xiangqi:'一起下完了一盘象棋练习',link:'一起玩过连连看的第 '+b.level+' 关',match3:'一起玩过消消乐的第 '+b.level+' 关',sudoku:'解开了伙伴出的数独',puzzle:'拼好了你们小世界的一张照片',pairs:'一起找齐了星月记忆牌'};remember(s,b.id,names[kind]+'。她把这段一起玩的时间收好了。',time(now),'together');}
  function holdGame(s, now) {
    now = Math.max(time(now === undefined ? Date.now() : now), s.lastAdvancedAt);
    if (s.activity.kind !== 'game') return advance(s, now);
    // A live board may stay open for hours. Only the world clock and plants run;
    // the bookmarked activity must not resume behind the board.
    growPlants(s, now); updateWorld(s, now);
    s.activity.startedAt = now;
    s.activity.endsAt = now + s.activity.durationMs;
    s.activity.progressBase = 0;
    s.activity.energyAtStart = s.world.energy;
    s.lastAdvancedAt = now;
    return s;
  }
  function resume(s, now) {
    if (s.activity.kind === 'game') holdGame(s, now); else advance(s, now);
    now = s.lastAdvancedAt;
    if (s.activity.kind === 'craft' || s.activity.studyFragmentId) return false;
    if (restore(s, now)) return true;
    if (s.activity.kind === 'game' || s.activity.userInitiated) { next(s, now); return true; }
    return false;
  }
  const THEMES = [
    { tag: '花草', words: /桂花|花(?!生|卷|费|钱)|草(?!莓)|叶|树|森林|植物/, color: '#d7b963', motif: '花香', noun: '花种瓶' },
    { tag: '雨水', words: /雨|水|潮湿|湿鞋|淋|雪/, color: '#84bac5', motif: '雨滴', noun: '雨声灯' },
    { tag: '梦境', words: /梦|鲸|飞|浮|天空|翅膀/, color: '#b69fd3', motif: '浮游', noun: '梦种瓶' },
    { tag: '饮食', words: /吃|饭|面|粥|汤|酒|奶|茶|咖啡|蛋糕|糖|甜|饼/, color: '#dda56f', motif: '暖香', noun: '暖茶杯' },
    { tag: '星夜', words: /星|月|夜|宇宙|银河/, color: '#cab371', motif: '星月', noun: '星灯' },
    { tag: '旅途', words: /走|路|车|旅行|地铁|出门|回家|迷路/, color: '#a0b991', motif: '归途', noun: '路标挂饰' },
    { tag: '海风', words: /海|河|湖|沙滩|鱼|贝壳/, color: '#79bdb4', motif: '潮汐', noun: '小潮汐瓶' },
    { tag: '声音', words: /歌|唱|音乐|琴|声音|听/, color: '#dba2b3', motif: '轻唱', noun: '风铃' },
    { tag: '陪伴', words: /猫|狗|朋友|家人|妈妈|爸爸|拥抱|陪|同事/, color: '#c8a17a', motif: '相伴', noun: '毛线挂饰' },
    { tag: '休息', words: /累|困|忙|加班|工作|睡|烦|难过|休息|压力/, color: '#95a7bf', motif: '安睡', noun: '晚安灯' }
  ];
  function shortLabel(text) { return text.replace(/<[^>]*>/g, '').replace(/[\s\p{P}\p{S}]/gu, '').slice(0, 8) || '这一天'; }
  function makeProposal(s, text, fid) {
    const matches = THEMES.filter(t => t.words.test(text));
    const first = matches[0], second = matches[1];
    const prior = s.creations[s.creations.length - 1];
    let name, kind, color, description;
    if (first) {
      const motif = second ? first.motif + second.motif : first.motif;
      kind = first.tag === '花草' ? 'plant' : first.tag === '梦境' || first.tag === '海风' || first.tag === '雨水' ? 'bottle' : first.tag === '饮食' ? 'food' : 'ornament';
      name = motif + (kind === 'plant' ? '灯花' : kind === 'bottle' ? '收藏瓶' : kind === 'food' ? '小点心' : first.noun);
      color = first.color;
      description = '从这段记录里的「' + matches.map(m => m.tag).join('、') + '」想到的小物件。';
    } else {
      name = shortLabel(text) + '·便笺灯'; kind = 'ornament'; color = '#d4b980';
      description = '先把你的这句话收进一盏便笺灯。现在的本地规则还没有识别到特定材料，原文会完整留在来历里。';
    }
    const sourceIds = [fid];
    if (prior) {
      const previousSources = prior.sourceIds.filter(v => s.fragments.some(f => f.id === v));
      sourceIds.push(...previousSources.slice(-4));
      description += ' 她还想借用「' + prior.name + '」的一点颜色，让这两段日子挨在一起。';
      name = (second ? name : '续页·' + name).slice(0, 60);
    } else description += ' 做好之后，会留在你们的收藏架上。';
    return { name, description, kind, color, sourceIds: [...new Set(sourceIds)], relatedCreationId: prior ? prior.id : null, rule: 'local-combination-v1', tags: matches.map(m => m.tag) };
  }
  function addFragment(s, text, now) {
    if (typeof text !== 'string' || !text.trim()) throw new Error('先留下一小段今天吧');
    text = text.trim();
    if (text.length > LIMITS.text) throw new Error('一颗梦种最多写 ' + LIMITS.text + ' 个字');
    if (s.fragments.length >= LIMITS.fragments) throw new Error('本试玩版最多保存 ' + LIMITS.fragments + ' 颗梦种。请先导出备份；扩容将在后续版本处理。');
    advance(s, now); const fid = id(s, 'fragment'), proposal = makeProposal(s, text, fid);
    const f = { id: fid, text, createdAt: s.lastAdvancedAt, tags: [...proposal.tags], proposal, status: 'pending', isDreamSeed: true };
    s.fragments.push(f);
    event(s, 'fragment:' + fid, 'dream-seed', '你留下了一颗梦种。它的原文会一直留在这里。', s.lastAdvancedAt, [fid]);
    return f;
  }
  function acceptFragment(s, fid, now, options) {
    advance(s, now); now = s.lastAdvancedAt;
    const f = s.fragments.find(v => v.id === fid);
    if (!f) throw new Error('没有找到这颗梦种');
    if (['made', 'making', 'queued', 'studying', 'accepted'].includes(f.status)) return f;
    if (s.creations.length + s.fragments.filter(v => ['making', 'queued', 'studying', 'accepted'].includes(v.status)).length >= LIMITS.creations) throw new Error('本试玩版最多保存 ' + LIMITS.creations + ' 件收藏。请先导出备份；扩容将在后续版本处理。');
    if (s.queue.filter(a => a.kind === 'craft' || a.studyFragmentId).length >= 6) throw new Error('她的工作桌暂时摆满了。先等手边这几颗梦种慢慢长大吧。');
    const requiresStudy = !s.knowledge.some(k => k.key === 'seed:' + f.id), isPlant = f.proposal.kind === 'plant';
    const a = { ...spec(s, 'craft'), fragmentId: f.id, knowledgeFragmentId: f.id, ...(isPlant ? { plantFragmentId: f.id } : {}), title: (isPlant ? '在种下「' : '在做「') + f.proposal.name + '」', detail: (isPlant ? '把已经学会的种法用在这颗梦种上。' : '用刚弄明白的材料和方法，让这颗梦种定下形状。') + '做好后，她会接着之前的计划。', durationMs: 45000,
      decision: { reason: '已完成观察，接下来可以动手；材料来自你留下的梦种', reasons: ['已完成观察，接下来可以动手', '材料来自你留下的梦种'], candidates: scores(s, now), sourceIds: [f.id] } };
    const study = { ...spec(s, 'research'), studyFragmentId: f.id, title: '查书研究「' + f.proposal.name + '」', detail: isPlant ? '她翻开《小星星的野外观察》的种植附页。先学会它需要什么，再动手种下。' : '她翻开材料札记，试着理解这颗梦种适合怎样的材料和制作方法。', durationMs: 45000,
      decision: { reason: '你留下了一颗新梦种，她还不懂它的材料和方法，需要先查书', reasons: ['你留下了一颗新梦种', '还不懂材料和方法，需要先查书'], candidates: scores(s, now), sourceIds: [f.id] } };
    const busy = s.activity.kind === 'craft' || s.activity.studyFragmentId || (options && options.immediate === false);
    if (busy) {
      const committed = s.queue.filter(q => q.kind === 'craft' || q.studyFragmentId), wishes = s.queue.filter(q => q.kind !== 'craft' && !q.studyFragmentId);
      s.queue = committed.concat(requiresStudy ? [study, a] : [a], wishes); f.status = 'queued';
    }
    else { pause(s, now); if (requiresStudy) { s.queue.unshift(a); start(s, study, now); } else start(s, a, now); }
    event(s, 'accept:' + fid, 'intention', '你们决定让这颗梦种在这里长大。', now, [fid]);
    return f;
  }
  function deferFragment(s, fid) { const f = s.fragments.find(v => v.id === fid); if (f && f.status === 'pending') f.status = 'deferred'; return f || null; }
  function applyProposal(s, fid, data, now) {
    advance(s, now);
    const f = s.fragments.find(f => f.id === fid);
    if (!f || !['pending', 'deferred'].includes(f.status)) throw new Error('只有还没开始的梦种可以更换提案');
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('提案需要是一个 JSON 对象');
    const name = cleanText(data.name, 40).trim(), description = cleanText(data.description, 300).trim();
    if (!name || !description) throw new Error('提案需要名字和描述');
    const kind = allowed(data.kind, ['plant', 'bottle', 'book', 'ornament', 'food']);
    const thought = data.thought === undefined ? '' : cleanText(data.thought, 180);
    if (typeof data.color !== 'string' || !/^#[a-f0-9]{6}$/i.test(data.color)) throw new Error('颜色需要是 # 加六位十六进制数字');
    // AI is only allowed to propose these presentation fields. All causal IDs and rules stay local.
    f.proposal = { ...f.proposal, name, description, kind, color: data.color, thought, rule: 'user-imported-proposal' };
    event(s, 'proposal:' + fid + ':' + hash(name + description), 'proposal', '你为这颗梦种选了一份新的表现提案。世界规则和来历没有改变。', s.lastAdvancedAt, [fid]);
    return f.proposal;
  }
  function inspectCreation(s, cid) {
    const c = s.creations.find(c => c.id === cid); if (!c) return null;
    const sources = s.fragments.filter(f => c.sourceIds.includes(f.id));
    const sourceSet = new Set([c.id, ...c.sourceIds]);
    return { creation: c, sources, events: s.events.filter(e => e.sourceIds.some(id => sourceSet.has(id))), knowledge: s.knowledge.filter(k => k.sourceIds.some(id => sourceSet.has(id))), plant: s.plants.find(p => p.creationId === cid) || null };
  }

  function cleanConversation(value) {
    if(value===undefined)return{version:1,turns:[]};
    if(!value||value.version!==1)throw Error('交谈记录版本不正确');
    const turns=list(value.turns,40).map(t=>({id:cleanText(t.id,80),at:stamp(t.at),user:cleanText(t.user,600),reply:cleanText(t.reply,1600),suggestion:allowed(t.suggestion,['none','tea','read','garden','rest']),model:cleanText(t.model,100)}));
    if(turns.some(t=>!/^[a-zA-Z0-9-]{16,80}$/.test(t.id)||!t.user.trim()||!t.reply.trim())||new Set(turns.map(t=>t.id)).size!==turns.length)throw Error('交谈记录不完整或重复');
    return{version:1,turns};
  }
  function recordConversation(s,entry) {
    if(s.conversation?.turns.some(t=>t.id===entry.id))return false;
    const candidate=cleanConversation({version:1,turns:[...(s.conversation?.turns||[]),entry].slice(-40)});
    if(new TextEncoder().encode(JSON.stringify({...s,conversation:candidate})).length>LIMITS.fileBytes)throw Error('存档空间不足，请先导出备份。');
    s.conversation=candidate;return true;
  }
  function validate(value, now) {
    now = time(now === undefined ? Date.now() : now);
    if (!value || typeof value !== 'object' || ![2,3,4,5,6,7].includes(value.version)) throw new Error('这不是当前版本的游戏存档');
    // Only whitelisted fields are copied; never merge imported objects into prototypes.
    const serial = number(value.serial, 0, 1000000000, '序号');
    const s = { version: 7, conversation:cleanConversation(value.conversation), kitchen:K.clean(value.kitchen), country:E.clean(value.country), avatar:C.clean(value.version<5?null:value.avatar,value.version<5), learning:{go:number(value.learning?.go||0,0,6,'教学进度')}, hobbies:H.clean(value.hobbies), arcadeProgress:A.cleanProgress(value.arcadeProgress), home:cleanHome(value.home), playbox:G.cleanBox(value.playbox), serial, rng: number(value.rng, 1, 4294967295, '随机状态'), createdAt: stamp(value.createdAt), lastAdvancedAt: stamp(value.lastAdvancedAt),
      activity: cleanActivity(value.activity), queue: list(value.queue, 12).map(a => cleanActivity(a, true)), paused: list(value.paused, 8).map(a => cleanActivity(a)),
      books: [], fragments: [], creations: [], memories: [], preferences: { utcOffsetMinutes: value.preferences && value.preferences.utcOffsetMinutes !== undefined ? number(value.preferences.utcOffsetMinutes,-840,840,'时区') : 480, name: cleanText(value.preferences && value.preferences.name || '小罗', 30), curiosity: number(value.preferences && value.preferences.curiosity === undefined ? .78 : value.preferences.curiosity, 0, 1, '性格'), bookish: number(value.preferences && value.preferences.bookish === undefined ? .7 : value.preferences.bookish, 0, 1, '性格'), quiet: number(value.preferences && value.preferences.quiet === undefined ? .62 : value.preferences.quiet, 0, 1, '性格') }, board: cleanBoard(value.board),
      position: { x: number(value.position && value.position.x, 0, 941, '位置'), y: number(value.position && value.position.y, 0, 1672, '位置') }, lastBookId: BOOKS.some(b => b.id === value.lastBookId) ? value.lastBookId : null,
      world: { weather: '薄云', energy: value.world ? number(value.world.energy, 0, 100, '精神') : 76, day: 0, hour: 0, lastUpdatedAt: stamp(value.lastAdvancedAt) }, knowledge: [], events: [], plants: [], discoveries: [] };
    if(!Number.isInteger(s.learning.go))throw Error('教学进度必须是完整页数');
    if(V)s.village=V.clean(value.version>=6?value.village:null,s.activity);
    if (s.lastAdvancedAt > now + DAY) throw new Error('存档时间远晚于当前设备时间，请检查设备时钟');
    const bookValues = list(value.books, 30);
    s.books = BOOKS.map(b => { const v = bookValues.find(v => v.id === b.id); return { id: b.id, readCount: v ? number(v.readCount, 0, 1000000, '阅读次数') : 0, lastReadAt: v && v.lastReadAt !== null ? stamp(v.lastReadAt) : null }; });
    s.fragments = list(value.fragments, LIMITS.fragments).map(f => ({ id: ident(f.id), text: cleanText(f.text, LIMITS.text), createdAt: stamp(f.createdAt),
      tags: cleanTags(f.tags), proposal: cleanProposal(f.proposal), status: allowed(f.status, ['pending', 'deferred', 'making', 'queued', 'made', 'accepted', 'studying']), isDreamSeed: f.isDreamSeed === true,
      ...(f.creationId ? { creationId: ident(f.creationId) } : {}), ...(f.knowledgeId ? { knowledgeId: ident(f.knowledgeId) } : {}), ...(f.plantId ? { plantId: ident(f.plantId) } : {}) }));
    s.creations = list(value.creations, LIMITS.creations).map(c => ({ ...cleanProposal(c), id: ident(c.id), fragmentId: ident(c.fragmentId), createdAt: stamp(c.createdAt) }));
    s.memories = list(value.memories, LIMITS.memories).map(m => ({ id: ident(m.id), key: cleanText(m.key, 100), text: cleanText(m.text, 500), at: stamp(m.at), kind: cleanText(m.kind, 30) }));
    s.events = list(value.events || [], 160).map(e => ({ id: ident(e.id), key: cleanText(e.key, 150), type: cleanText(e.type, 30), text: cleanText(e.text, 1000), at: stamp(e.at), sourceIds: list(e.sourceIds, 8).map(ident) }));
    s.knowledge = list(value.knowledge || [], 250).map(k => ({ id: ident(k.id), key: cleanText(k.key, 100), label: cleanText(k.label, 500), learnedAt: stamp(k.learnedAt), sourceIds: list(k.sourceIds, 8).map(ident), eventId: ident(k.eventId) }));
    s.plants = list(value.plants || [], LIMITS.creations).map(p => ({ id: ident(p.id), creationId: ident(p.creationId), fragmentId: ident(p.fragmentId), plantedAt: stamp(p.plantedAt), lastUpdatedAt: stamp(p.lastUpdatedAt), growth: number(p.growth, 0, 1, '生长'), hydration: number(p.hydration, 0, 1, '水分'), anchorAt: stamp(p.anchorAt === undefined ? p.lastUpdatedAt : p.anchorAt), growthAnchor: number(p.growthAnchor === undefined ? p.growth : p.growthAnchor, 0, 1, '生长'), hydrationAnchor: number(p.hydrationAnchor === undefined ? p.hydration : p.hydrationAnchor, 0, 1, '水分'), bloomed: p.bloomed === true, invitationId: p.invitationId ? ident(p.invitationId) : null, sourceIds: list(p.sourceIds, 8).map(ident) }));
    s.discoveries = list(value.discoveries || [], LIMITS.creations).map(d => ({ id: ident(d.id), kind: allowed(d.kind, ['invitation']), title: cleanText(d.title, 100), text: cleanText(d.text, 1000), createdAt: stamp(d.createdAt), sourceIds: list(d.sourceIds, 8).map(ident), plantId: ident(d.plantId) }));
    const fids = new Set(s.fragments.map(f => f.id)), cids = new Set(s.creations.map(c => c.id));
    if (fids.size !== s.fragments.length || cids.size !== s.creations.length || new Set(s.creations.map(c => c.fragmentId)).size !== s.creations.length) throw new Error('存档中存在重复物品');
    for (const f of s.fragments) if (f.proposal.sourceIds.some(id => !fids.has(id)) || !f.proposal.sourceIds.includes(f.id)) throw new Error('梦种的来历不完整');
    for (const c of s.creations) if (!fids.has(c.fragmentId) || c.sourceIds.some(id => !fids.has(id))) throw new Error('收藏物品的来历不完整');
    for (const a of [s.activity, ...s.queue, ...s.paused]) {
      if (a.kind === 'craft' && !fids.has(a.fragmentId)) throw new Error('制作计划缺少梦种');
      if (a.studyFragmentId && !fids.has(a.studyFragmentId)) throw new Error('研究计划缺少梦种');
    }
    for (const f of s.fragments) if (f.status === 'made' && !s.creations.some(c => c.fragmentId === f.id)) throw new Error('已完成的收藏物品缺失');
    if (new Set(s.knowledge.map(k => k.key)).size !== s.knowledge.length || new Set(s.plants.map(p => p.creationId)).size !== s.plants.length || new Set(s.discoveries.map(d => d.plantId)).size !== s.discoveries.length) throw new Error('成长记录出现重复');
    if(s.village){for(const c of Object.values(s.village.contacts)){if(c.seen.some(id=>!cids.has(id))||c.returned&&!c.borrowed)throw Error('居民的记忆缺少来历');}if(s.village.journey&&s.village.journey.purpose!==s.activity.id)throw Error('路程与当前活动不一致');}
    for (const p of s.plants) {
      if (!cids.has(p.creationId) || !fids.has(p.fragmentId) || !s.knowledge.some(k => k.key === 'seed:' + p.fragmentId)) throw new Error('植物缺少来历或种植知识');
      if (p.bloomed !== (p.growth === 1) || (p.bloomed && !s.discoveries.some(d => d.id === p.invitationId && d.plantId === p.id))) throw new Error('植物成长记录不一致');
    }
    for (const d of s.discoveries) if (!s.plants.some(p => p.id === d.plantId && p.bloomed)) throw new Error('发现缺少已经长大的植物');
    if (s.activity.plantFragmentId && !s.knowledge.some(k => k.key === 'seed:' + s.activity.plantFragmentId)) throw new Error('种植计划尚未掌握知识');
    if (s.activity.knowledgeFragmentId && !s.knowledge.some(k => k.key === 'seed:' + s.activity.knowledgeFragmentId)) throw new Error('制作计划尚未掌握材料和方法');
    if (s.activity.kind === 'craft' && !s.knowledge.some(k => k.key === 'seed:' + s.activity.fragmentId)) throw new Error('制作计划尚未掌握材料和方法');
    const hobbyActivities=[s.activity,...s.paused].filter(a=>H.ids.includes(a.kind));
    if(new Set(hobbyActivities.map(a=>a.kind)).size!==hobbyActivities.length)throw Error('兴趣计划重复进行');
    for(const a of hobbyActivities){const p=s.hobbies.projects[a.kind];if(!p.paid||a.projectStage!==p.stage||a.projectEdition!==p.editions+1)throw Error('兴趣计划与进度不一致');}
    function letterSource(id,source){if(fids.has(id))return true;if(!/^event-\d+$/.test(id)||source?.sourceType!=='life')return false;const text=source.sourceFact??source.sourceText;if(!text||source.sourceAt>s.lastAdvancedAt)return false;const e=s.events.find(e=>e.id===id);return !e||(e.text===text&&e.at===source.sourceAt);}
    for(const w of s.hobbies.works)if(w.sourceIds.some(id=>!letterSource(id,w.letter)))throw Error('兴趣作品缺少生活或梦种来历');
    for(const k of H.ids){const p=s.hobbies.projects[k];if(p.sourceIds.some(id=>!letterSource(id,p.draft)))throw Error('兴趣计划缺少生活或梦种来历');if(p.draft?.sourceId&&!p.sourceIds.includes(p.draft.sourceId))throw Error('明信片草稿与来历不一致');}
    // Sequence cannot be rolled back by a malformed import and collide with existing IDs.
    const ids = [...s.hobbies.works.map(w=>w.id),s.activity.id, ...s.paused.map(a => a.id), ...s.fragments.map(f => f.id), ...s.creations.map(c => c.id), ...s.memories.map(m => m.id), ...s.events.map(v => v.id), ...s.knowledge.map(v => v.id), ...s.plants.map(v => v.id), ...s.discoveries.map(v => v.id)];
    s.serial = Math.max(s.serial, ...ids.filter(Boolean).map(v => Number(v.split('-').pop()) || 0));
    // The saved board remains available, but a closed session is not a live
    // invitation. Resume her bookmarked life from the last saved instant.
    if (s.activity.kind === 'game') resume(s, s.lastAdvancedAt);
    advance(s, now); return s;
  }
  function number(v, min, max, label) { if (!Number.isFinite(v) || v < min || v > max) throw new Error((label || '数值') + '格式不正确'); return v; }
  function stamp(v) { return Math.floor(number(v, 0, 8640000000000000, '时间')); }
  function cleanText(v, max) { if (typeof v !== 'string' || v.length > max || /\u0000/.test(v)) throw new Error('文字内容格式不正确'); return v; }
  function ident(v) { if (typeof v !== 'string' || !/^[a-z]+-\d{1,10}$/.test(v)) throw new Error('编号格式不正确'); return v; }
  function list(v, max) { if (!Array.isArray(v) || v.length > max) throw new Error('存档列表格式不正确'); return v; }
  function allowed(v, values) { if (!values.includes(v)) throw new Error('存档类型不正确'); return v; }
  function cleanTags(v) { return list(v || [], 10).map(t => cleanText(t, 20)); }
  function cleanProposal(p) {
    if (!p || typeof p !== 'object') throw new Error('物品提案缺失');
    if (typeof p.color !== 'string' || !/^#[a-f0-9]{6}$/i.test(p.color)) throw new Error('物品颜色无效');
    return { name: cleanText(p.name, 60), description: cleanText(p.description, 800), kind: allowed(p.kind, ['seed', 'cup', 'charm', 'lantern', 'plant', 'bottle', 'book', 'ornament', 'food']), color: p.color,
      sourceIds: list(p.sourceIds, 5).map(ident), relatedCreationId: p.relatedCreationId ? ident(p.relatedCreationId) : null,
      rule: p.rule === 'user-imported-proposal' ? p.rule : 'local-combination-v1', tags: cleanTags(p.tags), ...(p.thought ? { thought: cleanText(p.thought, 180) } : {}) };
  }
  function cleanActivity(a, queued) {
    if (!a || typeof a !== 'object') throw new Error('生活计划缺失');
    const kind = allowed(a.kind, Object.keys(ACTIVITIES));
    const result = { kind, title: cleanText(a.title, 120), detail: cleanText(a.detail, 800), place: allowed(a.place, ['bed', 'fire', 'desk', 'rug', 'window', 'shelf', 'gardenPath', 'gardenBench','riverFarm','riverJetty','riverShop','forestForage','forestStudio','forestView','forestCamp','forestPond','riverNeighbor','villageCafe','villageBakery','villageLibrary','forestApiary','forestOrchard','forestTea']), durationMs: number(a.durationMs, 1000, 12 * HOUR, '活动时长') };
    if (!queued) {
      result.id = ident(a.id); result.startedAt = stamp(a.startedAt); result.endsAt = stamp(a.endsAt); result.progressBase = number(a.progressBase || 0, 0, 1, '活动进度');
      if (result.endsAt <= result.startedAt || result.endsAt - result.startedAt > result.durationMs + 1) throw new Error('活动时间不合理');
    }
    if(H.ids.includes(kind)&&!a.tentative){result.projectStage=number(a.projectStage,0,2,'兴趣步骤');result.projectEdition=number(a.projectEdition,1,1000000,'兴趣作品');if(!Number.isInteger(result.projectStage)||!Number.isInteger(result.projectEdition))throw Error('兴趣步骤不正确');}
    if(kind==='recipe'&&!a.tentative){result.recipeId=allowed(a.recipeId,Object.keys(K.RECIPES));result.portions=number(a.portions,1,5,'烹饪份数');if(!Number.isInteger(result.portions))throw Error('份数须为整数');}if(a.jobId)result.jobId=allowed(a.jobId,Object.keys(K.JOBS));
    if(a.gardenJob)result.gardenJob={type:allowed(a.gardenJob.type,['plant','water','harvest']),plot:number(a.gardenJob.plot,0,11,'田地'),crop:allowed(a.gardenJob.crop,Object.keys(E.CROPS))};
    if(result.gardenJob&&!Number.isInteger(result.gardenJob.plot))throw Error('田地编号必须是整数');
    if(kind==='fish'&&!a.tentative)result.fishSpecies=allowed(a.fishSpecies,Object.keys(E.FISH));
    if (a.material) result.material=allowed(a.material,['herbs','berries']);
    if (kind === 'read') result.bookId = allowed(a.bookId, BOOKS.map(b => b.id));
    if (kind === 'craft') result.fragmentId = ident(a.fragmentId);
    if (a.studyFragmentId) result.studyFragmentId = ident(a.studyFragmentId);
    if (a.plantFragmentId) result.plantFragmentId = ident(a.plantFragmentId);
    if (a.knowledgeFragmentId) result.knowledgeFragmentId = ident(a.knowledgeFragmentId);
    if (a.energyAtStart !== undefined) result.energyAtStart = number(a.energyAtStart, 0, 100, '精神');
    if (a.tentative === true) result.tentative = true;
    if (a.decision) result.decision = { reason: cleanText(a.decision.reason, 600), reasons: list(a.decision.reasons, 8).map(v => cleanText(v, 300)), candidates: list(a.decision.candidates || [], 40).map(c => ({ kind: cleanText(c.kind, 20), score: number(c.score, 0, 1000), eligible: c.eligible === true, reasons: list(c.reasons || [], 8).map(v => cleanText(v, 300)), reason: cleanText(c.reason || '', 600) })), sourceIds: list(a.decision.sourceIds || [], 8).map(ident) };
    if(a.decision?.kind)result.decision.kind=allowed(a.decision.kind,Object.keys(ACTIVITIES));
    if (a.userInitiated === true) result.userInitiated = true;
    if(a.destination){if(kind!=='walk')throw Error('这种活动不能指定散步位置');const d=a.destination;result.destination={area:allowed(d.area,['inside','village','forest']),x:number(d.x,0,2048,'目的地'),y:number(d.y,0,1440,'目的地')};if(V&&!V.walkable(d.area,d.x,d.y))throw Error('目的地不可行走');}
    return result;
  }
  function cleanBoard(b) {
    if (b === null || b === undefined) return null;
    if (!b || typeof b !== 'object' || b.version !== 1 || b.size !== 15) throw new Error('棋局格式不正确');
    const board = list(b.board, 225).map(v => allowed(v, [0, 1, 2])); if (board.length !== 225) throw new Error('棋盘大小不正确');
    const result = { version: 1, size: 15, board, turn: allowed(b.turn, ['human', 'witch']), winner: allowed(b.winner, [null, 'human', 'witch', 'draw']), lastMove: b.lastMove === null ? null : number(b.lastMove, 0, 224), history: list(b.history || [], 225).map(m => ({ index: number(m.index, 0, 224), player: allowed(m.player, [1, 2]) })), outcomeNotified: b.outcomeNotified === true };
    if (result.history.some(m => !Number.isInteger(m.index)) || (result.lastMove !== null && !Number.isInteger(result.lastMove))) throw new Error('棋局位置不正确');
    return result;
  }
  function exportState(s) { return JSON.stringify({ ...s, exportedAt: Date.now() }, null, 2); }
  return { gardenAction, recordConversation, kitchenAction, create, advance, walkTo, residents, neighborAction, countryAction, setProfile, focusHobby, invite, homeAction, setClockOffset, recordMiniGame, holdGame, currentView, interrupt, resume, addFragment, acceptFragment, deferFragment, applyProposal, waterPlant, inspectCreation, decisionView: (s, now) => scores(s, now === undefined ? s.lastAdvancedAt : now, s.activity.kind), validate, exportState, BOOKS, LIMITS, MINUTE, HOUR };
});
