function gSlide(day,door){
var N=4,n=16,tiles=[],moves=0,done=false,hist=[];
for(var i=1;i<n;i++) tiles.push(i);
tiles.push(0);
function nb(i){
var x=i%N,y=Math.floor(i/N),o=[];
if(x>0) o.push(i-1);
if(x<N-1) o.push(i+1);
if(y>0) o.push(i-N);
if(y<N-1) o.push(i+N);
return o;
}
function solved(){
for(var q=0;q<n-1;q++) if(tiles[q]!==q+1) return false;
return true;
}
function mix(k){
var e=tiles.indexOf(0),prev=-1;
for(var z=0;z<k;z++){
var l=nb(e).filter(function(x){ return x!==prev; });
var p=l[ri(0,l.length-1)],t=tiles[e];
tiles[e]=tiles[p]; tiles[p]=t;
prev=e; e=p;
}
}
mix(26);
while(solved()) mix(6);
var s=hud([['m','ходы','0','info']]);
var b=board();
var size=fit(4,4,{max:78,reserve:52});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat(4,'+size+'px)';
b.appendChild(gr);
var cells=[];
for(var i2=0;i2<n;i2++) (function(i){
var d=mk('div','g-cell');
d.style.cssText='width:'+size+'px;height:'+size+'px;font-size:'+Math.floor(size*.42)+'px;font-weight:bold;color:#fbbf24';
bind(d,'click',function(){ tap(i); });
gr.appendChild(d); cells.push(d);
})(i2);
var ctr=mk('div','g-row g-mt');
var undo=btn('Отменить','g-sm ghost'); undo.style.flex='1';
var re=btn('Заново','g-sm ghost'); re.style.flex='1';
ctr.appendChild(undo); ctr.appendChild(re);
b.appendChild(ctr);
bind(undo,'click',function(){
if(done||!hist.length) return;
tiles=hist.pop(); moves--;
s.set('m',moves); render(); say('');
});
bind(re,'click',function(){
if(done) return;
tiles=[];
for(var q=1;q<n;q++) tiles.push(q);
tiles.push(0);
mix(26);
while(solved()) mix(6);
moves=0; hist=[];
s.set('m',0); render(); say('');
});
function tap(i){
if(done||!tiles[i]) return;
var em=tiles.indexOf(0);
if(nb(em).indexOf(i)<0) return;
hist.push(tiles.slice());
var t=tiles[i]; tiles[i]=tiles[em]; tiles[em]=t;
moves++; s.set('m',moves); render();
if(solved()){
done=true; say('Собрано!','ok');
gameTimeout(function(){ finishDay(day,door); },750);
}
}
function render(){
cells.forEach(function(c,i){
var v=tiles[i];
c.textContent=v||'';
c.style.background=v?(v%2?'#1f2937':'#24304f'):'#0b0f19';
c.style.borderColor=v?'#374151':'#1f2937';
});
}
render(); say('');
}
/* 2 — судоку */
