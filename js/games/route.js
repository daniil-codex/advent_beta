function gRoute(day,door){
var N=9,round=0;
var DIRS=[[0,-1,1,4],[1,0,2,8],[0,1,4,1],[-1,0,8,2]];
function gen(){
var walls=[];
for(var q=0;q<N*N;q++) walls.push(15);
var seen={0:1},stack=[0];
while(stack.length){
var cur=stack[stack.length-1],x=cur%N,y=Math.floor(cur/N);
var opts=shuffle(DIRS).filter(function(d){
var nx=x+d[0],ny=y+d[1];
return nx>=0&&nx<N&&ny>=0&&ny<N&&!seen[ny*N+nx];
});
if(!opts.length){ stack.pop(); continue; }
var d=opts[0],ni=(y+d[1])*N+(x+d[0]);
walls[cur]&=~d[2];
walls[ni]&=~d[3];
seen[ni]=1;
stack.push(ni);
}
return walls;
}
function links(walls,i){
var o=[],x=i%N,y=Math.floor(i/N);
if(!(walls[i]&1)&&y>0) o.push(i-N);
if(!(walls[i]&2)&&x<N-1) o.push(i+1);
if(!(walls[i]&4)&&y<N-1) o.push(i+N);
if(!(walls[i]&8)&&x>0) o.push(i-1);
return o;
}
function farthest(walls,from){
var dist={},q=[from],head=0,best=from;
dist[from]=0;
while(head<q.length){
var c=q[head++];
links(walls,c).forEach(function(n){
if(dist[n]===undefined){
dist[n]=dist[c]+1;
q.push(n);
if(dist[n]>dist[best]) best=n;
}
});
}
return best;
}
var s=hud([['r','лабиринт','1 / 3','info'],['p','путь','1','info']]);
function startRound(){
clearRound();
var W=gen();
var start=farthest(W,0);
var goal=farthest(W,start);
var path=[start],done=false,drawing=false;
s.set('r',(round+1)+' / 3');
s.set('p',1);
var b=board();
var cs=fit(N,N,{max:40,gap:0,reserve:52});
var pad=3,S=N*cs,full=S+pad*2;
var dpr=Math.min(2,window.devicePixelRatio||1);
var cv=mk('canvas');
cv.width=full*dpr;
cv.height=full*dpr;
cv.style.cssText='width:'+full+'px;height:'+full+'px;display:block;margin:0 auto;border-radius:10px;background:#0d1424;cursor:pointer;touch-action:none';
b.appendChild(cv);
var g=cv.getContext('2d');
g.scale(dpr,dpr);
g.translate(pad,pad);
function center(i){ return [(i%N)*cs+cs/2,Math.floor(i/N)*cs+cs/2]; }
function draw(){
g.clearRect(-pad,-pad,full,full);
g.fillStyle='#0d1424';
g.fillRect(-pad,-pad,full,full);
g.fillStyle='rgba(56,189,248,.16)';
g.fillRect((start%N)*cs,Math.floor(start/N)*cs,cs,cs);
g.fillStyle='rgba(16,185,129,.3)';
g.fillRect((goal%N)*cs,Math.floor(goal/N)*cs,cs,cs);
path.forEach(function(i){
g.fillStyle='rgba(251,191,36,.14)';
g.fillRect((i%N)*cs,Math.floor(i/N)*cs,cs,cs);
});
g.strokeStyle='#16213e';
g.lineWidth=1;
for(var k=1;k<N;k++){
g.beginPath(); g.moveTo(k*cs,0); g.lineTo(k*cs,S); g.stroke();
g.beginPath(); g.moveTo(0,k*cs); g.lineTo(S,k*cs); g.stroke();
}
if(path.length>1){
g.strokeStyle='rgba(251,191,36,.9)';
g.lineWidth=Math.max(3,cs*.22);
g.lineJoin='round';
g.lineCap='round';
g.beginPath();
path.forEach(function(i,k){
var c=center(i);
if(k===0) g.moveTo(c[0],c[1]);
else g.lineTo(c[0],c[1]);
});
g.stroke();
}
g.strokeStyle='#7dd3fc';
g.lineWidth=3;
g.lineCap='round';
for(var i=0;i<N*N;i++){
var x=(i%N)*cs,y=Math.floor(i/N)*cs,m=W[i];
if(m&1){ g.beginPath(); g.moveTo(x,y); g.lineTo(x+cs,y); g.stroke(); }
if(m&2){ g.beginPath(); g.moveTo(x+cs,y); g.lineTo(x+cs,y+cs); g.stroke(); }
if(m&4){ g.beginPath(); g.moveTo(x,y+cs); g.lineTo(x+cs,y+cs); g.stroke(); }
if(m&8){ g.beginPath(); g.moveTo(x,y); g.lineTo(x,y+cs); g.stroke(); }
}
g.strokeStyle='#10b981';
g.lineWidth=2;
g.strokeRect((goal%N)*cs+2,Math.floor(goal/N)*cs+2,cs-4,cs-4);
g.textAlign='center';
g.textBaseline='middle';
g.font=Math.floor(cs*.62)+'px sans-serif';
var gc=center(goal),sc=center(start);
g.fillText('🎄',gc[0],gc[1]);
g.fillText('🦌',sc[0],sc[1]);
var head=path[path.length-1];
if(head!==start&&head!==goal){
var c=center(head);
g.fillStyle='#fbbf24';
g.beginPath(); g.arc(c[0],c[1],cs*.19,0,6.284); g.fill();
g.strokeStyle='#0b0f19';
g.lineWidth=2;
g.stroke();
}
s.set('p',path.length);
}
function step(to){
if(done||to<0||to>=N*N) return;
var head=path[path.length-1];
if(to===head) return;
var idx=path.indexOf(to);
if(idx>=0){
return;
}
var hx=head%N,hy=Math.floor(head/N),tx=to%N,ty=Math.floor(to/N);
var dx=tx-hx,dy=ty-hy;
if(Math.abs(dx)+Math.abs(dy)!==1){ return; }
var bit;
if(dy===-1) bit=1;
else if(dx===1) bit=2;
else if(dy===1) bit=4;
else bit=8;
if(W[head]&bit){ return; }
path.push(to);
draw(); say('');
if(to===goal){
done=true;
say('Маршрут найден!','ok');
if(round>=2) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ round++; startRound(); });
}
}
function cellAt(ev){
var r=cv.getBoundingClientRect(),k=r.width/full;
var x=Math.floor(((ev.clientX-r.left)/k-pad)/cs);
var y=Math.floor(((ev.clientY-r.top)/k-pad)/cs);
if(x<0||x>=N||y<0||y>=N) return -1;
return y*N+x;
}
bind(cv,'pointerdown',function(ev){
if(done) return;
ev.preventDefault();
if(cv.setPointerCapture){ try{ cv.setPointerCapture(ev.pointerId); }catch(e){} }
var cell=cellAt(ev);
if(cell<0) return;
drawing=true;
step(cell);
});
bind(cv,'pointermove',function(ev){
if(done||!drawing) return;
ev.preventDefault();
var cell=cellAt(ev);
if(cell<0) return;
step(cell);
});
bind(cv,'pointerup',function(){
drawing=false;
});
bind(cv,'pointercancel',function(){
drawing=false;
});
var ctr=mk('div','g-row g-mt');
var back=btn('Шаг назад','g-sm ghost'); back.style.flex='1';
var reset=btn('Сначала','g-sm ghost'); reset.style.flex='1';
ctr.appendChild(back); ctr.appendChild(reset);
b.appendChild(ctr);
bind(back,'click',function(){
if(done||path.length<2) return;
path.pop();
draw();
say('');
});
bind(reset,'click',function(){
if(done) return;
path=[start];
draw();
say('');
});
draw(); say('');
}
startRound();
}