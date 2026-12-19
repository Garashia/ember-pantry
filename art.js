'use strict';
const scene=document.querySelector('#scene'),g=scene.getContext('2d');g.imageSmoothingEnabled=false;
const palettes=[['#1b302a','#3a5040','#6b7150','#acc583'],['#292c3e','#49465e','#746779','#a9a7ca'],['#382722','#614033','#975941','#e79a5e']];
function random(seed){return()=>{seed=(seed*16807)%2147483647;return seed/2147483647}}
function poly(c,fill,pts){c.fillStyle=fill;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
function ellipse(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
function sprite(c,type,x,y,s=1,pal=0,phase=0){
 c.save();c.translate(Math.round(x),Math.round(y));c.scale(s,s);
 const R=(x,y,w,h,col)=>rect(c,x,y,w,h,col),P=(col,...pts)=>poly(c,col,pts),E=(x,y,w,h,col)=>ellipse(c,x,y,w,h,col);
 const ink='#212426',shadow='#141e20',cols=['#80b678','#b78755','#b5a4d3','#d69855','#6eaeb2','#d36e50'];
 const body=cols[pal%cols.length], light=['#c5df9e','#efcb80','#e0c6ec','#f1c582','#b0e4d9','#f6b17a'][pal%6];
 if(type==='hero'){
  P('#39261f',[-22,44],[-29,-1],[-19,-22],[13,-22],[24,31],[31,45]);P('#b86c41',[-20,43],[-23,2],[-15,-15],[8,-12],[17,38]);
  R(-13,30,9,18,'#181e23');R(4,30,9,18,'#181e23');R(-17,43,13,6,'#8c6b4b');R(4,43,15,6,'#8c6b4b');
  P('#263e43',[-21,-12],[17,-12],[20,28],[-17,32]);R(-15,4,27,25,'#52716c');R(-13,23,31,6,'#603f29');R(2,22,9,7,'#deaa60');
  R(-14,-31,27,24,'#c59061');R(-14,-28,5,15,'#e8b980');R(3,-24,4,5,ink);R(10,-24,3,5,ink);
  P('#68402e',[-23,-32],[-17,-45],[8,-47],[20,-34],[19,-27],[-21,-27]);P('#ba7744',[-21,-34],[-11,-44],[7,-43],[15,-36]);R(-25,-32,48,5,'#d19c60');
  P('#a76642',[-19,-12],[15,-12],[21,-4],[12,0],[-20,-4]);R(16,-2,10,12,'#d7a36d');R(25,2,6,8,'#654a32');
  P('#2c2927',[29,11],[38,9],[39,14],[32,16]);E(47,11,15,8,'#161b1b');E(47,8,14,6,'#91988a');E(47,8,11,4,'#394340');
  R(-22,1,7,16,'#ae744a');R(-25,7,6,13,'#dcad7d');
 }else if(type==='slime'){
  P(ink,[-39,35],[-44,15],[-36,-7],[-17,-25],[3,-30],[28,-16],[42,6],[44,29],[33,40],[-32,40]);
  P(body,[-38,31],[-39,13],[-30,-5],[-15,-20],[3,-24],[24,-12],[36,8],[39,29],[27,35],[-28,35]);
  P(light,[-29,9],[-22,-9],[-7,-17],[9,-16],[18,-8],[1,-7],[-10,7]);R(-16,10,8,10,ink);R(10,10,8,10,ink);R(-14,11,3,3,'#fff2bf');R(12,11,3,3,'#fff2bf');R(-5,26,12,3,'#415b43');
 }else if(type==='mushroom'){
  P(ink,[-18,-4],[-25,29],[-17,43],[16,43],[24,29],[18,-4]);P('#e9cda0',[-14,-4],[-18,28],[-10,39],[13,39],[18,26],[13,-4]);R(-10,9,6,8,ink);R(8,9,6,8,ink);R(-3,24,8,3,'#a76e59');
  P(ink,[-46,-5],[-36,-29],[-20,-42],[12,-43],[34,-32],[47,-6],[40,7],[-36,7]);P(body,[-41,-6],[-32,-27],[-17,-38],[11,-39],[29,-29],[42,-7],[36,1],[-34,1]);
  E(-20,-23,10,6,light);E(9,-29,7,5,light);E(27,-12,6,4,light);R(-22,37,10,7,'#a47f5d');R(12,37,11,7,'#a47f5d');
 }else if(type==='boar'){
  P(ink,[-49,19],[-45,-17],[-28,-35],[12,-37],[32,-21],[49,-10],[51,22],[39,31],[-27,32]);P(body,[-43,16],[-38,-14],[-24,-30],[10,-32],[27,-15],[45,-7],[44,20],[32,26],[-29,26]);
  P(light,[-36,-12],[-26,-26],[-8,-28],[-17,-14]);P('#e1b885',[19,-20],[26,-39],[36,-21]);R(27,-5,7,8,ink);R(38,8,13,15,'#ab795e');R(44,11,4,5,ink);P('#f8e5b5',[37,23],[34,4],[43,23]);
  for(const z of [-31,-11,19,35]){R(z,25,9,17,ink);R(z,26,8,10,body)}R(-49,-2,6,15,light)
 }else if(type==='crab'){
  P(ink,[-43,21],[-38,-3],[-24,-19],[19,-19],[39,-1],[45,27],[22,40],[-19,40]);P(body,[-37,19],[-33,0],[-21,-15],[17,-15],[34,1],[39,24],[18,34],[-17,34]);P(light,[-27,1],[-18,-11],[12,-11],[19,-5],[-7,4]);for(const z of [-1,1]){R(z*17-3,-27,6,15,ink);R(z*17-5,-29,10,9,light);R(z*17-2,-28,4,5,ink);for(let i=0;i<3;i++)P(body,[z*(27+i*4),17+i*4],[z*(43+i*6),24+i*5],[z*(51+i*6),40+i*3],[z*(43+i*4),41+i*4]);P(ink,[z*31,15],[z*45,-15],[z*66,-23],[z*71,-6],[z*57,1],[z*65,10],[z*52,19]);P(light,[z*35,12],[z*47,-12],[z*64,-19],[z*65,-8],[z*51,-1],[z*59,9],[z*51,14])}
 }else if(type==='wisp'){
  P(ink,[-42,20],[-33,-7],[-13,-29],[-9,-54],[8,-31],[26,-47],[23,-19],[44,9],[37,33],[13,41],[-19,39]);P(body,[-35,19],[-27,-3],[-9,-24],[-7,-41],[7,-24],[21,-35],[18,-13],[36,9],[31,29],[10,35],[-18,33]);P(light,[-22,13],[-13,-8],[-2,-17],[8,1],[20,-9],[26,13],[16,23],[-12,23]);R(-13,6,6,9,ink);R(9,6,6,9,ink);R(-3,24,9,3,ink);
 }else{
  P(ink,[-53,26],[-44,-8],[-26,-23],[-20,-49],[4,-43],[20,-63],[36,-37],[53,-24],[52,1],[35,12],[49,29],[28,42],[-36,42]);P(body,[-45,24],[-38,-6],[-21,-19],[-15,-42],[5,-36],[20,-54],[31,-31],[46,-22],[45,-3],[28,8],[42,26],[23,35],[-31,36]);P(light,[-31,-5],[-18,-18],[-9,-32],[7,-28],[22,-45],[30,-25],[40,-19],[22,-15],[10,4]);P('#57443c',[18,-12],[39,-16],[45,-9],[33,1],[18,0]);R(23,-18,8,7,ink);R(25,-17,3,3,'#ffe8a1');P('#f4dfad',[30,0],[39,2],[34,13]);P(body,[-36,11],[-59,-23],[-69,-13],[-61,10],[-44,30]);P(light,[-59,-19],[-64,-12],[-57,3],[-43,21]);R(-29,29,13,15,ink);R(16,29,14,15,ink)
 }
 c.restore()
}
const bg=document.createElement('canvas');bg.width=480;bg.height=260;const b=bg.getContext('2d');
function background(f){
 const [dark,mid,stone,moss]=palettes[f],r=random(31+f*48);
 rect(b,0,0,480,260,dark);
 const grad=b.createLinearGradient(0,0,0,260);grad.addColorStop(0,'#141d21');grad.addColorStop(.66,mid);grad.addColorStop(1,dark);rect(b,0,0,480,260,grad);
 for(let i=0;i<20;i++){const x=i*27,y=30+r()*45;poly(b,'#202926',[[x-19,0],[x+9,0],[x+23,y],[x+10,133],[x-12,132]])}
 for(let y=72;y<165;y+=17){for(let x=-22;x<500;x+=37){const off=(Math.floor(y/17)%2)*18;rect(b,x+off,y,34,15,r()<.4?dark:mid);rect(b,x+off,y,34,1,'#968a681e')}}
 // Recessed archway and navigation marker.
 poly(b,'#1a2221',[[200,153],[200,89],[213,67],[234,57],[255,67],[270,89],[270,153]]);
 poly(b,stone,[[191,157],[191,88],[207,66],[234,48],[263,66],[279,88],[279,157],[271,157],[271,90],[254,72],[234,60],[213,72],[200,90],[200,157]]);
 for(let i=0;i<130;i++){let x=r()*480,y=155+r()*105;rect(b,x,y,7+r()*24,2+r()*4,r()<.45?mid:dark)}
 for(let y=157;y<260;y+=12+Math.floor((y-150)/15)){rect(b,0,y,480,1,'#161f20aa');for(let x=0;x<480;x+=45)rect(b,x+(y%7)*4,y,1,12,'#10181555')}
 for(let i=0;i<70;i++){let x=r()*480,y=161+r()*95;if(x>65&&x<420&&r()<.8)continue;rect(b,x,y,5,3,moss);rect(b,x-2,y-4,3,5,stone)}
 for(const x of [39,176,437]){rect(b,x-4,96,8,31,'#28251d');rect(b,x-9,93,18,7,'#957042');ellipse(b,x,84,29,32,'#e79c4e19');poly(b,'#d86d31',[[x-8,94],[x-11,82],[x,61],[x+9,76],[x+8,94]]);poly(b,'#ffd986',[[x-4,92],[x-4,81],[x+2,72],[x+5,82],[x+4,92]])}
 if(f===0)for(let i=0;i<8;i++){let x=20+i*65;rect(b,x,156,3,9,moss);rect(b,x-5,154,11,4,'#8f8257')}
 if(f===1)for(let i=0;i<8;i++){let x=20+i*65;poly(b,'#9db6be',[[x,156],[x-8,135],[x+2,121],[x+11,143],[x+8,156]]);poly(b,'#6a7d9a',[[x,156],[x+2,121],[x+11,143],[x+8,156]])}
 if(f===2)for(let i=0;i<15;i++){rect(b,i*34,153,23,2,'#ed7b39');rect(b,i*34+2,155,15,1,'#cc6336')}
}
function meal(c,i,x,y,scale=1){
 c.save();c.translate(x,y);c.scale(scale,scale);
 ellipse(c,0,6,32,12,'#151c20');ellipse(c,0,2,32,12,'#a1a39a');ellipse(c,0,1,27,9,'#d1baa0');ellipse(c,0,1,22,7,['#aa6f3b','#b74f36','#72915c'][i]);
 for(let k=0;k<6;k++){let xx=-17+(k%3)*15,yy=-6+Math.floor(k/3)*9;rect(c,xx,yy,13,7,['#b57740','#cd6940','#c2a875'][i]);rect(c,xx+1,yy,11,2,'#f0cd83');if(i===0)rect(c,xx+4,yy,2,7,'#754a2d');else rect(c,xx+2,yy+3,5,2,i===1?'#af3226':'#567a47')}
 c.restore()
}
function iconData(i){let c=document.createElement('canvas');c.width=74;c.height=44;meal(c.getContext('2d'),i,37,24,1);return c.toDataURL()}
function portraitData(){let c=document.createElement('canvas');c.width=c.height=72;sprite(c.getContext('2d'),'hero',35,64,1.35);return c.toDataURL()}
let artFloor=-1,artEvent='',artAt=0;
function paint(now){
 if(typeof G==='undefined')return requestAnimationFrame(paint);
 let f=Math.min(2,Math.floor(G.step/4));if(f!==artFloor){background(f);artFloor=f}
 g.drawImage(bg,0,0);const t=now/1000,anim=Math.min(1,(now-artAt)/500),bob=Math.round(Math.sin(t*3)*1.7);
 for(let i=0;i<20;i++){let x=(i*119+Math.sin(t+i)*7)%480,y=70+((i*43-t*8)%140+140)%140;rect(g,x,y,1+(i%2),1,i%3?'#e3a75777':'#f7d59caa')}
 ellipse(g,109,213,45,9,'#101816aa');ellipse(g,327,213,67,11,'#101816aa');
 sprite(g,'hero',109+(artEvent==='attack'?Math.sin(anim*Math.PI)*21:0),162+bob,1.03);
 if(G.phase==='battle'){
 const e=enemy();sprite(g,e.type,327+(artEvent==='hit'?Math.sin(anim*22)*7*(1-anim):0),163-bob,e.boss?1.37:1.10,e.color);
 if(artEvent==='attack'&&anim<1){poly(g,'#ffe3a1',[[247,129],[348,104],[324,135],[360,148],[252,153]]);rect(g,267,139,64,3,'#fff7d9')}
 if(artEvent==='guard'&&anim<1){ellipse(g,109,159,39,48,'#8adae027')}
 }else if(G.last&&G.last.kind==='cook'){
 meal(g,G.last.recipe,327,180,1.7);for(let i=0;i<5;i++){let y=152-((t*18+i*13)%51);rect(g,308+i*8+Math.sin(y/7)*3,y,3,7,'#faf1d870')}
 }else if(G.phase==='lost'){rect(g,0,0,480,260,'#25141475')}
 requestAnimationFrame(paint)
}
requestAnimationFrame(paint);
