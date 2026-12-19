'use strict';
const $=id=>document.getElementById(id);
const spiceNames=['岩塩','唐辛子','香草'],spiceIcon=['🧂','🌶️','🌿'];
const floors=['苔むす森','水晶の洞窟','灼熱の厨房'];
// food affinity, base recovery, HP, strike strength, monster silhouette.
const enemies=[
 ['こけゼリー','ぷるぷるの魔物','slime',0,0,27,24,7,'さっぱりゼリー'],
 ['傘茸ポコ','森のうま味茸','mushroom',1,2,32,31,9,'傘茸'],
 ['根菜ボア','土の香りの獣','boar',3,1,36,38,10,'根菜ボア肉'],
 ['森の鍋守り','第1層の主','dragon',0,2,45,62,13,'鍋守りステーキ',true],
 ['水鏡クラブ','結晶をまとう魔物','crab',4,0,35,39,10,'水鏡蟹'],
 ['月茸ミスト','胞子をまとう魔物','mushroom',2,2,37,42,11,'月茸'],
 ['霜火ウィスプ','つめたい炎の精','wisp',4,1,39,46,12,'霜火の実'],
 ['晶角の大蟹','第2層の主','crab',2,0,52,84,16,'晶角蟹',true],
 ['唐火椒ポコ','燃える香辛料の魔物','mushroom',5,1,41,49,13,'唐火椒'],
 ['燻煙ボア','燻製の香りの獣','boar',5,0,44,53,14,'燻煙ボア肉'],
 ['蜜焔ウィスプ','甘い炎を宿す精','wisp',3,2,46,56,15,'蜜焔の実'],
 ['竈竜ガルナ','最後の階層主','dragon',5,1,61,106,19,'竈竜の厚切り肉',true]
].map(([name,desc,type,color,affinity,heal,hp,atk,food,boss=false])=>({name,desc,type,color,affinity,heal,hp,atk,food,boss}));
const recipes=[
 {suffix:'岩塩焼き',name:'岩塩焼き',mp:4,heal:9,note:'回復重視'},
 {suffix:'辛味炒め',name:'辛味炒め',mp:5,heal:0,note:'次の2回の攻撃 +6'},
 {suffix:'香草煮',name:'香草煮',mp:5,heal:-4,note:'食後 MP +4'}
];
const key='ember-pantry-v1';
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function fresh(){return {step:0,hp:60,maxHP:84,mp:14,maxMP:16,stock:[3,2,2],xp:0,level:1,turn:0,enemyHP:enemies[0].hp,phase:'battle',last:null,log:['こけゼリーが現れた！ まずは料理にしても、攻撃してもいい。'],buff:0,kills:0,meals:0,known:[],campChoice:0}}
function loadGame(){try{const v=JSON.parse(localStorage.getItem(key));if(v&&v.step>=0&&v.step<12&&Number.isFinite(v.enemyHP)&&Array.isArray(v.stock)&&v.stock.length===3&&['battle','clear','won','lost'].includes(v.phase)&&Array.isArray(v.known)&&Array.isArray(v.log))return v}catch{}return fresh()}
let G=loadGame(),muted=true,audio=null;
function save(){try{localStorage.setItem(key,JSON.stringify(G))}catch{}}
function enemy(){return enemies[G.step]}
function msg(s){G.log.unshift(s);G.log=G.log.slice(0,3)}
function effect(t,label){artEvent=t;artAt=performance.now();const fx=$('fx');fx.textContent=label;fx.classList.remove('show');void fx.offsetWidth;fx.classList.add('show');tone(t==='cook'?[440,550,660,880]:t==='guard'?[220,440]:[130,85],t==='cook'?'triangle':'square')}
function tone(notes,type){if(muted)return;try{audio??=new AudioContext();audio.resume();notes.forEach((hz,i)=>{const o=audio.createOscillator(),a=audio.createGain(),t=audio.currentTime+i*.11;o.type=type;o.frequency.value=hz;a.gain.setValueAtTime(.035,t);a.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(a);a.connect(audio.destination);o.start(t);o.stop(t+.15)})}catch{}}
function gainXP(amount){G.xp+=amount;const lv=1+Math.floor(G.xp/5);if(lv>G.level){G.level=lv;G.maxHP+=8;G.hp=Math.min(G.maxHP,G.hp+8);G.maxMP+=1;G.mp=Math.min(G.maxMP,G.mp+1);msg('レベル '+lv+'！ 最大HP・MPが増えた。')}}
function intent(){const e=enemy(),p=G.turn%3;return p===1?{label:'大技の予告',dmg:e.atk+4}:p===0?{label:'通常攻撃',dmg:e.atk}:{label:'隙がある',dmg:Math.max(3,e.atk-4)}}
function damage(){return 18+(G.level-1)*3+(G.buff?6:0)}
function retaliate(defend){const it=intent(),d=defend?Math.ceil(it.dmg*.26):it.dmg;G.hp=Math.max(0,G.hp-d);G.turn++;msg(enemy().name+'の'+(it.label==='大技の予告'?'大技':'攻撃')+'！ HP −'+d);if(G.hp===0){G.phase='lost';G.last=null;msg('旅人は倒れた…。')}}
function finish(kind){
 const e=enemy();G.enemyHP=0;
 if(kind==='kill'){G.kills++;G.stock[(G.step+e.affinity)%3]++;G.mp=Math.min(G.maxMP,G.mp+3);gainXP(e.boss?3:2);G.last={kind,title:e.name+'を討伐！',body:'経験値 +'+(e.boss?3:2)+'　MP +3　'+spiceNames[(G.step+e.affinity)%3]+' +1'};msg(G.last.title);effect('attack','討伐！')}

 if(G.step===11){G.phase='won';msg('迷宮を踏破した！');}
 else{G.phase='clear';if(G.step%4===3){G.hp=Math.min(G.maxHP,G.hp+30);G.mp=Math.min(G.maxMP,G.mp+9);G.campChoice=G.stock.indexOf(Math.min(...G.stock));msg('野営で HP +30、MP +9（上限まで）。')}}
 render()
}
function attack(){if(G.phase!=='battle')return;const d=damage();G.enemyHP=Math.max(0,G.enemyHP-d);if(G.buff)G.buff--;msg('旅人の一撃！ '+enemy().name+'に '+d+' ダメージ。');if(!G.enemyHP){finish('kill');return}effect('attack','−'+d);retaliate(false);render()}
function guard(){if(G.phase!=='battle')return;const old=G.mp;G.mp=Math.min(G.maxMP,G.mp+3);msg('防御して集中。MP +'+(G.mp-old));effect('guard','集中');retaliate(true);render()}
function quote(i){const e=enemy(),r=recipes[i],mp=r.mp+(G.enemyHP>e.hp/2?2:0),heal=e.heal+r.heal+(e.affinity===i?10:0);let reason='';if(e.boss&&G.enemyHP>e.hp/2)reason='階層主はHP半分以下で調理';else if(G.stock[i]<=0)reason='調味料がない';else if(G.mp<mp)reason='MP不足';return {mp,heal,reason}}
function cook(i){if(G.phase!=='battle'||quote(i).reason)return;
// Capture the actual price before changing enemy HP.
 const q=quote(i);finishCook(i,q)}
