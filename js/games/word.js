function gWord(day,door){
var W=pick(['МОРОЗ','ПОСОХ','ОЛЕНИ','САНКИ','ГОРКА','ВЬЮГА','ИСКРА']);
var L=5,TRIES=6,row=0,cur=[],done=false;
var b=board();
var cs=fit(5,6,{max:46,reserve:150,gap:5});
var rows=mk('div');
rows.style.cssText='display:flex;flex-direction:column;gap:5px;align-items:center';
b.appendChild(rows);
var rn=[];
for(var t=0;t<TRIES;t++){
var r=mk('div','g-row');
r.style.gap='5px';
var cells=[];
for(var i=0;i<L;i++){
var d=mk('div','g-cell flat');
d.style.cssText='width:'+cs+'px;height:'+cs+'px;font-weight:bold;font-size:'+Math.floor(cs*.52)+'px';
r.appendChild(d); cells.push(d);
}
rows.appendChild(r); rn.push(cells);
}
var keys=keyboard(b,type);
var r2=mk('div','g-row g-mt');
var del=btn('⌫','g-sm ghost'); del.style.flex='1';
var go=btn('Проверить','g-sm warm'); go.style.flex='2'; go.disabled=true;
r2.appendChild(del); r2.appendChild(go);
b.appendChild(r2);
bind(del,'click',function(){ if(done||!cur.length) return; cur.pop(); paint(); });
bind(go,'click',submit);
bind(document,'keydown',function(e){
if(done) return;
if(e.key==='Backspace'){ cur.pop(); paint(); }
else if(e.key==='Enter'){ e.preventDefault(); submit(); }
else {
var c=e.key.toUpperCase();
if(KB.indexOf(c)>=0) type(c);
}
});
function type(c){ if(done||cur.length>=L) return; cur.push(c); paint(); }
function paint(){
rn[row].forEach(function(d,i){ d.textContent=cur[i]||''; });
go.disabled=cur.length!==L;
}
function submit(){
if(done||cur.length!==L) return;
var gs=cur.slice(),ans=W.split(''),mark=[],pool=ans.slice(),i;
for(i=0;i<L;i++) mark.push('absent');
gs.forEach(function(c,i){ if(c===ans[i]){ mark[i]='exact'; pool[i]=null; } });
gs.forEach(function(c,i){
if(mark[i]==='exact') return;
var j=pool.indexOf(c);
if(j>=0){ mark[i]='near'; pool[j]=null; }
});
rn[row].forEach(function(d,i){
var m=mark[i];
if(m==='exact') d.style.background='#10b981';
else if(m==='near') d.style.background='#f59e0b';
else d.style.background='#1f2937';
d.style.color=m==='absent'?'#94a3b8':'#052e21';
d.style.borderColor='transparent';
var k=keys[gs[i]];
if(k){
if(m==='exact'){ k.dataset.m='exact'; k.style.background='#10b981'; k.style.color='#052e21'; }
else if(m==='near'&&k.dataset.m!=='exact'){ k.dataset.m='near'; k.style.background='#f59e0b'; k.style.color='#052e21'; }
else if(!k.dataset.m){ k.dataset.m='absent'; k.style.background='#1f2937'; k.style.color='#94a3b8'; }
}
});
if(gs.join('')===W){
done=true;
go.style.display='none';
say(W,'ok');
gameTimeout(function(){ finishDay(day,door); },800);
return;
}
row++; cur=[];
if(row>=TRIES){
done=true;
go.style.display='none';
say(W,'warn');
retryBtn(day,door);
return;
}
paint(); say('');
}
paint(); say('');
}
/* 17 — шары */
