function gMatch(day,door){
var N=7,TYPES=['🎁','🎄','⛄','🔔','⭐'],TARGET=200,MOVES=30;
var g=[],score=0,moves=MOVES,sel=-1,busy=false,done=false;
var s=hud([['s','очки','0 / 200','ok'],['m','ходы',String(MOVES),'info']]);
var b=board();
var size=fit(N,N,{max:48,gap:3});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat('+N+','+size+'px)';
gr.style.gap='3px';
b.appendChild(gr);
var cells=[];
for(var i=0;i<N*N;i++) (function(i){
var d=mk('div','g-cell');
d.style.cssText='width:'+size+'px;height:'+size+'px;font-size:'+Math.floor(size*.56)+'px';
bind(d,'click',function(){ tap(i); });
gr.appendChild(d); cells.push(d);
})(i);
function fillFresh(){
g=[];
for(var q=0;q<N*N;q++) g.push(0);
for(var y=0;y<N;y++) for(var x=0;x<N;x++){
var t,guard=0;
do{ t=ri(0,TYPES.length-1); guard++; }
while(guard<40&&((x>=2&&g[y*N+x-1]===t&&g[y*N+x-2]===t)||(y>=2&&g[(y-1)*N+x]===t&&g[(y-2)*N+x]===t)));
g[y*N+x]=t;
}
}
function matches(){
var set={},out=[],x,y,run,k;
for(y=0;y<N;y++){
run=1;
for(x=1;x<=N;x++){
var same=x<N&&g[y*N+x]!==null&&g[y*N+x]===g[y*N+x-1];
if(same) run++;
else { if(run>=3) for(k=x-run;k<x;k++) set[y*N+k]=1; run=1; }
}
}
for(x=0;x<N;x++){
run=1;
for(y=1;y<=N;y++){
var s2=y<N&&g[y*N+x]!==null&&g[y*N+x]===g[(y-1)*N+x];
if(s2) run++;
else { if(run>=3) for(k=y-run;k<y;k++) set[k*N+x]=1; run=1; }
}
}
for(var key in set) out.push(parseInt(key,10));
return out;
}
function gravity(){
for(var x=0;x<N;x++){
var col=[],y;
for(y=N-1;y>=0;y--) if(g[y*N+x]!==null) col.push(g[y*N+x]);
for(y=N-1;y>=0;y--){
var v=col[N-1-y];
g[y*N+x]=(v===undefined)?ri(0,TYPES.length-1):v;
}
}
}
function adjacent(a,c){
return Math.abs(a%N-c%N)+Math.abs(Math.floor(a/N)-Math.floor(c/N))===1;
}
function hasMove(){
for(var i=0;i<N*N;i++){
var x=i%N,y=Math.floor(i/N),cand=[];
if(x<N-1) cand.push(i+1);
if(y<N-1) cand.push(i+N);
for(var q=0;q<cand.length;q++){
var j=cand[q],t=g[i];
g[i]=g[j]; g[j]=t;
var ok=matches().length>0;
var t2=g[i]; g[i]=g[j]; g[j]=t2;
if(ok) return true;
}
}
return false;
}
function render(){
cells.forEach(function(c,i){
c.textContent=g[i]===null?'':TYPES[g[i]];
c.style.outline=sel===i?'3px solid #fbbf24':'';
c.style.background='#111827';
c.style.borderColor='#374151';
});
s.set('s',score+' / '+TARGET);
s.set('m',moves);
}
function tap(i){
if(busy||done) return;
if(sel<0){ sel=i; render(); return; }
if(sel===i){ sel=-1; render(); return; }
if(!adjacent(sel,i)){ sel=i; render(); return; }
var a=sel; sel=-1;
var t=g[a]; g[a]=g[i]; g[i]=t;
render();
if(!matches().length){
busy=true;
gameTimeout(function(){
var t2=g[a]; g[a]=g[i]; g[i]=t2;
render(); busy=false; say('Нет линии','warn');
},240);
return;
}
moves--; busy=true; resolve(1);
}
function resolve(chain){
var m=matches();
if(!m.length){
render();
if(!hasMove()){ fillFresh(); render(); }
busy=false;
if(score>=TARGET){
done=true; say('Цель набрана!','ok');
gameTimeout(function(){ finishDay(day,door); },800);
return;
}
if(moves<=0){ done=true; say('Ходы кончились: '+score,'bad'); retryBtn(day,door); }
return;
}
score+=m.length;
m.forEach(function(i){ cells[i].classList.add('pop'); });
s.set('s',score+' / '+TARGET);
say('+'+m.length+(chain>1?' ×'+chain:''),'ok');
gameTimeout(function(){
m.forEach(function(i){ g[i]=null; cells[i].classList.remove('pop'); });
gravity(); render();
cells.forEach(function(c){ c.classList.add('fall'); });
gameTimeout(function(){
cells.forEach(function(c){ c.classList.remove('fall'); });
resolve(chain+1);
},210);
},250);
}
fillFresh();
if(!hasMove()) fillFresh();
render(); say('');
}
/* 4 — картинки */
function drawScene(g,v){
var sky=g.createLinearGradient(0,0,0,300);
if(v===0){ sky.addColorStop(0,'#1b2a5e'); sky.addColorStop(1,'#0b0f19'); }
else if(v===1){ sky.addColorStop(0,'#3b1d5e'); sky.addColorStop(1,'#0b0f19'); }
else { sky.addColorStop(0,'#0f3b46'); sky.addColorStop(1,'#0b0f19'); }
g.fillStyle=sky; g.fillRect(0,0,300,300);
g.fillStyle='#f8fafc';
[[30,40],[80,25],[250,35],[210,70],[120,50],[270,110],[40,120],[180,30],[150,90]].forEach(function(p){
g.beginPath(); g.arc(p[0],p[1],2,0,6.28); g.fill();
});
g.fillStyle='#e2e8f0';
g.beginPath(); g.ellipse(150,300,210,62,0,0,6.28); g.fill();
if(v===0){
g.fillStyle='#fef3c7'; g.beginPath(); g.arc(250,50,22,0,6.28); g.fill();
g.fillStyle='#1b2a5e'; g.beginPath(); g.arc(258,44,20,0,6.28); g.fill();
g.fillStyle='#7c3f12'; g.fillRect(95,225,16,30);
var tri=function(y,w,h,c){
g.fillStyle=c;
g.beginPath(); g.moveTo(103-w,y+h); g.lineTo(103+w,y+h); g.lineTo(103,y); g.closePath(); g.fill();
};
tri(150,55,60,'#14532d'); tri(120,45,55,'#166534'); tri(95,35,50,'#15803d');
g.font='28px sans-serif'; g.textAlign='center'; g.fillText('⭐',103,95);
[['#ef4444',85,180],['#3b82f6',120,165],['#f59e0b',95,140],['#ec4899',110,200]].forEach(function(o){
g.fillStyle=o[0]; g.beginPath(); g.arc(o[1],o[2],5,0,6.28); g.fill();
});
var gift=function(x,y,w,h,c){
g.fillStyle=c; g.fillRect(x,y,w,h);
g.fillStyle='#fbbf24'; g.fillRect(x+w/2-3,y,6,h); g.fillRect(x,y+h/2-3,w,6);
};
gift(180,235,34,30,'#ef4444'); gift(222,240,30,26,'#3b82f6'); gift(200,215,26,22,'#8b5cf6');
g.fillStyle='#f8fafc';
g.beginPath(); g.arc(55,250,18,0,6.28); g.fill();
g.beginPath(); g.arc(55,225,13,0,6.28); g.fill();
g.beginPath(); g.arc(55,205,9,0,6.28); g.fill();
g.fillStyle='#f97316';
g.beginPath(); g.moveTo(55,205); g.lineTo(68,207); g.lineTo(55,209); g.fill();
} else if(v===1){
g.fillStyle='#fef3c7'; g.beginPath(); g.arc(60,55,26,0,6.28); g.fill();
g.fillStyle='#f8fafc';
g.beginPath(); g.arc(150,245,46,0,6.28); g.fill();
g.beginPath(); g.arc(150,185,33,0,6.28); g.fill();
g.beginPath(); g.arc(150,138,24,0,6.28); g.fill();
g.fillStyle='#111827';
g.beginPath(); g.arc(142,132,3.5,0,6.28); g.fill();
g.beginPath(); g.arc(158,132,3.5,0,6.28); g.fill();
g.fillStyle='#f97316';
g.beginPath(); g.moveTo(150,140); g.lineTo(176,145); g.lineTo(150,149); g.fill();
g.fillStyle='#ef4444'; g.fillRect(122,158,56,10);
g.fillStyle='#1f2937'; g.fillRect(126,100,48,14); g.fillRect(134,78,32,24);
g.fillStyle='#111827';
[178,196,214].forEach(function(y){ g.beginPath(); g.arc(150,y,4,0,6.28); g.fill(); });
g.strokeStyle='#7c3f12'; g.lineWidth=5;
g.beginPath(); g.moveTo(120,185); g.lineTo(80,160); g.stroke();
g.beginPath(); g.moveTo(180,185); g.lineTo(220,160); g.stroke();
g.fillStyle='#10b981';
for(var x=10;x<300;x+=26) g.fillRect(x,262,8,34);
g.fillStyle='#15803d'; g.fillRect(0,272,300,6);
} else {
g.fillStyle='#fef3c7'; g.beginPath(); g.arc(245,45,20,0,6.28); g.fill();
g.fillStyle='#7f1d1d'; g.fillRect(70,160,150,100);
g.fillStyle='#57534e'; g.fillRect(180,108,22,40);
g.fillStyle='#78716c'; g.fillRect(177,104,28,8);
g.fillStyle='#991b1b';
g.beginPath(); g.moveTo(58,162); g.lineTo(145,100); g.lineTo(232,162); g.closePath(); g.fill();
g.fillStyle='#f8fafc';
g.beginPath(); g.moveTo(58,162); g.lineTo(145,108); g.lineTo(232,162); g.closePath(); g.fill();
g.fillStyle='#7f1d1d';
g.beginPath(); g.moveTo(70,162); g.lineTo(145,118); g.lineTo(220,162); g.closePath(); g.fill();
g.fillStyle='rgba(226,232,240,.5)';
[[191,92,9],[197,74,12],[189,54,15]].forEach(function(p){
g.beginPath(); g.arc(p[0],p[1],p[2],0,6.28); g.fill();
});
g.fillStyle='#fbbf24'; g.fillRect(100,185,40,38);
g.strokeStyle='#7c3f12'; g.lineWidth=4;
g.beginPath(); g.moveTo(120,185); g.lineTo(120,223); g.moveTo(100,204); g.lineTo(140,204); g.stroke();
g.fillStyle='#fde68a'; g.fillRect(165,185,38,38);
g.strokeStyle='#7c3f12';
g.beginPath(); g.moveTo(184,185); g.lineTo(184,223); g.moveTo(165,204); g.lineTo(203,204); g.stroke();
g.fillStyle='#14532d';
g.beginPath(); g.moveTo(255,262); g.lineTo(285,262); g.lineTo(270,200); g.closePath(); g.fill();
g.fillStyle='#fbbf24'; g.font='18px sans-serif'; g.textAlign='center'; g.fillText('⭐',270,198);
}
}
