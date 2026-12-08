function gIce(day,door){
var N=12;
var speed=230;
var snake=[{x:1,y:6}];
var dir={x:1,y:0};
var nextDir={x:1,y:0};
var food={x:9,y:6};
var score=0,target=10;
var gameOver=false,won=false;
var timer=null;
var s=hud([['s','собрано','0 / 10','ok'],['l','длина','1','info']]);
var b=board();
var cv=mk('canvas');
cv.width=360;
cv.height=360;
cv.style.cssText='width:100%;max-width:360px;height:auto;display:block;margin:0 auto;border-radius:12px;background:#111827;touch-action:none;';
b.appendChild(cv);
var ctx=cv.getContext('2d');
var cell=30;
function spawnFood(){
var free=[];
for(var y=1;y<N-1;y++)for(var x=1;x<N-1;x++){
if(!snake.some(function(s){return s.x===x&&s.y===y;}))free.push({x:x,y:y});
}
if(free.length)food=free[Math.floor(Math.random()*free.length)];
}
function draw(){
ctx.clearRect(0,0,360,360);
ctx.strokeStyle='#1f2937';
ctx.lineWidth=1;
for(var i=0;i<=N;i++){
ctx.beginPath();ctx.moveTo(i*cell,0);ctx.lineTo(i*cell,360);ctx.stroke();
ctx.beginPath();ctx.moveTo(0,i*cell);ctx.lineTo(360,i*cell);ctx.stroke();
}
if(!won){
ctx.fillStyle='#fbbf24';
ctx.font='20px sans-serif';
ctx.textAlign='center';
ctx.textBaseline='middle';
ctx.fillText('🎁',food.x*cell+cell/2,food.y*cell+cell/2);
}
snake.forEach(function(seg,i){
if(i===0){
ctx.fillStyle='#047857';
}else{
ctx.fillStyle='#10b981';
}
ctx.beginPath();
ctx.roundRect(seg.x*cell+2,seg.y*cell+2,cell-4,cell-4,5);
ctx.fill();
});
}
function move(){
if(gameOver||won)return;
dir=nextDir;
var head={x:snake[0].x+dir.x,y:snake[0].y+dir.y};
if(head.x<0||head.x>=N||head.y<0||head.y>=N){
gameOver=true;
clearInterval(timer);
say('Врезался в стену!','bad');
retryBtn(day,door);
return;
}
if(snake.some(function(s){return s.x===head.x&&s.y===head.y;})){
gameOver=true;
clearInterval(timer);
say('Съел свой хвост!','bad');
retryBtn(day,door);
return;
}
snake.unshift(head);
if(head.x===food.x&&head.y===food.y){
score++;
s.set('s',score+' / '+target);
if(score>=target){
won=true;
clearInterval(timer);
draw();
say('Собрано 10 подарков!','ok');
gameTimeout(function(){finishDay(day,door);},150);
return;
}
spawnFood();
}else{
snake.pop();
}
s.set('l',snake.length);
draw();
}
function changeDir(dx,dy){
if((dx===-1&&dir.x===1)||(dx===1&&dir.x===-1)||(dy===-1&&dir.y===1)||(dy===1&&dir.y===-1))return;
nextDir={x:dx,y:dy};
}
bind(document,'keydown',function(e){
if(e.key==='ArrowUp'){e.preventDefault();changeDir(0,-1);}
else if(e.key==='ArrowDown'){e.preventDefault();changeDir(0,1);}
else if(e.key==='ArrowLeft'){e.preventDefault();changeDir(-1,0);}
else if(e.key==='ArrowRight'){e.preventDefault();changeDir(1,0);}
});
var sx=0,sy=0,tracking=false;
bind(cv,'pointerdown',function(e){
sx=e.clientX;
sy=e.clientY;
tracking=true;
if(cv.setPointerCapture){try{cv.setPointerCapture(e.pointerId);}catch(err){}}
},{passive:true});
bind(cv,'pointermove',function(e){
if(!tracking)return;
var dx=e.clientX-sx;
var dy=e.clientY-sy;
if(Math.abs(dx)<20&&Math.abs(dy)<20)return;
if(Math.abs(dx)>Math.abs(dy)){
changeDir(dx>0?1:-1,0);
}else{
changeDir(0,dy>0?1:-1);
}
sx=e.clientX;
sy=e.clientY;
},{passive:true});
bind(cv,'pointerup',function(){
tracking=false;
},{passive:true});
bind(cv,'pointercancel',function(){
tracking=false;
},{passive:true});
draw();
timer=gameInterval(move,speed);
say('Води пальцем по экрану, чтобы поворачивать. Собери 10 подарков.');
}
