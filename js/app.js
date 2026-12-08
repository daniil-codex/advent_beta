/* ═════════ 7. СНЕГ И ЗАПУСК ═════════ */
var reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function createSnow(){
if(reduceMotion) return;
var sc=document.getElementById('snowContainer');
if(!sc) return;
var s=document.createElement('div');
s.className='snowflake';
s.innerHTML='<i class="fa-solid fa-snowflake"></i>';
s.style.left=(Math.random()*100)+'vw';
s.style.animationDuration=(Math.random()*3+2)+'s';
s.style.opacity=(Math.random()*.5+.3).toFixed(2);
s.style.fontSize=(Math.random()*10+10)+'px';
sc.appendChild(s);
setTimeout(function(){ if(s.parentNode) s.remove(); },5000);
}
setInterval(createSnow,200);
setInterval(updateTimer,1000);
updateTimer();
updateProgress();
createGrid();
