function gGarland(day,door){
var SIZES=[3,4,5],round=0;
var s=hud([['r','раунд','1 / 3','info'],['l','горит','1 / 9','warn']]);
function startRound(){
clearRound();
var N=SIZES[round],total=N*N;
s.set('r',(round+1)+' / 3');
var b=board();
var core=garlandCore(b,N,function(){
say('Гирлянда горит!','ok');
if(round>=2) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ round++; startRound(); });
});
function upd(){ s.set('l',core.render()+' / '+total); }
var cs=b.querySelectorAll('.g-cell');
for(var i=0;i<cs.length;i++) bind(cs[i],'click',function(){ gameTimeout(upd,0); });
upd(); say('');
}
startRound();
}
/* 24 — сани в пробке */
var RUSH_LEVELS=[
{exit:2,cars:[{x:0,y:2,l:2,d:'H',me:1},{x:3,y:1,l:2,d:'V'},{x:5,y:0,l:3,d:'V'},{x:0,y:5,l:2,d:'H'},{x:2,y:4,l:3,d:'H'},{x:0,y:0,l:2,d:'V'}]},
{exit:2,cars:[{x:1,y:2,l:2,d:'H',me:1},{x:3,y:0,l:3,d:'V'},{x:4,y:0,l:2,d:'H'},{x:2,y:3,l:2,d:'H'},{x:4,y:2,l:2,d:'V'},{x:4,y:5,l:2,d:'H'},{x:5,y:1,l:2,d:'V'},{x:0,y:5,l:2,d:'H'},{x:0,y:0,l:2,d:'V'}]},
{exit:2,cars:[{x:0,y:2,l:2,d:'H',me:1},{x:2,y:1,l:2,d:'V'},{x:3,y:2,l:3,d:'V'},{x:2,y:0,l:2,d:'H'},{x:2,y:5,l:2,d:'H'},{x:0,y:4,l:2,d:'V'},{x:4,y:2,l:2,d:'V'},{x:5,y:2,l:2,d:'V'},{x:1,y:4,l:2,d:'H'}]}
];
