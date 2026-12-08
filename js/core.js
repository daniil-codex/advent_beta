/* ═════════ 0. СЛУЖЕБНОЕ ═════════ */
var overrideDay=null, isReplay=false, lastDoor=null, currentDay=1;
var openedDays=[], earnedStars=[];
var adventYear=new Date().getFullYear();
window.setDay=function(d){
overrideDay=(typeof d==='number')?d:32;
closeModal(); createGrid(); updateProgress();
return 'Открыто дней: '+(overrideDay===32?'все 31':overrideDay);
};
window.clearProgress=function(){
try{
localStorage.removeItem('adventProgress');
localStorage.removeItem('adventOpened');
localStorage.removeItem('adventEarnedStars');
}catch(e){}
openedDays=[]; earnedStars=[];
closeModal(); createGrid(); updateProgress();
return 'Прогресс сброшен';
};
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function ri(a,b){ return a+Math.floor(Math.random()*(b-a+1)); }
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
function shuffle(a){
a=a.slice();
for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=a[i]; a[i]=a[j]; a[j]=t; }
return a;
}
function flat2(m){ var o=[],i,j; for(i=0;i<m.length;i++) for(j=0;j<m[i].length;j++) o.push(m[i][j]); return o; }
function mk(tag,cls,html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }
function alive(n){ return !!(n&&document.body.contains(n)); }
var cleanupFns=[];
function onCleanup(fn){ cleanupFns.push(fn); }
function runCleanups(){ for(var i=0;i<cleanupFns.length;i++){ try{ cleanupFns[i](); }catch(e){} } cleanupFns=[]; }
function gameInterval(fn,ms){ var id=setInterval(fn,ms); onCleanup(function(){ clearInterval(id); }); return id; }
function gameTimeout(fn,ms){ var id=setTimeout(fn,ms); onCleanup(function(){ clearTimeout(id); }); return id; }
function bind(n,ev,fn,o){ n.addEventListener(ev,fn,o); onCleanup(function(){ n.removeEventListener(ev,fn,o); }); }
function rr(g,x,y,w,h,r){
g.beginPath();
g.moveTo(x+r,y);
g.lineTo(x+w-r,y); g.quadraticCurveTo(x+w,y,x+w,y+r);
g.lineTo(x+w,y+h-r); g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
g.lineTo(x+r,y+h); g.quadraticCurveTo(x,y+h,x,y+h-r);
g.lineTo(x,y+r); g.quadraticCurveTo(x,y,x+r,y);
g.closePath();
}
