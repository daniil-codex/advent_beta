function gFake(day,door){
var CFG=[{n:6,heavy:false,w:.5},{n:6,heavy:true,w:1.5},{n:8,heavy:false,w:.6}];
var CAP=3,round=0;
var s=hud([['r','раунд','1 / 3','info'],['w','весы','0','info'],['t','подделка','легче','warn']]);
function startRound(){
clearRound();
var cfg=CFG[round],fake=ri(0,cfg.n-1);
var L=[],R=[],weighs=0,sel=null,mode='place',marks={},done=false;
s.set('r',(round+1)+' / 3');
s.set('w',0);
s.set('t',cfg.heavy?'тяжелее':'легче');
s.tone('t',cfg.heavy?'bad':'warn');
var b=board();
var sc=mk('div','bs');
var scHtml='<div class="bs-base"></div><div class="bs-pillar"></div><div class="bs-beam"></div>';
scHtml+='<div class="bs-pan l"><div class="cap">0/3</div></div>';
scHtml+='<div class="bs-pan r"><div class="cap">0/3</div></div>';
sc.innerHTML=scHtml;
b.appendChild(sc);
var beam=sc.querySelector('.bs-beam');
var pl=sc.querySelector('.bs-pan.l');
var pr=sc.querySelector('.bs-pan.r');
bind(sc,'click',function(ev){
if(done||mode!=='place'||sel===null) return;
var r=sc.getBoundingClientRect();
var side=(ev.clientX-r.left)<r.width/2?'L':'R';
place(side);
});
var modes=mk('div','g-row g-mt');
b.appendChild(modes);
var mBtns={};
[['place','Кладу'],['mark','Не он'],['accuse','Обвиняю']].forEach(function(m){
var t=chip(m[1]);
t.style.fontSize='.86rem';
bind(t,'click',function(){
if(done) return;
mode=m[0]; sel=null; render(); say('');
});
modes.appendChild(t);
mBtns[m[0]]=t;
});
var pool=mk('div','g-row g-mt');
b.appendChild(pool);
var chips=[];
for(var i=0;i<cfg.n;i++) (function(i){
var ch=chip('<i class="fa-solid fa-gift"></i> '+(i+1));
bind(ch,'click',function(){
if(done) return;
if(mode==='mark'){
if(marks[i]) delete marks[i];
else marks[i]=1;
render();
return;
}
sel=(sel===i)?null:i;
render();
});
chips.push(ch); pool.appendChild(ch);
})(i);
var row=mk('div','g-row g-mt');
var act=btn('Взвесить','g-sm'); act.style.flex='1'; act.disabled=true;
var clr=btn('Сбросить','g-sm ghost'); clr.style.flex='1';
row.appendChild(act); row.appendChild(clr);
b.appendChild(row);
bind(clr,'click',function(){
if(done) return;
L=[]; R=[]; sel=null;
tilt(0); render(); say('');
});
function place(side){
var arr=side==='L'?L:R;
if(arr.length>=CAP){ say('Чаша полна','warn'); return; }
arr.push(sel); sel=null;
render(); say('');
}
bind(act,'click',function(){
if(done) return;
if(mode==='accuse'){
if(sel===null) return;
done=true;
if(sel===fake){
say('Верно!','ok');
if(round>=2) gameTimeout(function(){ finishDay(day,door); },800);
else nextBtn(stage,function(){ round++; startRound(); });
} else {
say('Не он!','bad');
gameTimeout(startRound,1200);
}
return;
}
if(L.length!==CAP||R.length!==CAP) return;
weighs++; s.set('w',weighs);
var wl=0,wr=0;
L.forEach(function(i){ wl+=(i===fake?cfg.w:1); });
R.forEach(function(i){ wr+=(i===fake?cfg.w:1); });
tilt(wl-wr);
if(Math.abs(wl-wr)<.01) say('Равновесие — подделка вне весов','warn');
else if(cfg.heavy) say(wl>wr?'Левая тяжелее':'Правая тяжелее','bad');
else say(wl<wr?'Левая легче':'Правая легче','ok');
});
function tilt(diff){
var k=clamp(diff*6,-12,12);
beam.style.transform='translateX(-50%) rotate('+(-k)+'deg)';
pl.style.top=(48+k*1.2)+'px';
pr.style.top=(48-k*1.2)+'px';
}
function render(){
var old=pl.querySelectorAll('.bs-gift'),q;
for(q=0;q<old.length;q++) old[q].remove();
old=pr.querySelectorAll('.bs-gift');
for(q=0;q<old.length;q++) old[q].remove();
L.forEach(function(i){
pl.appendChild(mk('div','bs-gift','<i class="fa-solid fa-gift"></i>'+(i+1)));
});
R.forEach(function(i){
pr.appendChild(mk('div','bs-gift','<i class="fa-solid fa-gift"></i>'+(i+1)));
});
pl.querySelector('.cap').textContent=L.length+'/3';
pr.querySelector('.cap').textContent=R.length+'/3';
pl.classList.toggle('hot',mode==='place'&&sel!==null&&L.length<CAP);
pr.classList.toggle('hot',mode==='place'&&sel!==null&&R.length<CAP);
chips.forEach(function(c,i){
var onPan=L.indexOf(i)>=0||R.indexOf(i)>=0;
c.style.display=onPan?'none':'';
c.classList.toggle('sel',sel===i);
c.classList.toggle('cleared',!!marks[i]);
});
Object.keys(mBtns).forEach(function(k){ mBtns[k].classList.toggle('sel',mode===k); });
act.textContent=mode==='accuse'?'Обвинить':'Взвесить';
if(mode==='accuse') act.disabled=(sel===null);
else act.disabled=!(L.length===CAP&&R.length===CAP);
if(!L.length&&!R.length) tilt(0);
}
render(); say('');
}
startRound();
}
/* 11 — узоры */
