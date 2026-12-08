function gBells(day,door){
var COLS=['#ef4444','#3b82f6','#10b981','#fbbf24'];
var ICONS=['fa-bell','fa-snowflake','fa-gift','fa-star'];
var round=1,seq=[],input=[],accept=false,nodes=[],st=null;
var s=hud([['r','раунд','1 / 3','info']]);
function build(){
clearRound();
var b=board();
var pads=mk('div','g-row');
pads.style.gap='11px';
b.appendChild(pads);
var ps=fit(4,1,{max:78,reserve:24,gap:11});
nodes=COLS.map(function(c,k){
var p=chip('<i class="fa-solid '+ICONS[k]+'"></i>');
p.style.cssText='width:'+ps+'px;height:'+ps+'px;border-radius:16px;background:'+c+';opacity:.42;border:none;font-size:'+Math.floor(ps*.38)+'px;color:#fff';
bind(p,'click',function(){ press(k); });
pads.appendChild(p);
return p;
});
st=mk('div','g-msg','Смотри…');
b.appendChild(st);
}
function flash(k,ms){
nodes[k].style.opacity='1';
nodes[k].style.boxShadow='0 0 24px '+COLS[k];
gameTimeout(function(){
if(alive(nodes[k])){ nodes[k].style.opacity='.42'; nodes[k].style.boxShadow='none'; }
},ms||320);
}
function play(){
accept=false; input=[];
st.textContent='Смотри…';
st.className='g-msg';
var i=0;
var id=gameInterval(function(){
if(!alive(st)){ clearInterval(id); return; }
if(i>=seq.length){
clearInterval(id);
accept=true;
st.textContent='Твой ход';
st.className='g-msg ok';
return;
}
flash(seq[i]); i++;
},600);
}
function press(k){
if(!accept) return;
flash(k,230);
input.push(k);
if(input[input.length-1]!==seq[input.length-1]){
accept=false;
st.textContent='Ошибка';
st.className='g-msg bad';
gameTimeout(start,1100);
return;
}
if(input.length===seq.length){
accept=false;
if(round>=3){
st.textContent='Готово!';
st.className='g-msg ok';
gameTimeout(function(){ finishDay(day,door); },650);
return;
}
round++;
s.set('r',round+' / 3');
st.textContent='Раунд пройден';
st.className='g-msg ok';
nextBtn(stage,start);
}
}
function start(){
build();
seq=[];
for(var i=0;i<round+3;i++) seq.push(ri(0,3));
gameTimeout(play,550);
}
start();
}
/* 15 — 2048 */
