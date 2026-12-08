function gPour(day,door){
var rounds=[
{caps:[7,5,2],start:[7,0,0],target:3},
{caps:[9,6,4],start:[9,0,0],target:7},
{caps:[8,5,3],start:[8,0,0],target:4}
];
var round=0;
var s=hud([['r','задача','1 / 3','info'],['t','нужно','3 л','warn']]);
function startRound(){
clearRound();
var cfg=rounds[round];
var jugs=cfg.start.slice(),sel=-1,done=false,hist=[];
s.set('r',(round+1)+' / 3');
s.set('t',cfg.target+' л');
var b=board();
var jh=clamp(space(52).h-26,90,140);
var row=mk('div','g-row');
row.style.alignItems='flex-end';
b.appendChild(row);
var nodes=[];
cfg.caps.forEach(function(cap,i){
var wrap=mk('div','jug-wrap');
var j=mk('div','jug'),w=mk('div','jug-w'),l=mk('div','jug-l');
j.style.height=jh+'px';
j.appendChild(w); j.appendChild(l);
bind(j,'click',function(){ pickJug(i); });
wrap.appendChild(j);
var capL=mk('div','',cap+' л');
capL.style.cssText='font-size:.78rem;color:#94a3b8;margin-top:5px';
wrap.appendChild(capL);
row.appendChild(wrap);
nodes.push({j:j,w:w,l:l});
});
var ctr=mk('div','g-row g-mt');
var undo=btn('Отменить','g-sm ghost'); undo.style.flex='1';
var reset=btn('Сначала','g-sm ghost'); reset.style.flex='1';
ctr.appendChild(undo); ctr.appendChild(reset);
b.appendChild(ctr);
function pickJug(i){
if(done) return;
if(sel<0){
if(!jugs[i]){ say('Пусто','warn'); return; }
sel=i; render(); say('');
return;
}
if(sel===i){ sel=-1; render(); say(''); return; }
var amt=Math.min(jugs[sel],cfg.caps[i]-jugs[i]);
if(amt<=0){ say('Нет места','warn'); return; }
hist.push(jugs.slice());
jugs[sel]-=amt; jugs[i]+=amt; sel=-1;
render();
if(jugs.indexOf(cfg.target)>=0){
done=true; say('Отмерено!','ok');
if(round>=2) gameTimeout(function(){ finishDay(day,door); },800);
else nextBtn(stage,function(){ round++; startRound(); });
} else say('');
}
bind(undo,'click',function(){
if(done||!hist.length) return;
jugs=hist.pop(); sel=-1; render(); say('');
});
bind(reset,'click',function(){
if(done) return;
jugs=cfg.start.slice(); sel=-1; hist=[];
render(); say('');
});
function render(){
nodes.forEach(function(n,i){
n.w.style.height=(jugs[i]/cfg.caps[i]*100)+'%';
n.l.textContent=jugs[i]+' / '+cfg.caps[i];
n.j.classList.toggle('sel',sel===i);
n.l.style.color=jugs[i]===cfg.target?'#10b981':'#f8fafc';
});
}
render(); say('');
}
startRound();
}
/* 10 — весы */
