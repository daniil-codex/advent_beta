/* ═════════ 6. РЕЕСТР ═════════ */
var RUNNERS={};
function reg(type,fnName){
var f=window[fnName];
if(typeof f==='function') RUNNERS[type]=f;
}
reg('slide','gSlide');     reg('sudoku','gSudoku');   reg('match','gMatch');
reg('picture','gPicture'); reg('safe','gSafe');       reg('lights','gLights');
reg('sokoban','gSokoban'); reg('ice','gIce');         reg('pour','gPour');
reg('fake','gFake');       reg('nono','gNono');       reg('memory','gMemory');
reg('mines','gMines');     reg('bells','gBells');     reg('merge','gMerge');
reg('word','gWord');       reg('balls','gBalls');     reg('words','gWords');
reg('paint','gPaint');     reg('route','gRoute');     reg('cross','gCross');
reg('window','gWindow');   reg('garland','gGarland'); reg('rush','gRush');
reg('cipher','gCipher');   reg('hanoi','gHanoi');     reg('magic','gMagic');
reg('flow','gFlow');       reg('safe2','gSafe2');     reg('tetris','gTetris');
reg('final','gFinal'); reg('mail','gMail'); reg('icebridges','gIceBridges'); reg('factory','gFactory');
