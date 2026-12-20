function gCross(day,door){
var round=0;
var s=hud([['r','раунд','1 / 3','info'],['f','буквы','0','info']]);
function startRound(){
clearRound();
var cfg=CROSS_ROUNDS[round],W=cfg.w,H=cfg.h;
var sol={},white={},nums={},wordCells=[],wordNum=[];
cfg.words.forEach(function(wd,wi){
var cells=[];
for(var k=0;k<wd.w.length;k++){
var i=(wd.y+(wd.d==='V'?k:0))*W+(wd.x+(wd.d==='H'?k:0));
sol[i]=wd.w[k];
white[i]=1;
cells.push(i);
if(k===0&&nums[i]===undefined) nums[i]=wi+1;
}
wordCells.push(cells);
wordNum.push(nums[cells[0]]);
});
var keysWhite=Object.keys(white).map(function(v){ return parseInt(v,10); }).sort(function(a,b){ return a-b; });
var total=keysWhite.length;
var values={},sel=keysWhite[0],dir='H',done=false;
s.set('r',(round+1)+' / 3');
s.set('f','0 / '+total);
var b=board();
var cs=fit(W,H,{max:48,reserve:252,gap:3});
var gr=mk('div','g-grid');
gr.style.gridTemplateColumns='repeat('+W+','+cs+'px)';
gr.style.gap='3px';
b.appendChild(gr);
var cells=[];
for(var i2=0;i2<W*H;i2++) (function(i){
var d=mk('div','g-cell'+(white[i]?' cross-cell':' flat'));
d.style.cssText='width:'+cs+'px;height:'+cs+'px;font-size:'+Math.floor(cs*.48)+'px;font-weight:bold';
if(!white[i]){
d.style.background='#0b0f19';
d.style.borderColor='#141c2e';
d.style.cursor='default';
} else {
if(nums[i]!==undefined) d.appendChild(mk('span','cross-num',String(nums[i])));
d.appendChild(mk('span','lt',''));
bind(d,'click',function(){ clickCell(i); });
}
gr.appendChild(d); cells.push(d);
})(i2);
var cg=mk('div','clue-grid');
b.appendChild(cg);
var clueNodes=[];
['H','V'].forEach(function(dd){
var col=mk('div');
col.appendChild(mk('div','clue-h',dd==='H'?'По горизонтали':'По вертикали'));
cfg.words.forEach(function(wd,wi){
if(wd.d!==dd) return;
var c=mk('div','clue-item','<b>'+wordNum[wi]+'.</b> '+wd.clue);
bind(c,'click',function(){ sel=wordCells[wi][0]; dir=wd.d; render(); });
col.appendChild(c);
clueNodes[wi]=c;
});
cg.appendChild(col);
});
keyboard(b,type);
var r2=mk('div','g-row g-mt');
var del=btn('⌫','g-sm ghost'); del.style.flex='1';
var go=btn('Проверить','g-sm warm'); go.style.flex='2';
r2.appendChild(del); r2.appendChild(go);
b.appendChild(r2);
bind(del,'click',backspace);
bind(go,'click',check);
bind(document,'keydown',function(e){
if(done) return;
if(e.key==='Backspace'){ e.preventDefault(); backspace(); return; }
if(e.key==='Enter'){ e.preventDefault(); toggleDir(); return; }
var d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
if(d){
e.preventDefault();
var x=sel%W,y=Math.floor(sel/W);
for(var k=1;k<Math.max(W,H);k++){
var nx=x+d[0]*k,ny=y+d[1]*k;
if(nx<0||nx>=W||ny<0||ny>=H) break;
if(white[ny*W+nx]){ sel=ny*W+nx; dir=(d[0]!==0?'H':'V'); render(); break; }
}
return;
}
var c=e.key.toUpperCase();
if(c.length===1&&KB.indexOf(c)>=0) type(c);
});
function wordsAt(i){
var o=[];
cfg.words.forEach(function(wd,wi){ if(wordCells[wi].indexOf(i)>=0) o.push(wi); });
return o;
}
function curWord(){
var ws=wordsAt(sel);
if(!ws.length) return -1;
for(var q=0;q<ws.length;q++) if(cfg.words[ws[q]].d===dir) return ws[q];
return ws[0];
}
function clickCell(i){
if(done) return;
if(sel===i&&wordsAt(i).length>1) toggleDir();
else {
sel=i;
var ws=wordsAt(i);
var hasDir=ws.some(function(wi){ return cfg.words[wi].d===dir; });
if(ws.length&&!hasDir) dir=cfg.words[ws[0]].d;
}
render();
}
function toggleDir(){
if(wordsAt(sel).length>1){
dir=(dir==='H')?'V':'H';
render();
}
}
function clearMarks(){ cells.forEach(function(c){ c.classList.remove('err','miss','ok'); }); }
function type(c){
if(done||!white[sel]) return;
clearMarks();
values[sel]=c;
var wi=curWord();
if(wi>=0){
var wc=wordCells[wi],k=wc.indexOf(sel);
if(k>=0&&k<wc.length-1) sel=wc[k+1];
}
render();
if(keysWhite.every(function(i){ return values[i]===sol[i]; })){
done=true;
go.style.display='none';
say('Разгадан!','ok');
if(round>=2) gameTimeout(function(){ finishDay(day,door); },850);
else nextBtn(stage,function(){ round++; startRound(); });
}
}
function backspace(){
if(done) return;
clearMarks();
if(values[sel]){ delete values[sel]; render(); return; }
var wi=curWord();
if(wi>=0){
var wc=wordCells[wi],k=wc.indexOf(sel);
if(k>0){ sel=wc[k-1]; delete values[sel]; }
}
render();
}
function check(){
if(done) return;
clearMarks();
var bad=0;
keysWhite.forEach(function(i){
if(!values[i]) cells[i].classList.add('miss');
else if(values[i]===sol[i]) cells[i].classList.add('ok');
else { cells[i].classList.add('err'); bad++; }
});
if(bad) say('Ошибок: '+bad,'warn');
else say('Ошибок нет','ok');
gameTimeout(clearMarks,1500);
}
function render(){
var wi=curWord();
var wc=wi>=0?wordCells[wi]:[];
var filled=0;
cells.forEach(function(d,i){
if(!white[i]) return;
d.querySelector('.lt').textContent=values[i]||'';
if(values[i]) filled++;
d.style.background=wc.indexOf(i)>=0?'#1b2438':'#111827';
d.style.boxShadow=sel===i?'0 0 0 3px #fbbf24':'none';
d.style.color='#f8fafc';
});
s.set('f',filled+' / '+total);
cfg.words.forEach(function(wd,wi2){
var good=wordCells[wi2].every(function(i){ return values[i]===sol[i]; });
clueNodes[wi2].classList.toggle('ok',good);
clueNodes[wi2].classList.toggle('act',wi2===wi);
});
}
render(); say('');
}
startRound();
}
var CROSS_ROUNDS=[
{w:5,h:5,words:[
{w:'МОРОЗ',x:0,y:0,d:'H',clue:'Зимний волшебник'},
{w:'ОЛЕНЬ',x:1,y:0,d:'V',clue:'Рогатый помощник'},
{w:'СНЕГ',x:0,y:3,d:'H',clue:'Скрипит под ногами'}]},
{w:7,h:6,words:[
{w:'ПОДАРОК',x:0,y:0,d:'H',clue:'Под ёлкой в коробке'},
{w:'ОЛЕНИ',x:1,y:0,d:'V',clue:'Везут сани'},
{w:'РЕКА',x:4,y:0,d:'V',clue:'Зимой подо льдом'},
{w:'КОНЬКИ',x:6,y:0,d:'V',clue:'Режут лёд'},
{w:'САНИ',x:3,y:5,d:'H',clue:'Транспорт Деда'}]},
{w:8,h:5,words:[
{w:'СНЕГОВИК',x:0,y:0,d:'H',clue:'Морковный нос'},
{w:'СНЕГ',x:0,y:0,d:'V',clue:'Покрывало крыш'},
{w:'ЕЛЬ',x:2,y:0,d:'V',clue:'Новогоднее дерево'},
{w:'ОЛЕНЬ',x:4,y:0,d:'V',clue:'Запряжён в сани'},
{w:'ИНЕЙ',x:6,y:0,d:'V',clue:'Узор на стекле'},
{w:'ЛОСЬ',x:1,y:4,d:'H',clue:'Рогатый великан леса'}]}
];
