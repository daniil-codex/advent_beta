function gCipher(day,door){
var PHRASES=['ДЕД МОРОЗ','С НОВЫМ ГОДОМ','ПОД ЁЛКОЙ ПОДАРКИ'];
var REVEAL=[2,2,1];
var round=0;
var s=hud([['r','фраза','1 / 3','info'],['a','буквы','0','info'],['c','проверки','0','warn']]);
function startRound(){
clearRound();
var host=board(),PHRASE=PHRASES[round];
s.set('r',(round+1)+' / 3');
s.set('c',0);
var letters=[];
PHRASE.replace(/ /g,'').split('').forEach(function(c){
if(letters.indexOf(c)<0) letters.push(c);
});
var SYM=['❄','★','✦','❉','✿','◆','▲','●','✚','❋'];
var map={};
shuffle(SYM).slice(0,letters.length).forEach(function(sm,i){ map[letters[i]]=sm; });
var assign={},locked={};
shuffle(letters).slice(0,REVEAL[round]).forEach(function(l){
assign[map[l]]=l;
locked[map[l]]=1;
});
var selSym=null,done=false,checks=0;
var line=mk('div','cipher-line');
host.appendChild(line);
var slots=[];
PHRASE.split(' ').forEach(function(word){
var wd=mk('div','cipher-word');
line.appendChild(wd);
word.split('').forEach(function(ch){
var sym=map[ch],d=mk('div');
d.style.width='34px';
var top=mk('div','',sym);
top.style.cssText='font-size:1.2rem;color:#7dd3fc;cursor:pointer';
var bot=mk('div','','·');
bot.style.cssText='height:29px;border-bottom:2px solid #4b5563;font-weight:bold;font-size:1.12rem;line-height:27px;border-radius:4px;transition:box-shadow .2s';
d.appendChild(top); d.appendChild(bot);
wd.appendChild(d);
bind(top,'click',function(){
if(done) return;
selSym=sym;
slots.forEach(function(q){ q.top.style.textShadow=q.sym===sym?'0 0 12px #fbbf24':'none'; });
});
slots.push({sym:sym,ch:ch,top:top,bot:bot});
});
});
keyboard(host,function(l){
if(done) return;
if(!selSym){ say('Выбери значок','warn'); return; }
if(locked[selSym]){ say('Это подсказка','warn'); return; }
assign[selSym]=l;
var next=null;
slots.forEach(function(q){ if(!next&&!locked[q.sym]&&!assign[q.sym]) next=q.sym; });
selSym=next;
slots.forEach(function(q){ q.top.style.textShadow=q.sym===selSym?'0 0 12px #fbbf24':'none'; });
paint();
if(slots.every(function(q){ return assign[q.sym]===q.ch; })) win();
});
var r2=mk('div','g-row g-mt');
var del=btn('⌫ Стереть','g-sm ghost'); del.style.flex='1';
var go=btn('Проверить','g-sm warm'); go.style.flex='2';
r2.appendChild(del); r2.appendChild(go);
host.appendChild(r2);
bind(del,'click',function(){
if(done||!selSym||locked[selSym]) return;
delete assign[selSym];
paint();
});
bind(go,'click',function(){
if(done) return;
checks++;
s.set('c',checks);
var bad=0,empty=0;
slots.forEach(function(q){
var v=assign[q.sym];
q.bot.style.boxShadow='none';
if(!v){ empty++; return; }
if(v===q.ch) q.bot.style.boxShadow='0 0 0 2px #10b981';
else { bad++; q.bot.style.boxShadow='0 0 0 2px #ef4444'; }
});
gameTimeout(function(){
slots.forEach(function(q){ if(alive(q.bot)) q.bot.style.boxShadow='none'; });
},1500);
if(!bad&&!empty){ win(); return; }
if(bad) say('Ошибок: '+bad,'warn');
else say('Пустых: '+empty,'warn');
});
function win(){
if(done) return;
done=true;
go.style.display='none';
say(PHRASE,'ok');
if(round>=2) gameTimeout(function(){ finishDay(day,door); },900);
else nextBtn(stage,function(){ round++; startRound(); });
}
function paint(){
slots.forEach(function(q){
var v=assign[q.sym];
q.bot.textContent=v||'·';
if(locked[q.sym]) q.bot.style.color='#fbbf24';
else q.bot.style.color=v?'#f8fafc':'#94a3b8';
});
s.set('a',Object.keys(assign).length+' / '+letters.length);
}
paint(); say('');
}
startRound();
}
/* 26 — ханой */
