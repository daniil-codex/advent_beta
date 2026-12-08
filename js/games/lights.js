function gLights(day,door){
var N=3,g=[];
for(var q=0;q<9;q++) g.push(false);
function tg(i){
var x=i%N,y=Math.floor(i/N);
[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){
var nx=x+d[0],ny=y+d[1];
if(nx>=0&&nx<N&&ny>=0&&ny<N){ var k=ny*N+nx; g[k]=!g[k]; }
});
}
shuffle([0,1,2,3,4,5,6,7,8]).slice(0,4).forEach(tg);
var moves=0,done=false;
var s=hud([['m','ходы','0','info'],['l','горит','9','warn']]);
var b=board();
var size=fit(3,3,{max:88});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat(3,'+size+'px)';
b.appendChild(gr);
var cells=[];
for(var i=0;i<9;i++) (function(i){
var c=mk('div','g-cell');
c.style.cssText='width:'+size+'px;height:'+size+'px;font-size:'+Math.floor(size*.44)+'px';
bind(c,'click',function(){
if(done) return;
tg(i); moves++; s.set('m',moves); render();
if(g.every(function(v){ return !v; })){
done=true; say('Погашены!','ok');
gameTimeout(function(){ finishDay(day,door); },650);
}
});
gr.appendChild(c); cells.push(c);
})(i);
function render(){
var l=0;
cells.forEach(function(c,i){
c.classList.toggle('on',g[i]);
c.textContent=g[i]?'💡':'';
if(g[i]) l++;
});
s.set('l',l);
}
render(); say('');
}
/* 7 — сокобан */
var SOKO_LEVELS=[
['#######','#....T#','#.....#','#.PB..#','#.....#','#######'],
['#######','#T....#','#..B..#','#..P..#','#..B..#','#....T#','#######'],
['#######','#T...T#','#.....#','#.BPB.#','#..B..#','#..T..#','#######']
];
