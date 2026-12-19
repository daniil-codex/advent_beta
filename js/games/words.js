function gWords(day,door){
var ROUNDS=[
{N:8,words:['ЁЛКА','САНИ']},
{N:8,words:['МОРОЗ','ПОСОХ','ВЬЮГА']},
{N:8,words:['ОЛЕНИ','ПОДАРКИ','ЗВЕЗДА','СНЕГ']}
];
var WORD_COLORS=[
{bg:'#10b981',fg:'#052e21'},
{bg:'#38bdf8',fg:'#082f49'},
{bg:'#fbbf24',fg:'#451a03'},
{bg:'#f472b6',fg:'#500724'},
{bg:'#a78bfa',fg:'#2e1065'}
];
var ALPHA='АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЫЭЮЯ';
var round=0;
var s=hud([['r','раунд','1 / 3','info'],['f','найдено','0','ok']]);
function startRound(){
clearRound();
var cfg=ROUNDS[round],N=cfg.N,WORDS=cfg.words;
var grid=null,found=[],path=[],done=false,cellColor={};
for(var attempt=0;attempt<150&&!grid;attempt++){
var g=[];
for(var q=0;q<N*N;q++) g.push('');
var ok=true;
for(var wi=0;wi<WORDS.length&&ok;wi++){
var w=WORDS[wi],placed=false;
for(var t=0;t<400&&!placed;t++){
var horiz=Math.random()<.5,len=w.length;
var x=ri(0,horiz?N-len:N-1),y=ri(0,horiz?N-1:N-len);
var idx=[],good=true;
for(var k=0;k<len;k++){
var i=horiz?y*N+x+k:(y+k)*N+x;
if(g[i]&&g[i]!==w[k]){ good=false; break; }
idx.push(i);
}
if(!good) continue;
idx.forEach(function(i,k){ g[i]=w[k]; });
placed=true;
}
if(!placed) ok=false;
}
if(ok){
for(var z=0;z<N*N;z++) if(!g[z]) g[z]=ALPHA[ri(0,ALPHA.length-1)];
grid=g;
}
}
if(!grid){
grid=[];
for(var z2=0;z2<N*N;z2++) grid.push('');
var yy=0;
WORDS.forEach(function(w){
for(var k=0;k<w.length;k++) grid[yy*N+k]=w[k];
yy+=2;
});
for(var z3=0;z3<N*N;z3++) if(!grid[z3]) grid[z3]=ALPHA[ri(0,ALPHA.length-1)];
}
s.set('r',(round+1)+' / 3');
s.set('f','0 / '+WORDS.length);
var b=board();
var list=mk('div','g-row');
list.style.marginBottom='8px';
b.appendChild(list);
var tags={};
WORDS.forEach(function(w){
var t=mk('span','g-pill',w);
t.style.letterSpacing='1px';
list.appendChild(t); tags[w]=t;
});
var size=fit(N,N,{max:42,reserve:92,gap:3});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat('+N+','+size+'px)';
gr.style.gap='3px';
b.appendChild(gr);
var cells=[];
for(var i2=0;i2<N*N;i2++) (function(i){
var d=mk('div','g-cell',grid[i]);
d.style.cssText='width:'+size+'px;height:'+size+'px;font-size:'+Math.floor(size*.5)+'px;font-weight:bold';
bind(d,'click',function(){ tap(i); });
gr.appendChild(d); cells.push(d);
})(i2);
var clear=btn('Сбросить цепочку','ghost');
b.appendChild(clear);
bind(clear,'click',function(){ path=[]; paint(); say(''); });
function neighbor(a,c){
return Math.abs(a%N-c%N)+Math.abs(Math.floor(a/N)-Math.floor(c/N))===1;
}
function tap(i){
if(done) return;
if(path.length&&path[path.length-1]===i){ path.pop(); paint(); say(''); return; }
if(path.indexOf(i)>=0) return;
if(path.length&&!neighbor(path[path.length-1],i)){ say('Только соседняя','warn'); return; }
path.push(i); paint();
var str=path.map(function(k){ return grid[k]; }).join('');
var rev=str.split('').reverse().join('');
var hit=null;
WORDS.forEach(function(w){
if(!hit&&found.indexOf(w)<0&&(w===str||w===rev)) hit=w;
});
if(hit){
var col=WORD_COLORS[found.length%WORD_COLORS.length];
found.push(hit);
path.forEach(function(k){ if(!cellColor[k]) cellColor[k]=col; });
tags[hit].style.background=col.bg;
tags[hit].style.color=col.fg;
tags[hit].style.borderColor=col.bg;
s.set('f',found.length+' / '+WORDS.length);
path=[]; paint();
say(hit+' ✓','ok');
if(found.length===WORDS.length){
done=true;
clear.style.display='none';
if(round>=2) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ round++; startRound(); });
}
return;
}
var partial=WORDS.some(function(w){
return found.indexOf(w)<0&&(w.indexOf(str)===0||w.indexOf(rev)===0);
});
say(str,partial?'warn':'bad');
}
function paint(){
cells.forEach(function(c,i){
var k=path.indexOf(i),isLast=k>=0&&k===path.length-1;
var cc=cellColor[i];
if(k>=0){
c.style.background='#6366f1';
c.style.color='#fff';
c.style.borderColor='#818cf8';
} else if(cc){
c.style.background=cc.bg;
c.style.color=cc.fg;
c.style.borderColor=cc.bg;
} else {
c.style.background='#111827';
c.style.color='#f8fafc';
c.style.borderColor='#374151';
}
c.style.outline=isLast?'3px solid #fbbf24':'';
});
}
paint(); say('');
}
startRound();
}
