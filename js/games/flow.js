function gFlow(day,door){
var round=0;
var s=hud([['r','раунд','1 / 3','info'],['p','пары','0','ok'],['f','поле','0%','warn']]);
function startRound(){
clearRound();
var cfg=FLOW_LEVELS[round],N=cfg.n,P=cfg.pairs;
var ep={};
P.forEach(function(pr,k){ ep[pr.a]=k; ep[pr.b]=k; });
var paths=P.map(function(){ return []; });
var active=-1,drawing=false,done=false;
s.set('r',(round+1)+' / 3');
s.set('p','0 / '+P.length);
s.set('f','0%');
var b=board();
var cs=fit(N,N,{max:52,gap:0,reserve:50});
var pad=4,S=N*cs,full=S+pad*2;
var dpr=Math.min(2,window.devicePixelRatio||1);
var cv=mk('canvas');
cv.width=full*dpr;
cv.height=full*dpr;
cv.style.cssText='width:'+full+'px;height:'+full+'px;display:block;margin:0 auto;touch-action:none;cursor:pointer';
b.appendChild(cv);
var g=cv.getContext('2d');
g.scale(dpr,dpr);
g.translate(pad,pad);
function owner(i){
for(var k=0;k<paths.length;k++) if(paths[k].indexOf(i)>=0) return k;
return -1;
}
function connected(k){
var p=paths[k];
if(p.length<2) return false;
var a=P[k].a,z=P[k].b;
return (p[0]===a&&p[p.length-1]===z)||(p[0]===z&&p[p.length-1]===a);
}
function filled(){
var n=0;
paths.forEach(function(p){ n+=p.length; });
return n;
}
function adj(a,c){
return Math.abs(a%N-c%N)+Math.abs(Math.floor(a/N)-Math.floor(c/N))===1;
}
function cellAt(ev){
var r=cv.getBoundingClientRect(),k=r.width/full;
var x=Math.floor(((ev.clientX-r.left)/k-pad)/cs);
var y=Math.floor(((ev.clientY-r.top)/k-pad)/cs);
if(x<0||x>=N||y<0||y>=N) return -1;
return y*N+x;
}
function draw(){
g.clearRect(-pad,-pad,full,full);
g.fillStyle='#0d1424';
g.fillRect(-pad,-pad,full,full);
for(var i=0;i<N*N;i++){
var x=(i%N)*cs,y=Math.floor(i/N)*cs;
g.fillStyle='#111827';
rr(g,x+1.5,y+1.5,cs-3,cs-3,7);
g.fill();
g.strokeStyle='#1f2937';
g.lineWidth=1;
g.stroke();
}
paths.forEach(function(p,k){
if(p.length<2) return;
g.strokeStyle=P[k].c;
g.globalAlpha=connected(k)?1:.72;
g.lineWidth=cs*.32;
g.lineJoin='round';
g.lineCap='round';
g.beginPath();
p.forEach(function(i,q){
var cx=(i%N)*cs+cs/2,cy=Math.floor(i/N)*cs+cs/2;
if(q===0) g.moveTo(cx,cy);
else g.lineTo(cx,cy);
});
g.stroke();
g.globalAlpha=1;
});
P.forEach(function(pr,k){
[pr.a,pr.b].forEach(function(i){
var cx=(i%N)*cs+cs/2,cy=Math.floor(i/N)*cs+cs/2;
g.fillStyle=P[k].c;
g.beginPath(); g.arc(cx,cy,cs*.27,0,6.284); g.fill();
g.fillStyle='rgba(255,255,255,.35)';
g.beginPath(); g.arc(cx-cs*.07,cy-cs*.07,cs*.08,0,6.284); g.fill();
if(active===k){
g.strokeStyle='#fbbf24';
g.lineWidth=2;
g.beginPath(); g.arc(cx,cy,cs*.38,0,6.284); g.stroke();
}
});
});
}
function upd(){
var cnt=0;
P.forEach(function(pr,k){ if(connected(k)) cnt++; });
s.set('p',cnt+' / '+P.length);
s.set('f',Math.round(filled()/(N*N)*100)+'%');
if(cnt===P.length&&filled()===N*N&&!done){
done=true;
say('Все огни соединены!','ok');
if(round>=2) gameTimeout(function(){ finishDay(day,door); },900);
else nextBtn(stage,function(){ round++; startRound(); });
}
}
function extend(i){
if(active<0||i<0||done) return;
var p=paths[active];
if(!p.length) return;
var last=p[p.length-1];
if(i===last) return;
var pos=p.indexOf(i);
if(pos>=0){ paths[active]=p.slice(0,pos+1); draw(); upd(); return; }
if(p.length>1&&ep[last]!==undefined) return;
if(!adj(last,i)) return;
if(ep[i]!==undefined&&ep[i]!==active) return;
var o=owner(i);
if(o>=0&&o!==active) return;
p.push(i);
draw(); upd();
}
function startAt(i){
if(i<0||done) return;
if(ep[i]!==undefined){
var k=ep[i];
paths[k]=[i];
active=k; drawing=true;
draw(); upd();
return;
}
var o=owner(i);
if(o>=0){
var pos=paths[o].indexOf(i);
paths[o]=paths[o].slice(0,pos+1);
active=o; drawing=true;
draw(); upd();
return;
}
extend(i);
}
bind(cv,'pointerdown',function(ev){
if(done) return;
ev.preventDefault();
if(cv.setPointerCapture){ try{ cv.setPointerCapture(ev.pointerId); }catch(e){} }
startAt(cellAt(ev));
});
bind(cv,'pointermove',function(ev){
if(done||!drawing) return;
var i=cellAt(ev);
if(i>=0) extend(i);
});
bind(cv,'pointerup',function(){ drawing=false; });
bind(cv,'pointercancel',function(){ drawing=false; });
var reset=btn('Сбросить линии','ghost');
b.appendChild(reset);
bind(reset,'click',function(){
if(done) return;
paths=P.map(function(){ return []; });
active=-1; drawing=false;
draw(); upd(); say('');
});
draw(); upd(); say('');
}
startRound();
}
/* 30 — тетрис */
