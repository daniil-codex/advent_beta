function gTetris(day,door){
var W=10,H=16,TARGET=8;
var SHAPES=[
{m:[[1,1,1,1]],c:'#38bdf8'},
{m:[[1,1],[1,1]],c:'#fbbf24'},
{m:[[0,1,0],[1,1,1]],c:'#8b5cf6'},
{m:[[0,1,1],[1,1,0]],c:'#10b981'},
{m:[[1,1,0],[0,1,1]],c:'#ef4444'},
{m:[[1,0,0],[1,1,1]],c:'#3b82f6'},
{m:[[0,0,1],[1,1,1]],c:'#f59e0b'}
];
var grid=[],cur=null,lines=0,dead=false,won=false,tickMs=620,timer=null;
for(var q=0;q<W*H;q++) grid.push(null);
var s=hud([['l','линии','0 / 8','ok']]);
var b=board();
var cs=fit(W,H,{max:26,gap:2,reserve:56});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat('+W+','+cs+'px)';
gr.style.gap='2px';
b.appendChild(gr);
var cells=[];
for(var i=0;i<W*H;i++){
var d=mk('div','tet-cell');
d.style.cssText='width:'+cs+'px;height:'+cs+'px';
gr.appendChild(d); cells.push(d);
}
var pad=mk('div','g-row g-mt');
b.appendChild(pad);
function mkB(t,fn){
var e=btn(t,'g-sm ghost');
e.style.cssText='width:50px;height:44px;padding:0;margin:0;font-size:1.2rem';
bind(e,'click',fn);
return e;
}
pad.appendChild(mkB('⟳',function(){ rotate(); }));
pad.appendChild(mkB('◀',function(){ shift(-1); }));
pad.appendChild(mkB('▶',function(){ shift(1); }));
pad.appendChild(mkB('▼',function(){ drop(); }));
pad.appendChild(mkB('↺',function(){ if(!won) reset(); }));
function rotateM(m){
var rows=m.length,cols=m[0].length,out=[];
for(var x=0;x<cols;x++){
var r=[];
for(var y=rows-1;y>=0;y--) r.push(m[y][x]);
out.push(r);
}
return out;
}
function collide(px,py,m){
for(var y=0;y<m.length;y++) for(var x=0;x<m[y].length;x++){
if(!m[y][x]) continue;
var gx=px+x,gy=py+y;
if(gx<0||gx>=W||gy>=H) return true;
if(gy>=0&&grid[gy*W+gx]) return true;
}
return false;
}
function spawn(){
var t=pick(SHAPES);
cur={m:t.m.map(function(r){ return r.slice(); }),c:t.c,x:Math.floor((W-t.m[0].length)/2),y:0};
if(collide(cur.x,cur.y,cur.m)){
dead=true;
stopTick();
say('Потолок. Линий: '+lines,'bad');
}
render();
}
function lock(){
cur.m.forEach(function(row,y){
row.forEach(function(v,x){
if(v&&cur.y+y>=0) grid[(cur.y+y)*W+cur.x+x]=cur.c;
});
});
var cleared=0;
for(var y=H-1;y>=0;y--){
var full=true;
for(var x=0;x<W;x++) if(!grid[y*W+x]){ full=false; break; }
if(full){
cleared++;
for(var k=y;k>0;k--) for(var x2=0;x2<W;x2++) grid[k*W+x2]=grid[(k-1)*W+x2];
for(var x3=0;x3<W;x3++) grid[x3]=null;
y++;
}
}
if(cleared){
lines+=cleared;
s.set('l',lines+' / '+TARGET);
say('+'+cleared,'ok');
tickMs=Math.max(300,620-lines*32);
restartTick();
if(lines>=TARGET){
won=true;
stopTick();
render();
say('Восемь линий!','ok');
gameTimeout(function(){ finishDay(day,door); },850);
return;
}
}
spawn();
}
function shift(d){
if(dead||won||!cur) return;
if(!collide(cur.x+d,cur.y,cur.m)){ cur.x+=d; render(); }
}
function rotate(){
if(dead||won||!cur) return;
var m=rotateM(cur.m);
if(!collide(cur.x,cur.y,m)){ cur.m=m; render(); return; }
var ds=[-1,1,-2,2];
for(var i=0;i<ds.length;i++){
if(!collide(cur.x+ds[i],cur.y,m)){ cur.x+=ds[i]; cur.m=m; render(); return; }
}
}
function drop(){
if(dead||won||!cur) return;
if(!collide(cur.x,cur.y+1,cur.m)){ cur.y++; render(); }
else lock();
}
function step(){
if(dead||won||!cur||!alive(gr)) return;
if(!collide(cur.x,cur.y+1,cur.m)){ cur.y++; render(); }
else lock();
}
function restartTick(){ stopTick(); timer=gameInterval(step,tickMs); }
function stopTick(){ if(timer){ clearInterval(timer); timer=null; } }
function reset(){
grid=[];
for(var i=0;i<W*H;i++) grid.push(null);
lines=0; dead=false; won=false; tickMs=620;
s.set('l','0 / 8');
spawn(); restartTick(); say('');
}
bind(document,'keydown',function(e){
if(e.key==='ArrowLeft'){ e.preventDefault(); shift(-1); }
else if(e.key==='ArrowRight'){ e.preventDefault(); shift(1); }
else if(e.key==='ArrowUp'){ e.preventDefault(); rotate(); }
else if(e.key==='ArrowDown'||e.key===' '){ e.preventDefault(); drop(); }
});
function render(){
cells.forEach(function(c,i){
c.style.background=grid[i]||'#0d1424';
c.style.boxShadow=grid[i]?'inset 0 -3px 0 rgba(0,0,0,.25)':'none';
});
if(cur&&!dead) cur.m.forEach(function(row,y){
row.forEach(function(v,x){
if(!v) return;
var gy=cur.y+y,gx=cur.x+x;
if(gy<0||gy>=H||gx<0||gx>=W) return;
var c=cells[gy*W+gx];
c.style.background=cur.c;
c.style.boxShadow='inset 0 -3px 0 rgba(0,0,0,.25), 0 0 8px '+cur.c+'66';
});
});
}
spawn(); restartTick(); say('');
}
/* 31 — финал */
