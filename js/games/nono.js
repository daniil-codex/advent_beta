function gNono(day,door){
var LEVELS=[
{n:'снежинка',max:46,g:[[0,0,1,0,0],[1,0,1,0,1],[0,1,1,1,0],[1,0,1,0,1],[0,0,1,0,0]]},
{n:'ёлка',max:42,g:[[0,0,1,1,0,0],[0,1,1,1,1,0],[0,0,1,1,0,0],[0,1,1,1,1,0],[1,1,1,1,1,1],[0,0,1,1,0,0]]},
{n:'звезда',max:38,g:[[0,0,0,1,0,0,0],[0,0,1,1,1,0,0],[0,1,1,1,1,1,0],[1,1,1,1,1,1,1],[0,1,1,1,1,1,0],[0,1,0,0,0,1,0],[1,0,0,0,0,0,1]]}
];
var level=0;
var s=hud([['u','уровень','1 / 3','info'],['f','закрашено','0','warn']]);
function startLevel(){
clearRound();
var L=LEVELS[level],N=L.g.length,sol=flat2(L.g);
var target=sol.filter(Boolean).length;
var rowNeed=L.g.map(function(r){ return r.reduce(function(a,b){ return a+b; },0); });
var colNeed=[];
for(var x=0;x<N;x++){
var sum=0;
for(var y=0;y<N;y++) sum+=L.g[y][x];
colNeed.push(sum);
}
var grid=[];
for(var q=0;q<N*N;q++) grid.push(0);
var cs=Math.min(L.max,fit(N+1,N+1,{max:44,reserve:56,gap:5}));
var done=false;
s.set('u',(level+1)+' / 3');
s.set('f','0 / '+target);
var b=board();
var wrap=mk('div');
wrap.style.cssText='display:grid;grid-template-columns:auto repeat('+N+','+cs+'px);gap:5px;justify-content:center;align-items:end';
wrap.appendChild(mk('div'));
var colNodes=[];
colNeed.forEach(function(n){
var d=mk('div','nono-clue',String(n));
d.style.textAlign='center';
d.style.paddingBottom='3px';
wrap.appendChild(d); colNodes.push(d);
});
var cells=[],rowNodes=[];
for(var y2=0;y2<N;y2++){
var rl=mk('div','nono-clue',String(rowNeed[y2]));
rl.style.cssText='display:flex;align-items:center;justify-content:flex-end;padding-right:7px';
wrap.appendChild(rl); rowNodes.push(rl);
for(var x2=0;x2<N;x2++) (function(i){
var d=mk('div','g-cell');
d.style.cssText='width:'+cs+'px;height:'+cs+'px';
bind(d,'click',function(){
if(done) return;
clearMarks();
var filled=grid.filter(function(v){ return v===1; }).length;
if(grid[i]===0&&filled>=target){ say('Лимит клеток','warn'); return; }
grid[i]=(grid[i]===1)?0:1;
paint(i); count();
});
wrap.appendChild(d); cells.push(d);
})(y2*N+x2);
}
b.appendChild(wrap);
var check=btn('Проверить','warm');
b.appendChild(check);
function clearMarks(){ cells.forEach(function(c){ c.classList.remove('err'); }); }
function rowNow(y){
var n=0;
for(var x=0;x<N;x++) if(grid[y*N+x]===1) n++;
return n;
}
function colNow(x){
var n=0;
for(var y=0;y<N;y++) if(grid[y*N+x]===1) n++;
return n;
}
function allOk(){
for(var y=0;y<N;y++) if(rowNow(y)!==rowNeed[y]) return false;
for(var x=0;x<N;x++) if(colNow(x)!==colNeed[x]) return false;
return true;
}
bind(check,'click',function(){
if(done) return;
clearMarks();
if(allOk()){ win(); return; }
var extra=0;
for(var i=0;i<N*N;i++) if(grid[i]===1&&sol[i]===0){ cells[i].classList.add('err'); extra++; }
if(extra) say('Лишних: '+extra,'warn');
else say('Лишних нет — не хватает закраски','warn');
});
function paint(i){
cells[i].className='g-cell'+(grid[i]===1?' on':'');
cells[i].style.cssText='width:'+cs+'px;height:'+cs+'px';
cells[i].textContent='';
}
function count(){
var f=grid.filter(function(v){ return v===1; }).length;
s.set('f',f+' / '+target);
rowNeed.forEach(function(n,y){ rowNodes[y].style.color=rowNow(y)===n?'#10b981':'#7dd3fc'; });
colNeed.forEach(function(n,x){ colNodes[x].style.color=colNow(x)===n?'#10b981':'#7dd3fc'; });
if(f===target&&allOk()) win();
}
function win(){
if(done) return;
done=true;
clearMarks();
check.style.display='none';
say('Узор готов!','ok');
if(level>=2) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ level++; startLevel(); });
}
count(); say('');
}
startLevel();
}
/* 12 — мемори */
