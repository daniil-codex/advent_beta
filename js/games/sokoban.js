function gSokoban(day,door){
var level=0;
var s=hud([['u','склад','1 / 3','info'],['m','шаги','0','info'],['b','на месте','0','ok']]);
function startLevel(){
clearRound();
var rows=SOKO_LEVELS[level],H=rows.length,W=rows[0].length;
var walls={},targets={},boxes=[],player=0,steps=0,done=false,hist=[];
for(var y=0;y<H;y++) for(var x=0;x<W;x++){
var ch=rows[y][x],i=y*W+x;
if(ch==='#') walls[i]=1;
if(ch==='T') targets[i]=1;
if(ch==='B') boxes.push(i);
if(ch==='P') player=i;
}
var nT=Object.keys(targets).length;
s.set('u',(level+1)+' / 3');
s.set('m',0);
s.set('b','0 / '+nT);
var b=board();
var size=fit(W,H,{max:46,reserve:104});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat('+W+','+size+'px)';
gr.style.gap='3px';
b.appendChild(gr);
var cells=[];
for(var i2=0;i2<W*H;i2++){
var d=mk('div','g-cell flat');
d.style.cssText='width:'+size+'px;height:'+size+'px;font-size:'+Math.floor(size*.52)+'px';
gr.appendChild(d); cells.push(d);
}
dpad(b,move);
arrowKeys(move);
var ctr=mk('div','g-row g-mt');
var undo=btn('Отменить','g-sm ghost'); undo.style.flex='1';
var reset=btn('Заново','g-sm ghost'); reset.style.flex='1';
ctr.appendChild(undo); ctr.appendChild(reset);
b.appendChild(ctr);
bind(undo,'click',function(){
if(done||!hist.length) return;
var h=hist.pop();
player=h.p; boxes=h.b; steps=h.st;
s.set('m',steps); render(); say('');
});
bind(reset,'click',function(){ if(done) return; startLevel(); });
function placed(){
return boxes.filter(function(i){ return !!targets[i]; }).length;
}
function move(dx,dy){
if(done) return;
var px=player%W,py=Math.floor(player/W);
var nx=px+dx,ny=py+dy;
if(nx<0||nx>=W||ny<0||ny>=H) return;
var ni=ny*W+nx;
if(walls[ni]){ say('Стена','warn'); return; }
var bi=boxes.indexOf(ni);
if(bi>=0){
var bx=nx+dx,by=ny+dy;
if(bx<0||bx>=W||by<0||by>=H){ say('Не протолкнуть','warn'); return; }
var bi2=by*W+bx;
if(walls[bi2]||boxes.indexOf(bi2)>=0){ say('Не протолкнуть','warn'); return; }
hist.push({p:player,b:boxes.slice(),st:steps});
boxes[bi]=bi2; player=ni; steps++;
var wU=(by===0)||!!walls[bi2-W];
var wD=(by===H-1)||!!walls[bi2+W];
var wL=(bx===0)||!!walls[bi2-1];
var wR=(bx===W-1)||!!walls[bi2+1];
var stuck=!targets[bi2]&&(wU||wD)&&(wL||wR);
if(stuck) say('Угол — отмени ход','bad');
else if(targets[bi2]) say('На месте!','ok');
else say('');
} else {
hist.push({p:player,b:boxes.slice(),st:steps});
player=ni; steps++;
say('');
}
s.set('m',steps);
render();
if(placed()===nT){
done=true; say('Склад разобран!','ok');
if(level>=2) gameTimeout(function(){ finishDay(day,door); },800);
else nextBtn(stage,function(){ level++; startLevel(); });
}
}
function render(){
cells.forEach(function(d,i){
d.className='g-cell flat'+(targets[i]?' soko-t':'');
d.style.cssText='width:'+size+'px;height:'+size+'px;font-size:'+Math.floor(size*.52)+'px';
d.style.background=walls[i]?'#374151':'#111827';
d.innerHTML='';
if(walls[i]){ d.textContent='🧊'; return; }
if(boxes.indexOf(i)>=0){
var ok=!!targets[i];
var col=ok?'#10b981':'#f59e0b';
var glow=ok?';filter:drop-shadow(0 0 8px rgba(16,185,129,.7))':'';
d.innerHTML='<i class="fa-solid fa-gift" style="color:'+col+glow+'"></i>';
} else if(i===player){
d.textContent='🎅';
} else if(targets[i]){
d.innerHTML='<span style="color:#fbbf24;opacity:.5;font-size:.8rem">✦</span>';
}
});
s.set('b',placed()+' / '+nT);
}
render(); say('');
}
startLevel();
}
/* 8 — ледяной лабиринт */
var ICE_MAZES=[
{par:4,m:[[0,0,0,0,0,0,1],[0,1,1,0,1,0,0],[0,0,1,0,1,0,1],[1,0,0,0,1,0,0],[1,0,0,0,0,0,1],[0,0,1,1,0,1,0],[0,0,0,0,0,0,2]]},
{par:5,m:[[0,0,1,0,1,0,0],[0,1,1,0,0,0,0],[0,0,0,1,0,1,0],[0,1,0,0,0,1,0],[0,0,1,1,0,1,0],[0,0,0,0,0,1,0],[1,0,1,0,1,0,2]]},
{par:7,m:[[0,1,0,0,0,0,0],[0,1,0,1,1,0,1],[0,0,0,0,0,0,1],[1,1,0,1,0,1,0],[0,1,0,1,0,1,0],[0,1,0,0,0,0,0],[1,1,1,0,1,0,2]]}
];
