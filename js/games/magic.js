function gMagic(day,door){
var LEVELS=[
{N:3,sum:15,base:[2,7,6,9,5,1,4,3,8],hide:[0,4,8,2]},
{N:4,sum:34,base:[16,3,2,13,5,10,11,8,9,6,7,12,4,15,14,1],hide:[0,5,10,15,3,12]}
];
var level=0;
var s=hud([['u','уровень','1 / 2','info'],['p','осталось','0','warn'],['t','сумма','15','ok']]);
function startLevel(){
clearRound();
var L=LEVELS[level],N=L.N,SUM=L.sum,TOTAL=N*N;
var given={},g=[],used={},sel=null,done=false,missing=[];
for(var q=0;q<TOTAL;q++){
if(L.hide.indexOf(q)>=0){ g.push(0); missing.push(L.base[q]); }
else { g.push(L.base[q]); given[q]=1; }
}
missing=shuffle(missing);
s.set('u',(level+1)+' / 2');
s.set('t',SUM);
s.set('p',missing.length);
var b=board();
var maxCs=N===3?56:48;
var cs=Math.min(maxCs,fit(N+1,N+1,{max:maxCs,reserve:58,gap:5}));
var wrap=mk('div');
wrap.style.cssText='display:grid;grid-template-columns:repeat('+(N+1)+','+cs+'px);gap:5px;justify-content:center';
b.appendChild(wrap);
var cells=[],rowS=[],colS=[];
for(var r=0;r<N;r++){
for(var c=0;c<N;c++) (function(i){
var d=mk('div','g-cell');
d.style.cssText='width:'+cs+'px;height:'+cs+'px;font-size:'+(N===3?1.35:1.15)+'rem;font-weight:bold;color:#fbbf24';
bind(d,'click',function(){ tap(i); });
wrap.appendChild(d); cells.push(d);
})(r*N+c);
var rs=mk('div','','0');
rs.style.cssText='display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:.95rem;color:#94a3b8';
wrap.appendChild(rs); rowS.push(rs);
}
for(var c2=0;c2<N;c2++){
var q2=mk('div','','0');
q2.style.cssText='display:flex;align-items:center;justify-content:center;font-weight:bold;font-size:.95rem;color:#94a3b8;height:22px';
wrap.appendChild(q2); colS.push(q2);
}
wrap.appendChild(mk('div'));
var pal=mk('div','g-row g-mt');
pal.style.gap='6px';
b.appendChild(pal);
var nums={};
missing.forEach(function(n){
var t=chip(String(n));
t.style.cssText='width:44px;height:42px;padding:0;font-size:1.05rem';
bind(t,'click',function(){
if(used[n]||done) return;
sel=n;
Object.keys(nums).forEach(function(k){ nums[k].classList.toggle('sel',parseInt(k,10)===n); });
});
pal.appendChild(t);
nums[n]=t;
});
function rowSum(r){
var a=0;
for(var c=0;c<N;c++) a+=g[r*N+c];
return a;
}
function colSum(c){
var a=0;
for(var r=0;r<N;r++) a+=g[r*N+c];
return a;
}
function ok(){
var i;
for(i=0;i<N;i++) if(rowSum(i)!==SUM) return false;
for(i=0;i<N;i++) if(colSum(i)!==SUM) return false;
return true;
}
function tap(i){
if(done||given[i]) return;
if(g[i]){ delete used[g[i]]; g[i]=0; render(); return; }
if(sel===null) return;
g[i]=sel; used[sel]=1; sel=null;
Object.keys(nums).forEach(function(k){ nums[k].classList.remove('sel'); });
render();
if(g.every(function(v){ return v; })&&ok()){
done=true; say('Квадрат готов!','ok');
if(level>=1) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ level++; startLevel(); });
}
}
function render(){
cells.forEach(function(d,i){
d.textContent=g[i]||'';
if(given[i]) d.style.background='#1b2438';
else d.style.background=g[i]?'#16213e':'#111827';
d.style.color=given[i]?'#94a3b8':'#fbbf24';
d.style.opacity=given[i]?'.75':'1';
d.style.cursor=given[i]?'default':'pointer';
});
var i;
for(i=0;i<N;i++){
rowS[i].textContent=rowSum(i);
rowS[i].style.color=rowSum(i)===SUM?'#10b981':'#94a3b8';
}
for(i=0;i<N;i++){
colS[i].textContent=colSum(i);
colS[i].style.color=colSum(i)===SUM?'#10b981':'#94a3b8';
}
Object.keys(nums).forEach(function(k){ nums[k].disabled=!!used[k]; });
var left=0;
for(i=0;i<TOTAL;i++) if(!given[i]&&!g[i]) left++;
s.set('p',left);
}
render(); say('');
}
startLevel();
}
/* 28 — ледяные огни */
var FLOW_LEVELS=[
{n:5,pairs:[{c:'#ef4444',a:0,b:11},{c:'#38bdf8',a:3,b:18},{c:'#10b981',a:12,b:24}]},
{n:6,pairs:[{c:'#ef4444',a:0,b:10},{c:'#38bdf8',a:6,b:12},{c:'#10b981',a:17,b:35},{c:'#fbbf24',a:18,b:33}]},
{n:7,pairs:[{c:'#ef4444',a:0,b:16},{c:'#38bdf8',a:3,b:10},{c:'#10b981',a:17,b:24},{c:'#fbbf24',a:21,b:42},{c:'#a855f7',a:31,b:48}]}
];
