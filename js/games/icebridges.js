function gIceBridges(day,door){
var LEVELS=[
{n:3,islands:[{x:0,y:0,need:1},{x:2,y:0,need:1},{x:1,y:1,need:2},{x:0,y:2,need:1},{x:2,y:2,need:1}]},
{n:4,islands:[{x:0,y:0,need:1},{x:1,y:1,need:2},{x:3,y:0,need:1},{x:0,y:3,need:1},{x:3,y:3,need:1},{x:2,y:2,need:2}]},
{n:5,islands:[{x:0,y:0,need:1},{x:2,y:0,need:2},{x:4,y:0,need:1},{x:1,y:2,need:2},{x:3,y:2,need:2},{x:0,y:4,need:1},{x:2,y:4,need:2},{x:4,y:4,need:1}]},
{n:5,islands:[{x:0,y:1,need:2},{x:1,y:3,need:1},{x:2,y:0,need:1},{x:2,y:2,need:4},{x:3,y:4,need:1},{x:4,y:1,need:2},{x:4,y:3,need:1}]},
{n:6,islands:[{x:0,y:2,need:2},{x:1,y:0,need:1},{x:2,y:3,need:2},{x:2,y:5,need:1},{x:3,y:1,need:2},{x:3,y:4,need:2},{x:4,y:0,need:1},{x:4,y:2,need:3},{x:5,y:3,need:2},{x:5,y:5,need:2}]}
];
var round=0;
var s=hud([['r','уровень','1 / 5','info'],['b','мосты','0','ok']]);
function startRound(){
clearRound();
var L=LEVELS[round],N=L.n,bridges={},done=false,selected=null;
s.set('r',(round+1)+' / '+LEVELS.length);
s.set('b','0');
var b=board();
var cs=fit(N,N,{max:80,reserve:40,gap:0});
var canvasSize=cs*N;
var wrap=mk('div');
wrap.style.cssText='position:relative;width:'+canvasSize+'px;height:'+canvasSize+'px;margin:0 auto;background:#111827;border-radius:12px;border:1px solid #374151;';
b.appendChild(wrap);
var dpr=Math.min(2,window.devicePixelRatio||1);
var cv=mk('canvas');
cv.width=canvasSize*dpr;
cv.height=canvasSize*dpr;
cv.style.cssText='width:100%;height:100%;cursor:pointer;touch-action:manipulation;';
wrap.appendChild(cv);
var g=cv.getContext('2d');
g.scale(dpr,dpr);
var msgBox=mk('div','g-msg','');
msgBox.style.marginTop='10px';
msgBox.style.marginBottom='0';
b.appendChild(msgBox);
function showMsg(text,tone){
msgBox.textContent=text;
msgBox.className='g-msg'+(tone?' '+tone:'');
}
function pos(x,y){return [x*cs+cs/2,y*cs+cs/2];}
function getBridge(x1,y1,x2,y2){var k1=x1+','+y1+'-'+x2+','+y2;var k2=x2+','+y2+'-'+x1+','+y1;return bridges[k1]||bridges[k2]||0;}
function setBridge(x1,y1,x2,y2,val){var k1=x1+','+y1+'-'+x2+','+y2;var k2=x2+','+y2+'-'+x1+','+y1;if(val===0){delete bridges[k1];delete bridges[k2];}else{bridges[k1]=val;delete bridges[k2];}}
function getIslandBridges(x,y){var count=0;L.islands.forEach(function(is){if(is.x===x&&is.y===y)return;count+=getBridge(x,y,is.x,is.y);});return count;}
function draw(){
g.clearRect(0,0,canvasSize,canvasSize);
g.fillStyle='#111827';g.fillRect(0,0,canvasSize,canvasSize);
g.strokeStyle='#1f2937';g.lineWidth=1;
for(var i=0;i<=N;i++){g.beginPath();g.moveTo(i*cs,0);g.lineTo(i*cs,canvasSize);g.stroke();g.beginPath();g.moveTo(0,i*cs);g.lineTo(canvasSize,i*cs);g.stroke();}
g.strokeStyle='#38bdf8';g.lineWidth=6;g.lineCap='round';
for(var key in bridges){var parts=key.split('-');var p1=parts[0].split(',').map(Number);var p2=parts[1].split(',').map(Number);var c1=pos(p1[0],p1[1]);var c2=pos(p2[0],p2[1]);g.beginPath();g.moveTo(c1[0],c1[1]);g.lineTo(c2[0],c2[1]);g.stroke();}
L.islands.forEach(function(is){var c=pos(is.x,is.y);var current=getIslandBridges(is.x,is.y);var isOk=current===is.need;var isOver=current>is.need;
var fillColor=isOver?'#7f1d1d':(isOk?'#064e3b':'#1f2937');
var strokeColor=(selected===is)?'#fbbf24':(isOver?'#ef4444':(isOk?'#10b981':'#6366f1'));
g.fillStyle=fillColor;g.strokeStyle=strokeColor;g.lineWidth=(selected===is)?4:2;
g.beginPath();g.arc(c[0],c[1],cs*0.38,0,6.284);g.fill();g.stroke();
g.fillStyle=isOver?'#ef4444':(isOk?'#10b981':'#f8fafc');
g.font='bold '+Math.floor(cs*0.32)+'px "Comfortaa", sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(is.need,c[0],c[1]);});
}
function allGreen(){
var ok=true;
L.islands.forEach(function(is){if(getIslandBridges(is.x,is.y)!==is.need)ok=false;});
return ok;
}
function hasIslandBetween(a,b){
var blocked=false;
var ax=a.x,ay=a.y,bx=b.x,by=b.y;
var dx=bx-ax,dy=by-ay;
var steps=Math.max(Math.abs(dx),Math.abs(dy));
if(steps<=1)return false;
for(var i=1;i<steps;i++){
var cx=ax+(dx*i/steps);
var cy=ay+(dy*i/steps);
if(Math.abs(cx-Math.round(cx))>0.001||Math.abs(cy-Math.round(cy))>0.001)continue;
var rx=Math.round(cx),ry=Math.round(cy);
L.islands.forEach(function(mid){
if(mid===a||mid===b)return;
if(mid.x===rx&&mid.y===ry)blocked=true;
});
}
return blocked;
}
bind(cv,'click',function(e){
if(done)return;
var r=cv.getBoundingClientRect();var k=r.width/canvasSize;var mx=(e.clientX-r.left)/k;var my=(e.clientY-r.top)/k;
var clicked=null,minD=cs*0.5;
L.islands.forEach(function(is){var c=pos(is.x,is.y);var d=Math.hypot(c[0]-mx,c[1]-my);if(d<minD){minD=d;clicked=is;}});
if(!clicked){for(var key in bridges){var parts=key.split('-');var p1=parts[0].split(',').map(Number);var p2=parts[1].split(',').map(Number);var c1=pos(p1[0],p1[1]);var c2=pos(p2[0],p2[1]);var dx=c2[0]-c1[0],dy=c2[1]-c1[1];var len=Math.hypot(dx,dy);var t=((mx-c1[0])*dx+(my-c1[1])*dy)/(len*len);if(t<0.1||t>0.9)continue;var projX=c1[0]+t*dx;var projY=c1[1]+t*dy;var d=Math.hypot(projX-mx,projY-my);if(d<15){delete bridges[key];draw();checkWin();return;}}return;}
if(!selected){selected=clicked;draw();return;}
if(selected===clicked){selected=null;draw();return;}
if(hasIslandBetween(selected,clicked)){showMsg('Между островами есть другой остров','warn');selected=clicked;draw();return;}
var curVal=getBridge(selected.x,selected.y,clicked.x,clicked.y);
if(curVal){setBridge(selected.x,selected.y,clicked.x,clicked.y,0);}
else{setBridge(selected.x,selected.y,clicked.x,clicked.y,1);}
selected=null;draw();checkWin();
});
function checkWin(){
if(allGreen()&&!done){
done=true;
showMsg('Готово!','ok');
if(round>=LEVELS.length-1){gameTimeout(function(){finishDay(day,door);},850);}
else{nextBtn(stage,function(){round++;startRound();});}
}else{var count=0;for(var k in bridges){count+=bridges[k];}s.set('b',count);}
}
draw();checkWin();showMsg('Выбери льдину, затем вторую. Клик по мосту удаляет его.');
}
startRound();
}