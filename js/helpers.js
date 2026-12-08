/* ═════════ 4. ХЕЛПЕРЫ ═════════ */
function space(reserve){
var mw=Math.min(470,window.innerWidth-20);
return { w:mw-62, h:window.innerHeight-222-(reserve||0) };
}
function fit(cols,rows,opt){
opt=opt||{};
var gap=(opt.gap==null)?4:opt.gap;
var m=space(opt.reserve);
var sw=(m.w-gap*(cols-1))/cols;
var sh=(m.h-gap*(rows-1))/rows;
var s=Math.min(sw,sh,opt.max||48);
return Math.max(opt.min||16,Math.floor(s));
}
function hud(items){
var bar=mk('div','g-hud'), map={};
items.forEach(function(it){
var cls='g-stat';
if(it[3]) cls+=' '+it[3];
var s=mk('div',cls,'<i>'+it[1]+'</i><b>'+it[2]+'</b>');
bar.appendChild(s);
map[it[0]]=s.querySelector('b');
map[it[0]+'_b']=s;
});
stage.appendChild(bar);
return {
set:function(k,v){ if(map[k]) map[k].textContent=v; },
tone:function(k,t){ if(map[k+'_b']) map[k+'_b'].className='g-stat'+(t?' '+t:''); }
};
}
function board(){ var b=mk('div','g-board'); stage.appendChild(b); return b; }
function say(t,tone){
var m=stage.querySelector('.g-msg');
if(!m){ m=mk('div','g-msg'); stage.appendChild(m); }
m.className='g-msg'+(tone?' '+tone:'');
m.innerHTML=t||'';
return m;
}
function btn(l,c){ return mk('button','btn'+(c?' '+c:''),l); }
function chip(l){ return mk('button','g-chip',l); }
function nextBtn(host,fn){
var b=btn('Далее','green');
b.onclick=function(){ b.disabled=true; fn(); };
host.appendChild(b);
scheduleFit();
return b;
}
function retryBtn(day,door){
var b=btn('Ещё раз','ghost');
b.onclick=function(){ launchGame(day,door); };
stage.appendChild(b);
scheduleFit();
return b;
}
function clearRound(){
var i,a=stage.querySelectorAll('.g-board');
for(i=0;i<a.length;i++) a[i].remove();
a=stage.querySelectorAll('.btn.green');
for(i=0;i<a.length;i++) if(a[i].textContent==='Далее') a[i].remove();
a=stage.querySelectorAll('.btn.ghost');
for(i=0;i<a.length;i++) if(a[i].textContent==='Ещё раз') a[i].remove();
}
function dpad(host,fn){
var pad=mk('div','g-row g-mt');
function dB(dx,dy,t){
var q=btn(t,'g-sm ghost');
q.style.cssText='width:54px;height:44px;padding:0;margin:0;font-size:1.2rem';
bind(q,'click',function(){ fn(dx,dy); });
return q;
}
pad.appendChild(dB(-1,0,'←'));
pad.appendChild(dB(0,-1,'↑'));
pad.appendChild(dB(0,1,'↓'));
pad.appendChild(dB(1,0,'→'));
host.appendChild(pad);
}
function arrowKeys(fn){
bind(document,'keydown',function(e){
var d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
if(d){ e.preventDefault(); fn(d[0],d[1]); }
});
}
var KB='ЙЦУКЕНГШЩЗХФЫВАПРОЛДЖЭЯЧСМИТЬБЮЁЪ'.split('');
function keyboard(host,onKey){
var wrap=mk('div','g-row g-mt');
wrap.style.gap='4px';
host.appendChild(wrap);
var kw=Math.max(21,Math.floor((space().w-40)/11));
var kh=Math.round(kw*1.15);
var keys={};
KB.forEach(function(c){
var t=chip(c);
t.style.cssText='width:'+kw+'px;height:'+kh+'px;padding:0;font-size:'+Math.max(12,Math.round(kw*.5))+'px';
bind(t,'click',function(){ onKey(c); });
wrap.appendChild(t);
keys[c]=t;
});
return keys;
}
