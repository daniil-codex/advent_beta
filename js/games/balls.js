function gBalls(day,door){
var ALL=['#ef4444','#3b82f6','#10b981','#fbbf24','#8b5cf6'];
var CAP=4,LEVELS=[3,4,5],level=0;
var s=hud([['u','уровень','1 / 3','info'],['d','готово','0','ok']]);
function startLevel(){
clearRound();
var nCol=LEVELS[level],COL=ALL.slice(0,nCol),nTubes=nCol+2;
var tubes,sel=-1,hist=[],done=false,fresh=[];
function deal(){
var pool=[],i,k;
for(i=0;i<nCol;i++) for(k=0;k<CAP;k++) pool.push(i);
var sh=shuffle(pool);
tubes=[];
for(var t=0;t<nCol;t++) tubes.push(sh.slice(t*CAP,t*CAP+CAP));
tubes.push([]); tubes.push([]);
sel=-1; hist=[]; fresh=[];
}
deal();
s.set('u',(level+1)+' / 3');
var b=board();
var tw=Math.min(48,Math.floor((space().w-7*(nTubes-1))/nTubes));
var th=clamp(space(52).h-22,90,155);
var row=mk('div','g-row');
row.style.alignItems='flex-end';
row.style.gap='7px';
b.appendChild(row);
var nodes=[];
for(var i=0;i<nTubes;i++) (function(i){
var t=mk('div','tube');
t.style.width=tw+'px';
t.style.height=th+'px';
bind(t,'click',function(){ tap(i); });
row.appendChild(t); nodes.push(t);
})(i);
var ctr=mk('div','g-row g-mt');
var undo=btn('Отменить','g-sm ghost'); undo.style.flex='1';
var re=btn('Заново','g-sm ghost'); re.style.flex='1';
ctr.appendChild(undo); ctr.appendChild(re);
b.appendChild(ctr);
bind(undo,'click',function(){
if(done||!hist.length) return;
tubes=hist.pop(); sel=-1; fresh=[];
render(); say('');
});
bind(re,'click',function(){ if(done) return; deal(); render(); say(''); });
function uniform(t){
return t.length===CAP&&t.every(function(c){ return c===t[0]; });
}
function tap(i){
if(done) return;
if(sel<0){
if(!tubes[i].length){ say('Пусто','warn'); return; }
sel=i; fresh=[]; render();
return;
}
if(sel===i){ sel=-1; fresh=[]; render(); return; }
var src=tubes[sel],dst=tubes[i];
if(dst.length>=CAP){ say('Нет места','warn'); sel=i; fresh=[]; render(); return; }
var col=src[src.length-1];
if(dst.length&&dst[dst.length-1]!==col){ say('Другой цвет','warn'); sel=-1; fresh=[]; render(); return; }
var run=0;
for(var k=src.length-1;k>=0&&src[k]===col;k--) run++;
var take=Math.min(run,CAP-dst.length);
hist.push(tubes.map(function(t){ return t.slice(); }));
var base=dst.length;
for(var q=0;q<take;q++) dst.push(src.pop());
fresh=[];
for(var z=base;z<dst.length;z++) fresh.push(i+':'+z);
sel=-1; render(); say('');
if(tubes.filter(uniform).length===nCol){
done=true; say('Разложено!','ok');
if(level>=2) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ level++; startLevel(); });
}
}
function render(){
var bs=Math.min(33,tw-11);
nodes.forEach(function(n,i){
n.innerHTML='';
tubes[i].forEach(function(c,k){
var isFresh=fresh.indexOf(i+':'+k)>=0;
var q=mk('div','ball'+(isFresh?' fresh':''));
q.style.cssText='width:'+bs+'px;height:'+bs+'px;background:'+COL[c];
n.appendChild(q);
});
n.classList.toggle('sel',sel===i);
n.classList.toggle('done',uniform(tubes[i]));
});
s.set('d',tubes.filter(uniform).length+' / '+nCol);
}
render(); say('');
}
startLevel();
}
/* 18 — филворд */
