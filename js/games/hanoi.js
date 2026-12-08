function gHanoi(day,door){
var COLS=['#ef4444','#3b82f6','#10b981','#f59e0b'];
var LEVELS=[3,4],level=0;
var s=hud([['u','уровень','1 / 2','info'],['m','ходы','0','info']]);
function startLevel(){
clearRound();
var N=LEVELS[level],pegs=[[],[],[]],moves=0,sel=null,done=false,hist=[];
for(var d=N;d>=1;d--) pegs[0].push(d);
s.set('u',(level+1)+' / 2');
s.set('m',0);
var b=board();
var ch=clamp(space(52).h-18,100,165);
var row=mk('div','g-row');
b.appendChild(row);
var nodes=[];
for(var p=0;p<3;p++) (function(p){
var col=mk('div');
var css='flex:1;max-width:112px;height:'+ch+'px;border:2px solid #374151;border-radius:12px;background:#111827;';
css+='display:flex;flex-direction:column-reverse;align-items:center;gap:4px;padding:22px 5px 9px;cursor:pointer;position:relative;transition:.15s';
col.style.cssText=css;
var lab=mk('div','',p===2?'3 ★':String(p+1));
lab.style.cssText='position:absolute;top:5px;left:0;right:0;text-align:center;font-size:.75rem;color:'+(p===2?'#fbbf24':'#94a3b8');
col.appendChild(lab);
bind(col,'click',function(){ tap(p); });
row.appendChild(col);
nodes.push(col);
})(p);
var ctr=mk('div','g-row g-mt');
var undo=btn('Отменить','g-sm ghost'); undo.style.flex='1';
var reset=btn('Заново','g-sm ghost'); reset.style.flex='1';
ctr.appendChild(undo); ctr.appendChild(reset);
b.appendChild(ctr);
bind(undo,'click',function(){
if(!hist.length||done) return;
pegs=hist.pop(); moves--; sel=null;
s.set('m',moves); render();
});
bind(reset,'click',function(){
if(done) return;
pegs=[[],[],[]];
for(var d2=N;d2>=1;d2--) pegs[0].push(d2);
moves=0; sel=null; hist=[];
s.set('m',0); render(); say('');
});
function tap(p){
if(done) return;
if(sel===null){
if(!pegs[p].length){ say('Пусто','warn'); return; }
sel=p; render(); say('');
return;
}
if(sel===p){ sel=null; render(); return; }
var d=pegs[sel][pegs[sel].length-1];
var top=pegs[p][pegs[p].length-1];
if(top&&top<d){ say('Нельзя','bad'); return; }
hist.push(pegs.map(function(a){ return a.slice(); }));
pegs[p].push(pegs[sel].pop());
moves++; sel=null;
s.set('m',moves);
render(); say('');
if(pegs[2].length===N){
done=true; say('Пирамида на месте!','ok');
if(level>=1) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ level++; startLevel(); });
}
}
function render(){
nodes.forEach(function(col,p){
var old=col.querySelectorAll('.disc'),q;
for(q=0;q<old.length;q++) old[q].remove();
pegs[p].forEach(function(d,i){
var e=mk('div','disc');
e.style.cssText='width:'+(30+d*17)+'px;height:22px;border-radius:6px;background:'+COLS[d-1]+';box-shadow:0 2px 8px rgba(0,0,0,.4);transition:.15s';
if(sel===p&&i===pegs[p].length-1){
e.style.transform='translateY(-12px)';
e.style.boxShadow='0 0 14px #fbbf24';
}
col.appendChild(e);
});
var valid=false;
if(sel!==null&&sel!==p){
var d2=pegs[sel][pegs[sel].length-1];
var top=pegs[p][pegs[p].length-1];
valid=!top||top>d2;
}
if(sel===p) col.style.borderColor='#fbbf24';
else if(valid) col.style.borderColor='#10b981';
else col.style.borderColor=p===2?'#6366f1':'#374151';
if(valid) col.style.boxShadow='0 0 0 2px rgba(16,185,129,.3)';
else if(sel===p) col.style.boxShadow='0 0 0 2px rgba(251,191,36,.3)';
else col.style.boxShadow='none';
});
}
render(); say('');
}
startLevel();
}
/* 27 — магический квадрат */
