function gMerge(day,door){
var N=4,g=[],moves=0,done=false,hist=null;
for(var q=0;q<16;q++) g.push(0);
var s=hud([['m','ходы','0','info'],['t','цель','128','warn']]);
var b=board();
var size=fit(4,4,{max:68,reserve:110});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat(4,'+size+'px)';
b.appendChild(gr);
var cells=[];
for(var i=0;i<16;i++){
var d=mk('div','g-cell flat');
d.style.cssText='width:'+size+'px;height:'+size+'px;font-weight:bold;font-size:'+Math.floor(size*.34)+'px';
gr.appendChild(d); cells.push(d);
}
dpad(b,move);
var undo=btn('Отменить ход','ghost');
b.appendChild(undo);
bind(undo,'click',function(){
if(!hist||done) return;
g=hist.slice(); hist=null; moves--;
render();
});
function add(){
var f=[];
g.forEach(function(v,i){ if(!v) f.push(i); });
if(f.length) g[pick(f)]=Math.random()<.9?2:4;
}
function slide(a,dx,dy){
var ch=false;
for(var k=0;k<N;k++){
var idx=[],j;
for(j=0;j<N;j++){
var x=dx!==0?(dx>0?N-1-j:j):k;
var y=dy!==0?(dy>0?N-1-j:j):k;
idx.push(y*N+x);
}
var v=idx.map(function(i){ return a[i]; }).filter(Boolean),out=[];
for(var i2=0;i2<v.length;i2++){
if(v[i2]===v[i2+1]){ out.push(v[i2]*2); i2++; }
else out.push(v[i2]);
}
while(out.length<N) out.push(0);
idx.forEach(function(i,t){ if(a[i]!==out[t]) ch=true; a[i]=out[t]; });
}
return ch;
}
function render(){
var tc={2:'#1f2937',4:'#374151',8:'#1d4ed8',16:'#0284c7',32:'#0891b2',64:'#059669',128:'#10b981',256:'#f59e0b'};
g.forEach(function(v,i){
var d=cells[i];
d.textContent=v||'';
d.style.background=v?(tc[v]||'#ec4899'):'#111827';
d.style.color=v>=64?'#052e21':'#f8fafc';
});
s.set('m',moves);
}
function move(dx,dy){
if(done) return;
var before=g.slice();
if(!slide(g,dx,dy)) return;
hist=before; moves++; add(); render();
if(g.indexOf(128)>=0){
done=true; say('128!','ok');
gameTimeout(function(){ finishDay(day,door); },700);
return;
}
var can=[[1,0],[-1,0],[0,1],[0,-1]].some(function(d){ return slide(g.slice(),d[0],d[1]); });
if(!can){ say('Ходов нет','bad'); retryBtn(day,door); }
}
arrowKeys(move);
var sx=0,sy=0;
bind(gr,'touchstart',function(e){ sx=e.touches[0].clientX; sy=e.touches[0].clientY; },{passive:true});
bind(gr,'touchend',function(e){
var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
if(Math.hypot(dx,dy)<24) return;
if(Math.abs(dx)>Math.abs(dy)) move(dx>0?1:-1,0);
else move(0,dy>0?1:-1);
},{passive:true});
add(); add(); render(); say('');
}
/* 16 — слово */
