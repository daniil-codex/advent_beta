function gMines(day,door){
var ROUNDS=[{N:6,M:6},{N:7,M:9}],round=0;
var s=hud([['r','раунд','1 / 2','info'],['o','открыто','0','info'],['f','флаги','0','warn']]);
function startRound(){
clearRound();
var N=ROUNDS[round].N,MINES=ROUNDS[round].M,SAFE=N*N-MINES;
var mines={},open={},flags={},nMines=0,nOpen=0,nFlags=0;
var first=true,dead=false,flagMode=false,won=false;
s.set('r',(round+1)+' / 2');
var b=board();
var mode=chip('<i class="fa-solid fa-flag"></i> Флаги');
mode.style.width='100%';
b.appendChild(mode);
var size=fit(N,N,{max:50,reserve:52});
var gr=mk('div','g-grid g-mt');
gr.style.gridTemplateColumns='repeat('+N+','+size+'px)';
b.appendChild(gr);
var cells=[];
function near(i){
var x=i%N,y=Math.floor(i/N),o=[];
for(var dy=-1;dy<=1;dy++) for(var dx=-1;dx<=1;dx++){
if(!dx&&!dy) continue;
var nx=x+dx,ny=y+dy;
if(nx>=0&&nx<N&&ny>=0&&ny<N) o.push(ny*N+nx);
}
return o;
}
for(var i=0;i<N*N;i++) (function(i){
var d=mk('div','g-cell');
d.style.cssText='width:'+size+'px;height:'+size+'px;font-size:'+Math.floor(size*.46)+'px;font-weight:bold';
bind(d,'click',function(){ hit(i); });
gr.appendChild(d); cells.push(d);
})(i);
bind(mode,'click',function(){
flagMode=!flagMode;
mode.classList.toggle('sel',flagMode);
});
function count(i){ return near(i).filter(function(k){ return !!mines[k]; }).length; }
function place(safe){
mines={}; nMines=0;
var ban={};
ban[safe]=1;
near(safe).forEach(function(k){ ban[k]=1; });
var guard=0;
while(nMines<MINES&&guard++<900){
var i=ri(0,N*N-1);
if(!ban[i]&&!mines[i]){ mines[i]=1; nMines++; }
}
}
function hit(i){
if(dead||won||open[i]) return;
if(flagMode){
if(flags[i]){ delete flags[i]; nFlags--; }
else { flags[i]=1; nFlags++; }
render();
return;
}
if(flags[i]) return;
if(first){ first=false; place(i); }
if(mines[i]){
dead=true;
for(var k in mines){
cells[k].innerHTML='<i class="fa-solid fa-droplet"></i>';
cells[k].classList.add('bad');
}
say('Промоина','bad');
var rb=retryBtn(day,door);
rb.onclick=function(){ startRound(); };
return;
}
var st=[i];
while(st.length){
var q=st.pop();
if(open[q]||mines[q]) continue;
open[q]=1; nOpen++;
if(flags[q]){ delete flags[q]; nFlags--; }
if(count(q)===0) near(q).forEach(function(n){ if(!open[n]) st.push(n); });
}
if(nOpen===SAFE){
won=true;
for(var m in mines){ if(!flags[m]){ flags[m]=1; nFlags++; } }
mode.disabled=true;
render();
say('Поле чисто!','ok');
if(round>=1) gameTimeout(function(){ finishDay(day,door); },900);
else nextBtn(stage,function(){ round++; startRound(); });
return;
}
render();
}
function render(){
s.set('o',nOpen+' / '+SAFE);
s.set('f',nFlags+' / '+MINES);
var pal=['','#60a5fa','#34d399','#fbbf24','#f472b6','#a78bfa','#22d3ee','#fb7185','#cbd5e1'];
cells.forEach(function(d,i){
d.className='g-cell';
d.style.cssText='width:'+size+'px;height:'+size+'px;font-size:'+Math.floor(size*.46)+'px;font-weight:bold';
if(open[i]){
d.classList.add('flat');
d.style.background='#0b0f19';
var n=count(i);
d.textContent=n||'';
d.style.color=pal[n]||'#f8fafc';
} else {
d.innerHTML=flags[i]?'<i class="fa-solid fa-flag" style="color:#ef4444"></i>':'';
}
});
}
render(); say('');
}
startRound();
}
/* 14 — бубенцы */
