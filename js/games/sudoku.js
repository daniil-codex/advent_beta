function gSudoku(day,door){
var SYM=['❄️','⭐','🎁','⛄'];
var SOL=[1,2,3,4,3,4,1,2,2,1,4,3,4,3,2,1];
var ROUNDS=[
{hidden:[1,6,8,11,13,14],perm:[0,1,2,3]},
{hidden:[0,2,5,7,8,10,13,15],perm:[2,3,0,1]},
{hidden:[0,2,3,5,7,8,9,10,13,14,15],perm:[1,0,3,2]}
];
var round=0;
var s=hud([['r','раунд','1 / 3','info'],['n','пусто','6','warn']]);
function startRound(){
clearRound();
var cfg=ROUNDS[round];
function face(v){ return SYM[cfg.perm[v-1]]; }
var g=SOL.slice(), given=[];
for(var q=0;q<16;q++) given.push(true);
cfg.hidden.forEach(function(i){ g[i]=0; given[i]=false; });
var tool=1, done=false;
s.set('r',(round+1)+' / 3');
var b=board();
var size=fit(4,4,{max:72,reserve:60});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat(4,'+size+'px)';
gr.style.gap='5px';
b.appendChild(gr);
var cells=[];
for(var i=0;i<16;i++) (function(i){
var d=mk('div','g-cell');
d.style.cssText='width:'+size+'px;height:'+size+'px;font-size:'+Math.floor(size*.5)+'px';
bind(d,'click',function(){ tap(i); });
gr.appendChild(d); cells.push(d);
})(i);
var pal=mk('div','g-row g-mt');
b.appendChild(pal);
var tools=[];
for(var v=1;v<=4;v++) (function(v){
var t=chip(face(v));
t.style.cssText='width:50px;height:46px;padding:0;font-size:1.4rem';
bind(t,'click',function(){ tool=v; markTool(); });
pal.appendChild(t); tools.push(t);
})(v);
var er=chip('⌫');
er.style.cssText='width:50px;height:46px;padding:0;font-size:1.25rem';
bind(er,'click',function(){ tool=0; markTool(); });
pal.appendChild(er); tools.push(er);
function markTool(){
tools.forEach(function(t,k){
var val=k<4?k+1:0;
t.classList.toggle('sel',val===tool);
});
}
markTool();
function units(){
var u=[],r,c,br,bc;
for(r=0;r<4;r++) u.push([0,1,2,3].map(function(c){ return r*4+c; }));
for(c=0;c<4;c++) u.push([0,1,2,3].map(function(r){ return r*4+c; }));
for(br=0;br<2;br++) for(bc=0;bc<2;bc++){
var q2=[];
for(r=0;r<2;r++) for(c=0;c<2;c++) q2.push((br*2+r)*4+bc*2+c);
u.push(q2);
}
return u;
}
function valid(){
if(g.indexOf(0)>=0) return false;
return units().every(function(u){
var seen={},i,v;
for(i=0;i<u.length;i++){ v=g[u[i]]; if(seen[v]) return false; seen[v]=1; }
return true;
});
}
function tap(i){
if(done||given[i]) return;
g[i]=tool; render();
if(valid()){
done=true; say('Готово!','ok');
if(round>=2) gameTimeout(function(){ finishDay(day,door); },800);
else nextBtn(stage,function(){ round++; startRound(); });
}
}
function render(){
var empty=0;
cells.forEach(function(c,i){
c.textContent=g[i]?face(g[i]):'';
if(!g[i]) empty++;
c.style.background=given[i]?'#1b2438':(g[i]?'#16213e':'#0b0f19');
c.style.opacity=given[i]?'.72':'1';
c.style.cursor=given[i]?'default':'pointer';
});
s.set('n',empty);
}
render(); say('');
}
startRound();
}
/* 3 — три в ряд */