function finishCook(i,q){
 const e=enemy(),before=G.hp;G.stock[i]--;G.mp-=q.mp;G.hp=Math.min(G.maxHP,G.hp+q.heal);
 if(i===1)G.buff=2;if(i===2)G.mp=Math.min(G.maxMP,G.mp+4);
 const healed=G.hp-before;G.meals++;G.enemyHP=0;gainXP(e.boss?2:1);
 const dish=e.food+'の'+recipes[i].suffix;if(!G.known.includes(dish))G.known.push(dish);
 G.last={kind:'cook',recipe:i,title:dish,body:'いただきます！ HP +'+healed+(i===1?'　次の2回の攻撃を強化':i===2?'　MP +4':'')+(e.affinity===i?'　好相性！':'')};
 msg(dish+'を食べた。');effect('cook','いただきます！');
 if(G.step===11){G.phase='won';msg('迷宮を踏破した！')}
 else{G.phase='clear';if(G.step%4===3){G.hp=Math.min(G.maxHP,G.hp+30);G.mp=Math.min(G.maxMP,G.mp+9);G.campChoice=G.stock.indexOf(Math.min(...G.stock));msg('野営で HP +30、MP +9（上限まで）。')}}
 render()
}
function next(){if(G.phase==='lost'||G.phase==='won'){G=fresh();render();return}if(G.phase!=='clear')return;if(G.step%4===3){G.stock[G.campChoice]+=2;msg(spiceNames[G.campChoice]+'を2個補充した。')}G.step++;G.turn=0;G.enemyHP=enemy().hp;G.phase='battle';G.last=null;msg(enemy().name+'が現れた！');render()}
function width(id,n,d){$(id).style.width=clamp(n/d*100,0,100)+'%'}
const recipeBtns=[];
for(let i=0;i<3;i++){const el=document.createElement('button');el.className='recipe';el.id='recipe'+i;el.innerHTML='<img class="dish" alt="" src="'+iconData(i)+'"><span class="desc"><b></b><small></small></span><span class="cost"><span></span><span class="gain"></span></span>';el.onclick=()=>cook(i);$('recipes').append(el);recipeBtns.push(el)}
$('portrait').src=portraitData();
function render(){
 const e=enemy(),live=G.phase==='battle',f=Math.floor(G.step/4);
 $('floorName').textContent=(f+1)+'層　'+floors[f];$('progress').textContent=(G.step+1)+' / 12';
 $('route').innerHTML=enemies.map((e,i)=>'<i class="'+(e.boss?'boss ':'')+(i<G.step||G.phase==='won'||i===G.step&&G.phase==='clear'?'done':i===G.step?'now':'')+'"></i>').join('');
 $('enemyType').textContent=e.desc;$('enemyName').textContent=e.name;$('enemyHP').textContent='HP '+G.enemyHP+' / '+e.hp;width('enemyFill',G.enemyHP,e.hp);
 $('intent').textContent=live?'次の行動 '+intent().label+'　'+intent().dmg+' dmg':G.phase==='lost'?'戦闘不能':'突破！';
 $('sceneCaption').textContent=live?'好相性：'+spiceNames[e.affinity]:G.last?.kind==='cook'?G.last.title:G.phase==='lost'?'冒険はここまで…':'魔物を突破した';
 $('hp').textContent=G.hp+' / '+G.maxHP;$('mp').textContent=G.mp+' / '+G.maxMP;$('level').textContent='Lv.'+G.level+'　EXP '+(G.xp%5)+'/5';width('hpFill',G.hp,G.maxHP);width('mpFill',G.mp,G.maxMP);
 $('buff').textContent=G.buff?'攻撃強化 残り'+G.buff+'回':'料理 '+G.meals+'皿';
 $('inventory').innerHTML=G.stock.map((n,i)=>'<div class="spice"><span class="jar">'+spiceIcon[i]+'</span><div><small>'+spiceNames[i]+'</small><b>×'+n+'</b></div></div>').join('');
 $('turn').textContent=live?'TURN '+(G.turn+1):'';$('atkHint').textContent=damage()+' ダメージ　MP 0';
 $('combat').hidden=!live;$('cooking').hidden=!live;$('result').hidden=live;
 $('cookHint').textContent=e.boss&&G.enemyHP>e.hp/2?'HP半分以下で解禁':G.enemyHP>e.hp/2?'元気な敵：MP +2':'弱った敵：通常MP';
 for(let i=0;i<3;i++){const q=quote(i),btn=recipeBtns[i];btn.disabled=!!q.reason||!live;btn.querySelector('b').textContent=e.food+'の'+recipes[i].name+(i===e.affinity?' ★':'');btn.querySelector('small').textContent=q.reason||spiceNames[i]+' ×1 · '+recipes[i].note;btn.querySelector('.cost span').textContent='MP −'+q.mp;btn.querySelector('.gain').textContent='HP +'+Math.min(G.maxHP-G.hp,q.heal);btn.setAttribute('aria-label',recipes[i].name+' MP '+q.mp+' HP回復 '+Math.min(G.maxHP-G.hp,q.heal)+(q.reason?' '+q.reason:''))}
 if(!live){$('camp').innerHTML='';
  if(G.phase==='lost'){ $('resultTitle').textContent='冒険失敗';$('resultBody').textContent='討伐 '+G.kills+'体 · 料理 '+G.meals+'皿。調味料とMPを使い分け、再挑戦しよう。';$('next').textContent='もう一度挑戦'}
  else if(G.phase==='won'){$('resultTitle').textContent='迷宮踏破！';$('resultBody').textContent='討伐 '+G.kills+'体 · 料理 '+G.meals+'皿 · Lv.'+G.level+'。発見した料理 '+G.known.length+'種。'+(G.last?.kind==='cook'?' 最後の献立：'+G.last.title:'');$('next').textContent='新しい冒険'}
  else{$('resultTitle').textContent=G.last.title;$('resultBody').textContent=G.last.body;$('next').textContent=G.step%4===3?'次の階層へ':'先へ進む';
   if(G.step%4===3){$('resultBody').textContent+='　野営：HP +30・MP +9。補充する調味料を選ぼう。';spiceNames.forEach((name,i)=>{const el=document.createElement('button');el.textContent=spiceIcon[i]+' '+name+' +2';el.setAttribute('aria-pressed',String(G.campChoice===i));el.onclick=()=>{G.campChoice=i;render()};$('camp').append(el)})}
  }
 }
 $('log').replaceChildren(...G.log.map(line=>{let d=document.createElement('div');d.textContent=line;return d}));save()
}
$('attack').onclick=attack;$('guard').onclick=guard;$('next').onclick=next;$('help').onclick=()=>$('guide').showModal();$('closeGuide').onclick=()=>$('guide').close();$('restart').onclick=()=>{if(confirm('現在の冒険をリセットしますか？')){G=fresh();render()}};
$('sound').onclick=()=>{muted=!muted;$('sound').textContent=muted?'♪':'♫';$('sound').setAttribute('aria-pressed',String(!muted));if(!muted)tone([440,550,660],'triangle')};
window.addEventListener('keydown',e=>{if(e.repeat||$('guide').open||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='1')attack();else if(e.key==='2')guard();else if(['3','4','5'].includes(e.key))cook(+e.key-3);else if(e.key==='Enter'&&G.phase!=='battle'&&document.activeElement===document.body)next()});
render();
