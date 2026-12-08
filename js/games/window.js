function gWindow(day,door){
var ALL=['🎁','🎄','⛄','🦌','🔔','❄️','⭐','🧦','🍬','🎅','🕯️','🛷'];
var STAGES=[{show:6,cols:3,rows:3,secs:7},{show:7,cols:4,rows:3,secs:6}];
var stageIdx=0;
var s=hud([['e','этап','1 / 2','info'],['f','найдено','0','ok'],['x','ошибки','0 / 2','bad']]);
function startStage(){
clearRound();
var cfg=STAGES[stageIdx];
var pool=shuffle(ALL).slice(0,cfg.cols*cfg.rows);
var shown=shuffle(pool).slice(0,cfg.show);
var found=0,err=0,done=false;
s.set('e',(stageIdx+1)+' / 2');
s.set('f','0 / '+cfg.show);
s.set('x','0 / 2');
var b=board();
var view=mk('div','',shown.join(' '));
view.style.cssText='font-size:2.1rem;letter-spacing:6px;margin:8px 0';
b.appendChild(view);
var timer=mk('div','g-msg',String(cfg.secs));
b.appendChild(timer);
var t=cfg.secs;
var id=gameInterval(function(){
if(!alive(timer)){ clearInterval(id); return; }
t--;
if(t>0){ timer.textContent=t; return; }
clearInterval(id);
view.remove();
timer.remove();
var cs=fit(cfg.cols,cfg.rows,{max:80});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat('+cfg.cols+','+cs+'px)';
b.appendChild(gr);
var nodes=[];
shuffle(pool).forEach(function(sy){
var d=mk('div','g-cell',sy);
d.style.cssText='width:'+cs+'px;height:'+cs+'px;font-size:'+Math.floor(cs*.46)+'px';
bind(d,'click',function(){
if(done||d.dataset.done) return;
d.dataset.done='1';
if(shown.indexOf(sy)>=0){
d.classList.add('ok');
found++;
s.set('f',found+' / '+cfg.show);
if(found===cfg.show){
done=true;
say('Этап пройден!','ok');
if(stageIdx>=1) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ stageIdx++; startStage(); });
}
} else {
d.classList.add('bad');
err++;
s.set('x',Math.min(err,2)+' / 2');
gameTimeout(function(){ if(alive(d)){ d.classList.remove('bad'); d.style.opacity='.35'; } },520);
if(err>2){
done=true;
say('Слишком много ошибок','bad');
nodes.forEach(function(nd){
if(shown.indexOf(nd.textContent)>=0&&!nd.dataset.done){
nd.style.borderColor='#10b981';
nd.style.opacity='.65';
}
});
var rb=retryBtn(day,door);
rb.onclick=function(){ startStage(); };
} else say('Не было','bad');
}
});
gr.appendChild(d);
nodes.push(d);
});
say('');
scheduleFit();
},1000);
}
startStage();
}
/* 23 — гирлянда */
function garlandCore(host,N,onWin){
var DIRS=[[0,-1,1,4],[1,0,2,8],[0,1,4,1],[-1,0,8,2]];
var mask=[];
for(var q=0;q<N*N;q++) mask.push(0);
var visited={0:1},stack=[0];
while(stack.length){
var cur=stack[stack.length-1],x=cur%N,y=Math.floor(cur/N);
var opts=shuffle(DIRS).filter(function(d){
var nx=x+d[0],ny=y+d[1];
return nx>=0&&nx<N&&ny>=0&&ny<N&&!visited[ny*N+nx];
});
if(!opts.length){ stack.pop(); continue; }
var d=opts[0],ni=(y+d[1])*N+(x+d[0]);
mask[cur]|=d[2];
mask[ni]|=d[3];
visited[ni]=1;
stack.push(ni);
}
var rot=[];
for(var i2=0;i2<N*N;i2++) rot.push(ri(0,3));
function rm(m,r){
var o=m;
for(var i=0;i<r;i++) o=((o<<1)&15)|((o>>3)&1);
return o;
}
var maxCell=N===3?80:(N===4?66:58);
var size=fit(N,N,{max:maxCell});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat('+N+','+size+'px)';
host.appendChild(gr);
var nodes=[],fin=false;
for(var i=0;i<N*N;i++) (function(i){
var d2=mk('div','g-cell');
d2.style.cssText='width:'+size+'px;height:'+size+'px;padding:0';
var cv=mk('canvas');
cv.width=size*2;
cv.height=size*2;
cv.style.cssText='width:100%;height:100%';
d2.appendChild(cv);
bind(d2,'click',function(){
if(fin) return;
rot[i]=(rot[i]+1)%4;
render();
});
gr.appendChild(d2);
nodes.push({d:d2,cv:cv});
})(i);
function powered(){
var on={0:1},qq=[0],count=1;
while(qq.length){
var cur=qq.pop(),x=cur%N,y=Math.floor(cur/N),m=rm(mask[cur],rot[cur]);
for(var k=0;k<DIRS.length;k++){
var d=DIRS[k];
if(!(m&d[2])) continue;
var nx=x+d[0],ny=y+d[1];
if(nx<0||nx>=N||ny<0||ny>=N) continue;
var ni=ny*N+nx;
if(on[ni]) continue;
if(rm(mask[ni],rot[ni])&d[3]){ on[ni]=1; count++; qq.push(ni); }
}
}
return {on:on,count:count};
}
function render(){
var p=powered();
nodes.forEach(function(n,i){
var g=n.cv.getContext('2d'),S=size*2,m=rm(mask[i],rot[i]),lit=!!p.on[i];
g.clearRect(0,0,S,S);
g.fillStyle=lit?'rgba(16,185,129,.14)':'rgba(11,15,25,.6)';
g.fillRect(0,0,S,S);
g.strokeStyle=lit?'#10b981':'#4b5563';
g.lineWidth=S*.13;
g.lineCap='round';
var cx=S/2,cy=S/2;
if(m&1){ g.beginPath(); g.moveTo(cx,cy); g.lineTo(cx,0); g.stroke(); }
if(m&2){ g.beginPath(); g.moveTo(cx,cy); g.lineTo(S,cy); g.stroke(); }
if(m&4){ g.beginPath(); g.moveTo(cx,cy); g.lineTo(cx,S); g.stroke(); }
if(m&8){ g.beginPath(); g.moveTo(cx,cy); g.lineTo(0,cy); g.stroke(); }
if(i===0){
g.fillStyle='#fbbf24';
g.beginPath(); g.arc(cx,cy,S*.21,0,6.284); g.fill();
g.strokeStyle='rgba(251,191,36,.55)';
g.lineWidth=S*.05;
g.beginPath(); g.arc(cx,cy,S*.29,0,6.284); g.stroke();
} else {
g.fillStyle=lit?'#fbbf24':'#374151';
g.beginPath(); g.arc(cx,cy,S*.15,0,6.284); g.fill();
}
n.d.style.borderColor=lit?'rgba(16,185,129,.5)':'#374151';
});
if(p.count===N*N&&!fin){ fin=true; onWin(); }
return p.count;
}
return {render:render};
}
