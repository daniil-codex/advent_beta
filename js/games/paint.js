function gPaint(day,door){
var PICS=[
{name:'Ёлка',g:[[5,5,5,1,1,5,5,5],[5,5,5,2,2,5,5,5],[5,5,2,2,2,2,5,5],[5,2,2,3,3,2,2,5],[5,2,3,2,2,3,2,5],[2,2,2,2,2,2,2,2],[5,5,5,4,4,5,5,5],[6,6,6,4,4,6,6,6]]},
{name:'Снеговик',g:[[5,5,5,5,5,5,5,5],[5,5,4,4,4,4,5,5],[5,5,3,6,6,3,5,5],[5,5,6,1,1,6,5,5],[5,6,6,6,6,6,6,5],[5,6,6,3,3,6,6,5],[5,6,3,3,3,3,6,5],[6,6,6,6,6,6,6,6]]}
];
var COLORS={1:'#fbbf24',2:'#10b981',3:'#ef4444',4:'#8b5a2b',5:'#3b82f6',6:'#e2e8f0'};
var NAMES={1:'жёлтый',2:'зелёный',3:'красный',4:'коричневый',5:'синий',6:'белый'};
var N=8,round=0;
var s=hud([['p','картинка','1 / 2','info'],['f','закрашено','0 / 64','ok']]);
function startRound(){
clearRound();
var pic=PICS[round],flat=flat2(pic.g);
var used=[];
flat.forEach(function(v){ if(used.indexOf(v)<0) used.push(v); });
used.sort();
var sel=used[0],painted=0,done=false;
s.set('p',(round+1)+' / 2');
s.set('f','0 / 64');
var b=board();
var pal=mk('div','g-row');
pal.style.marginBottom='8px';
b.appendChild(pal);
var chips={};
used.forEach(function(k){
var t=chip(String(k));
t.style.cssText='width:48px;height:42px;padding:0;font-size:1.05rem;background:'+COLORS[k]+';color:#08111f;border-color:rgba(255,255,255,.25)';
bind(t,'click',function(){ sel=k; mark(); say(''); });
pal.appendChild(t); chips[k]=t;
});
function mark(){ used.forEach(function(k){ chips[k].classList.toggle('sel',k===sel); }); }
mark();
var cs=fit(N,N,{max:46,reserve:56,gap:3});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat('+N+','+cs+'px)';
gr.style.gap='3px';
b.appendChild(gr);
for(var i=0;i<N*N;i++) (function(i){
var v=flat[i];
var d=mk('div','paint-cell',String(v));
d.style.cssText='width:'+cs+'px;height:'+cs+'px;font-size:'+Math.floor(cs*.38)+'px';
bind(d,'click',function(){
if(done) return;
if(d.classList.contains('done')) return;
if(v!==sel){
d.style.animation='shake .3s ease';
gameTimeout(function(){ if(alive(d)) d.style.animation=''; },320);
say('Нужен '+NAMES[v],'warn');
return;
}
d.classList.add('done');
d.style.background=COLORS[v];
d.textContent='';
painted++;
s.set('f',painted+' / 64');
say('');
if(painted===64){
done=true;
say(pic.name+' готова!','ok');
if(round>=1) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ round++; startRound(); });
}
});
gr.appendChild(d);
})(i);
say('');
}
startRound();
}
/* 20 — маршрут 9×9 */
