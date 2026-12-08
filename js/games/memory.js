function gMemory(day,door){
var EMO=['🎁','🎄','⛄','🦌','🔔','❄️','⭐','🧦','🍬','🎅','🌟','🥇'];
var deck=shuffle(EMO.concat(EMO));
var first=null,lock=false,matched=0,moves=0;
var s=hud([['p','пары','0 / 12','ok'],['h','ходы','0','info']]);
var b=board();
var size=fit(6,6,{max:58});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat(6,'+size+'px)';
b.appendChild(gr);
deck.forEach(function(e){
var d=mk('div','g-cell','❔');
d.style.cssText='width:'+size+'px;height:'+size+'px;font-size:'+Math.floor(size*.5)+'px';
d.dataset.e=e;
d.dataset.open='0';
bind(d,'click',function(){
if(lock||d.dataset.open==='1'||d.dataset.done==='1') return;
d.textContent=e; d.dataset.open='1'; d.classList.add('on');
if(!first){ first=d; return; }
moves++; s.set('h',moves);
if(first.dataset.e===e){
first.dataset.done='1'; d.dataset.done='1';
first.classList.remove('on'); d.classList.remove('on');
first.classList.add('ok'); d.classList.add('ok');
matched++; s.set('p',matched+' / 12'); first=null;
if(matched===12){
say('Все пары!','ok');
gameTimeout(function(){ finishDay(day,door); },700);
}
} else {
lock=true;
var a=first,c=d;
first=null;
gameTimeout(function(){
a.textContent='❔'; c.textContent='❔';
a.dataset.open='0'; c.dataset.open='0';
a.classList.remove('on'); c.classList.remove('on');
lock=false;
},650);
}
});
gr.appendChild(d);
});
say('');
}
/* 13 — сапёр */
