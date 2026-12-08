function gRush(day,door){
var N=6,level=0;
var PAL=['#3b82f6','#10b981','#8b5cf6','#f59e0b','#06b6d4','#ec4899','#84cc16','#f97316'];
var s=hud([['u','пробка','1 / 3','info'],['m','ходы','0','info']]);
function startLevel(){
clearRound();
var cfg=RUSH_LEVELS[level];
var cars=cfg.cars.map(function(c,i){
return {x:c.x,y:c.y,l:c.l,d:c.d,me:!!c.me,color:c.me?'#ef4444':PAL[(i-1)%PAL.length]};
});
var selC=null,moves=0,done=false,hist=[];
s.set('u',(level+1)+' / 3');
s.set('m',0);
var b=board();
var cs=fit(N,N,{max:54,gap:0,reserve:104});
var wrap=mk('div','rush-wrap');
wrap.style.cssText='position:relative;margin:0 auto;width:'+(N*cs)+'px;height:'+(N*cs)+'px;overflow:hidden;border-radius:8px';
b.appendChild(wrap);
var bg=mk('div','rush-bg');
bg.style.gridTemplateColumns='repeat('+N+','+cs+'px)';
bg.style.gridAutoRows=cs+'px';
wrap.appendChild(bg);
for(var i=0;i<N*N;i++){
var cd=mk('div');
if(i===cfg.exit*N+N-1){
cd.style.borderRight='3px dashed #fbbf24';
cd.style.background='rgba(251,191,36,.08)';
}
bg.appendChild(cd);
}
cars.forEach(function(c){
var e=mk('div','rush-car');
var w=(c.d==='H'?c.l*cs:cs)-4;
var h=(c.d==='V'?c.l*cs:cs)-4;
e.style.cssText='left:'+(c.x*cs+2)+'px;top:'+(c.y*cs+2)+'px;width:'+w+'px;height:'+h+'px;background:'+c.color+';font-size:'+Math.floor(cs*.38)+'px';
var icon=c.me?'fa-sleigh':'fa-car-side';
var rot=c.d==='V'?' style="transform:rotate(90deg)"':'';
e.innerHTML='<i class="fa-solid '+icon+'"'+rot+'></i>';
bind(e,'click',function(){
if(done) return;
selC=c; render(); say('');
});
wrap.appendChild(e);
c.el=e;
});
var pad=mk('div','g-row g-mt');
b.appendChild(pad);
var bL=btn('←','g-sm ghost'),bU=btn('↑','g-sm ghost'),bD=btn('↓','g-sm ghost'),bR=btn('→','g-sm ghost');
[bL,bU,bD,bR].forEach(function(q){
q.style.cssText='width:54px;height:44px;padding:0;margin:0;font-size:1.2rem';
pad.appendChild(q);
});
bind(bL,'click',function(){ move(-1,0); });
bind(bR,'click',function(){ move(1,0); });
bind(bU,'click',function(){ move(0,-1); });
bind(bD,'click',function(){ move(0,1); });
arrowKeys(move);
var ctr=mk('div','g-row g-mt');
var undo=btn('Отменить','g-sm ghost'); undo.style.flex='1';
var reset=btn('Заново','g-sm ghost'); reset.style.flex='1';
ctr.appendChild(undo); ctr.appendChild(reset);
b.appendChild(ctr);
bind(undo,'click',function(){
if(done||!hist.length) return;
var h=hist.pop();
cars.forEach(function(c,i){ c.x=h.p[i][0]; c.y=h.p[i][1]; });
moves=h.m;
s.set('m',moves); render(); say('');
});
bind(reset,'click',function(){ if(done) return; startLevel(); });
function cellsOf(c,x,y){
var o=[];
for(var k=0;k<c.l;k++) o.push(c.d==='H'?y*N+x+k:(y+k)*N+x);
return o;
}
function canMove(c,dx,dy){
if(c.d==='H'&&dy!==0) return false;
if(c.d==='V'&&dx!==0) return false;
var nx=c.x+dx,ny=c.y+dy;
if(c.me&&dx===1&&c.x+c.l===N&&c.y===cfg.exit) return 'exit';
if(nx<0||ny<0) return false;
if(c.d==='H'&&(nx+c.l>N||ny>=N)) return false;
if(c.d==='V'&&(ny+c.l>N||nx>=N)) return false;
var occ={};
cars.forEach(function(o){
if(o!==c) cellsOf(o,o.x,o.y).forEach(function(i){ occ[i]=1; });
});
return cellsOf(c,nx,ny).every(function(i){ return !occ[i]; });
}
function move(dx,dy){
if(done||!selC) return;
var r=canMove(selC,dx,dy);
if(r==='exit'){
done=true; moves++;
s.set('m',moves);
selC.el.style.left=(N*cs+8)+'px';
selC.el.style.opacity='0';
pad.style.display='none';
ctr.style.display='none';
say('Сани выехали!','ok');
if(level>=2) gameTimeout(function(){ finishDay(day,door); },950);
else nextBtn(stage,function(){ level++; startLevel(); });
return;
}
if(!r){ say('Не проехать','warn'); return; }
hist.push({p:cars.map(function(c){ return [c.x,c.y]; }),m:moves});
selC.x+=dx; selC.y+=dy; moves++;
s.set('m',moves);
render();
if(selC.me&&selC.x+selC.l===N) say('Жми → ещё раз','ok');
else say('');
}
function render(){
cars.forEach(function(c){
c.el.style.left=(c.x*cs+2)+'px';
c.el.style.top=(c.y*cs+2)+'px';
c.el.classList.toggle('sel',selC===c);
});
var h=selC&&selC.d==='H',v=selC&&selC.d==='V';
bL.disabled=!h; bR.disabled=!h;
bU.disabled=!v; bD.disabled=!v;
}
render(); say('');
}
startLevel();
}
/* 25 — шифр */
