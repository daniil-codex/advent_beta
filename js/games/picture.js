function gPicture(day,door){
var SIZE=300, variant=0;
var s=hud([['p','картинка','1 / 3','info'],['s','мены','0','info']]);
function startRound(){
clearRound();
s.set('p',(variant+1)+' / 3');
var off=document.createElement('canvas');
off.width=SIZE; off.height=SIZE;
drawScene(off.getContext('2d'),variant);
var order=[0,1,2,3,4,5,6,7,8],guard=0;
do{ order=shuffle(order); guard++; }
while(order.every(function(v,i){ return v===i; })&&guard<30);
var sel=-1,swaps=0;
var b=board();
var T=fit(3,3,{max:104,reserve:112,gap:3});
var ref=document.createElement('canvas');
ref.width=SIZE; ref.height=SIZE;
ref.style.cssText='width:98px;height:98px;border-radius:11px;border:2px solid #4b5563;display:block;margin:0 auto 8px;box-shadow:0 4px 14px rgba(0,0,0,.45)';
ref.getContext('2d').drawImage(off,0,0);
b.appendChild(ref);
var gr=mk('div');
gr.style.cssText='display:grid;grid-template-columns:repeat(3,'+T+'px);gap:3px;justify-content:center';
b.appendChild(gr);
var tiles=[];
for(var i=0;i<9;i++) (function(i){
var cv=document.createElement('canvas');
cv.width=100; cv.height=100;
cv.style.cssText='width:'+T+'px;height:'+T+'px;border-radius:5px;cursor:pointer';
bind(cv,'click',function(){ tap(i); });
gr.appendChild(cv); tiles.push(cv);
})(i);
function draw(){
for(var i=0;i<9;i++){
var p=order[i],g=tiles[i].getContext('2d');
g.clearRect(0,0,100,100);
g.drawImage(off,(p%3)*100,Math.floor(p/3)*100,100,100,0,0,100,100);
tiles[i].style.outline=sel===i?'3px solid #fbbf24':'1px solid #374151';
}
}
function tap(i){
if(sel<0) sel=i;
else if(sel===i) sel=-1;
else {
var t=order[sel]; order[sel]=order[i]; order[i]=t;
swaps++; s.set('s',swaps); sel=-1;
if(order.every(function(v,k){ return v===k; })){
draw(); say('Собрано!','ok');
if(variant>=2) gameTimeout(function(){ finishDay(day,door); },800);
else nextBtn(stage,function(){ variant++; startRound(); });
return;
}
}
draw();
}
draw(); say('');
}
startRound();
}
/* 5 и 29 — сейф */
var SAFE_COLORS=['#ef4444','#3b82f6','#10b981','#fbbf24','#8b5cf6','#ec4899'];
function safeGame(day,door,configs){
var round=0;
var s=hud([['r','раунд','1 / '+configs.length,'info'],['t','попытка','1','warn']]);
function startRound(){
clearRound();
var cfg=configs[round];
var COLORS=SAFE_COLORS.slice(0,cfg.colors), LEN=cfg.len, TRIES=cfg.tries;
var code=[];
for(var q=0;q<LEN;q++) code.push(ri(0,COLORS.length-1));
var row=0,cur=[],finished=false;
s.set('r',(round+1)+' / '+configs.length);
s.set('t','1 / '+TRIES);
var b=board();
var m=space(104);
var lamp=clamp(Math.floor((m.h-TRIES*15-6*(TRIES-1))/TRIES),20,36);
lamp=Math.min(lamp,Math.floor((m.w-8*(LEN-1))/LEN));
var rows=mk('div');
rows.style.cssText='display:flex;flex-direction:column;gap:6px';
b.appendChild(rows);
var rn=[];
for(var t=0;t<TRIES;t++){
var r=mk('div');
r.style.cssText='display:flex;gap:8px;justify-content:center;opacity:.3';
var lamps=[],marks=[];
for(var i=0;i<LEN;i++){
var w=mk('div');
w.style.cssText='display:flex;flex-direction:column;align-items:center;gap:1px';
var d=mk('div');
d.style.cssText='width:'+lamp+'px;height:'+lamp+'px;border-radius:9px;border:1px solid #374151;background:#111827;transition:.2s';
var mm=mk('div','','');
mm.style.cssText='height:14px;font-size:.82rem;font-weight:bold;line-height:14px';
w.appendChild(d); w.appendChild(mm);
r.appendChild(w);
lamps.push(d); marks.push(mm);
}
rows.appendChild(r);
rn.push({r:r,lamps:lamps,marks:marks});
}
rn[0].r.style.opacity='1';
var pal=mk('div','g-row g-mt');
b.appendChild(pal);
var go=btn('Проверить','warm');
go.disabled=true;
var palKeys=[];
COLORS.forEach(function(c,k){
var p=chip('');
p.style.cssText='width:40px;height:38px;padding:0;border-radius:10px;background:'+c;
bind(p,'click',function(){
if(finished||row>=TRIES||cur.length>=LEN) return;
cur.push(k);
rn[row].lamps[cur.length-1].style.background=c;
go.disabled=cur.length!==LEN;
});
pal.appendChild(p); palKeys.push(p);
});
var del=chip('⌫');
del.style.cssText='width:40px;height:38px;padding:0;font-size:1.1rem';
bind(del,'click',function(){
if(finished||!cur.length) return;
cur.pop();
rn[row].lamps[cur.length].style.background='#111827';
go.disabled=true;
});
pal.appendChild(del); palKeys.push(del);
b.appendChild(go);
function lockPalette(){ palKeys.forEach(function(t){ t.disabled=true; }); }
bind(go,'click',function(){
if(finished) return;
var marks=[],rest={},i;
for(i=0;i<LEN;i++) marks.push('absent');
for(i=0;i<LEN;i++){
if(cur[i]===code[i]) marks[i]='exact';
else rest[code[i]]=(rest[code[i]]||0)+1;
}
for(i=0;i<LEN;i++) if(marks[i]!=='exact'){
var c=cur[i];
if(rest[c]>0){ marks[i]='near'; rest[c]--; }
}
marks.forEach(function(mm,i){
var col;
if(mm==='exact') col='#10b981';
else if(mm==='near') col='#fbbf24';
else col='#475569';
rn[row].lamps[i].style.border='3px solid '+col;
if(mm==='exact') rn[row].marks[i].innerHTML='<i class="fa-solid fa-check" style="font-size:0.9rem"></i>';
else if(mm==='near') rn[row].marks[i].innerHTML='<i class="fa-solid fa-right-left" style="font-size:0.9rem"></i>';
else rn[row].marks[i].innerHTML='<i class="fa-solid fa-xmark" style="font-size:0.9rem"></i>';
rn[row].marks[i].style.color=col;
});
var ex=marks.filter(function(x){ return x==='exact'; }).length;
if(ex===LEN){
finished=true;
go.style.display='none';
lockPalette();
say('Открыто!','ok');
if(round>=configs.length-1) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ round++; startRound(); });
return;
}
row++; cur=[]; go.disabled=true;
if(row>=TRIES){
finished=true;
go.style.display='none';
lockPalette();
var rev=mk('div','g-msg warn','');
code.forEach(function(k){
var d=mk('span');
d.style.cssText='display:inline-block;width:18px;height:18px;border-radius:5px;background:'+COLORS[k]+';margin:0 2px;vertical-align:middle';
rev.appendChild(d);
});
stage.appendChild(rev);
say('Попытки кончились','bad');
retryBtn(day,door);
return;
}
rn[row].r.style.opacity='1';
s.set('t',(row+1)+' / '+TRIES);
say('');
});
say('');
}
startRound();
}
