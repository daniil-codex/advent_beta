/* ═════════ 2. ХРАНИЛИЩЕ ═════════ */
function loadProgress(){
try{
var p=JSON.parse(localStorage.getItem('adventProgress'));
if(p&&p.year===adventYear&&Array.isArray(p.opened)&&Array.isArray(p.stars)) return p;
}catch(e){}
var o=[],s=[];
try{ var a=JSON.parse(localStorage.getItem('adventOpened')); if(Array.isArray(a)) o=a; }catch(e){}
try{ var b=JSON.parse(localStorage.getItem('adventEarnedStars')); if(Array.isArray(b)) s=b; }catch(e){}
return {year:adventYear,opened:o,stars:s};
}
function saveProgress(){
try{ localStorage.setItem('adventProgress',JSON.stringify({year:adventYear,opened:openedDays,stars:earnedStars})); }catch(e){}
}
(function(){ var p=loadProgress(); openedDays=p.opened; earnedStars=p.stars; })();
/* ═════════ 3. ОБОЛОЧКА ═════════ */
var grid=document.getElementById('grid');
var modalOverlay=document.getElementById('modalOverlay');
var modalTitle=document.getElementById('modalTitle');
var modalGoal=document.getElementById('modalGoal');
var gameArea=document.getElementById('gameArea');
var stage=document.getElementById('gameScale');
var closeModalBtn=document.getElementById('closeModal');
var rulesBtn=document.getElementById('rulesBtn');
var rulesPanel=document.getElementById('rulesPanel');
var rulesInner=document.getElementById('rulesInner');
var rulesBody=document.getElementById('rulesBody');
var rulesTitle=document.getElementById('rulesTitle');
var rulesBack=document.getElementById('rulesBack');
var progressFill=document.getElementById('progressFill');
var santaIcon=document.getElementById('santaIcon');
var progressText=document.getElementById('progressText');
var starFill=document.getElementById('starFill');
var starIcon=document.getElementById('starIcon');
var starText=document.getElementById('starText');
var refitRAF=0;
function fitStage(){
if(!modalOverlay.classList.contains('active')) return;
var ah=gameArea.clientHeight, aw=gameArea.clientWidth;
var h=stage.scrollHeight, w=stage.scrollWidth;
if(!h||!ah) return;
var k=Math.min(1,ah/h,aw/Math.max(1,w));
stage.style.transform=k<0.995?'scale('+k.toFixed(4)+')':'none';
}
function fitRules(){
if(!rulesPanel.classList.contains('on')) return;
var ah=rulesPanel.clientHeight-62, aw=rulesPanel.clientWidth-32;
var h=rulesInner.scrollHeight, w=rulesInner.scrollWidth;
if(!h||!ah) return;
var k=Math.min(1,ah/h,aw/Math.max(1,w));
rulesInner.style.transform=k<0.995?'scale('+k.toFixed(4)+')':'none';
}
function scheduleFit(){
if(refitRAF) return;
refitRAF=requestAnimationFrame(function(){ refitRAF=0; fitStage(); fitRules(); });
}
new MutationObserver(scheduleFit).observe(stage,{childList:true,subtree:true,characterData:true});
window.addEventListener('resize',scheduleFit);
window.addEventListener('orientationchange',function(){ setTimeout(scheduleFit,250); });
function showRules(){
var d=daysData[currentDay-1];
rulesTitle.textContent=d.name;
var html='';
for(var i=0;i<d.rules.length;i++){
html+='<div><i class="fa-solid fa-snowflake"></i>'+d.rules[i]+'</div>';
}
rulesBody.innerHTML=html;
rulesInner.style.transform='none';
rulesPanel.classList.add('on');
scheduleFit();
}
rulesBtn.addEventListener('click',function(){
if(rulesPanel.classList.contains('on')) rulesPanel.classList.remove('on');
else showRules();
});
rulesBack.addEventListener('click',function(){ rulesPanel.classList.remove('on'); scheduleFit(); });
function updateProgress(){
var po=openedDays.length/31*100, ps=earnedStars.length/31*100;
progressFill.style.width=po+'%';
santaIcon.style.left=clamp(po,2,98)+'%';
progressText.innerText=openedDays.length+' / 31';
starFill.style.width=ps+'%';
starIcon.style.left=clamp(ps,2,98)+'%';
starText.innerText=earnedStars.length+' / 31';
}
function updateTimer(){
var n=new Date(), box=document.getElementById('timer');
if(!box) return;
if(n.getMonth()===0&&n.getDate()===1){ box.innerHTML='<div style="font-size:1.2rem;white-space:nowrap;">С Новым Годом!</div>'; return; }
if(n.getMonth()===11&&n.getDate()===31&&n.getHours()===23&&n.getMinutes()>=59){ box.innerHTML='<div style="font-size:1.2rem;white-space:nowrap;">С Новым Годом!</div>'; return; }
var diff=new Date(n.getFullYear()+1,0,1)-n;
var d=Math.floor(diff/864e5),h=Math.floor(diff/36e5)%24,m=Math.floor(diff/6e4)%60,s=Math.floor(diff/1e3)%60;
function p(v){ return String(v).padStart(2,'0'); }
box.innerHTML='<div>'+p(d)+'<span>дней</span></div><div>'+p(h)+'<span>часов</span></div><div>'+p(m)+'<span>минут</span></div><div>'+p(s)+'<span>секунд</span></div>';
}
function canOpen(d){
if(overrideDay!==null) return overrideDay===32||d<=overrideDay;
var n=new Date(),m=n.getMonth();
if(m===11) return d<=n.getDate();
if(m===0) return true;
return false;
}
function doorLabel(i){
if(openedDays.indexOf(i)>=0){
var tail=earnedStars.indexOf(i)>=0?', звезда собрана':', без звезды';
return 'День '+i+', пройден'+tail;
}
if(!canOpen(i)) return 'День '+i+', закрыт';
return 'День '+i+', открыт';
}
function createGrid(){
grid.innerHTML='';
for(var i=1;i<=31;i++) (function(i){
var door=document.createElement('div'), cfg=layoutConfig[i-1];
door.className='door c-'+cfg.color;
if(cfg.size!==2) door.className+=' grid-item-'+cfg.size;
if(i===31) door.className+=' c-special';
door.setAttribute('role','button');
door.setAttribute('tabindex','0');
if(openedDays.indexOf(i)>=0){
door.innerText=i;
if(earnedStars.indexOf(i)>=0){
door.classList.add('opened','starred');
door.innerHTML+='<i class="fa-solid fa-star badge"></i>';
} else {
door.classList.add('opened','missed');
door.innerHTML+='<i class="fa-solid fa-check badge"></i>';
}
} else if(!canOpen(i)){
door.classList.add('locked');
door.innerHTML='<span>'+i+'</span><i class="fa-solid fa-lock lock-icon"></i>';
} else door.innerText=i;
door.setAttribute('aria-label',doorLabel(i));
door.addEventListener('click',function(){
if(door.classList.contains('locked')) openLockedModal(i,door);
else openDoor(i,door);
});
door.addEventListener('keydown',function(e){
if(e.key==='Enter'||e.key===' '){ e.preventDefault(); door.click(); }
});
grid.appendChild(door);
})(i);
}
function setHeader(day){
var d=daysData[day-1];
modalTitle.innerText='День '+day+' · '+d.name;
modalGoal.innerText=d.goal;
}
function openLockedModal(day,doorEl){
runCleanups();
gameArea.style.pointerEvents='';
lastDoor=doorEl||lastDoor;
currentDay=day;
rulesBtn.style.display='none';
rulesPanel.classList.remove('on');
modalTitle.innerText='День '+day;
modalGoal.innerText='Пока закрыто';
stage.innerHTML='';
if(overrideDay!==null){
stage.innerHTML='<p style="color:#cbd5e1;margin-bottom:10px;font-size:.95rem">Тестовый режим.</p>';
var b0=mk('button','btn','Понятно');
b0.onclick=closeModal;
stage.appendChild(b0);
modalOverlay.classList.add('active');
scheduleFit(); closeModalBtn.focus();
return;
}
var target=new Date(new Date().getFullYear(),11,day);
stage.innerHTML='<h2 style="color:#fbbf24;font-size:1.4rem;margin:12px 0;line-height:1.4" id="lockCountdown">—</h2>';
var b=mk('button','btn','Хорошо');
b.onclick=closeModal;
stage.appendChild(b);
var cd=document.getElementById('lockCountdown');
function tick(){
if(!alive(cd)) return;
var diff=target-new Date();
if(diff<=0){ cd.innerHTML='День открыт!<br>Обнови страницу.'; return; }
var d=Math.floor(diff/864e5),h=Math.floor(diff/36e5)%24,m=Math.floor(diff/6e4)%60,s=Math.floor(diff/1e3)%60;
function p(v){ return String(v).padStart(2,'0'); }
cd.innerHTML=d+' д '+p(h)+' ч '+p(m)+' м '+p(s)+' с';
}
tick(); gameInterval(tick,1000);
modalOverlay.classList.add('active');
scheduleFit(); closeModalBtn.focus();
}
function finishDay(day,doorEl){
runCleanups();
gameArea.style.pointerEvents='none';
var bs=stage.querySelectorAll('button');
for(var i=0;i<bs.length;i++) bs[i].disabled=true;
if(isReplay){
isReplay=false;
stage.innerHTML='<h2 style="color:#10b981;margin-bottom:12px;font-size:1.25rem">Пройдено!</h2>';
var b1=mk('button','btn green','Отлично');
b1.style.pointerEvents='auto';
b1.onclick=closeModal;
stage.appendChild(b1);
gameArea.style.pointerEvents='';
scheduleFit();
return;
}
if(!doorEl||!alive(doorEl)){ gameArea.style.pointerEvents=''; return; }
var t=new Date();
var isToday;
if(overrideDay!==null) isToday=(overrideDay===32||day===overrideDay);
else isToday=(t.getMonth()===11&&t.getDate()===day);
if(openedDays.indexOf(day)<0){ openedDays.push(day); saveProgress(); }
var msg;
if(isToday&&earnedStars.indexOf(day)<0){
earnedStars.push(day); saveProgress();
msg='<p style="color:#fbbf24;font-weight:bold;margin:10px 0;font-size:1.1rem;"><i class="fa-solid fa-star"></i> Звезда получена!</p>';
} else if(!isToday&&earnedStars.indexOf(day)<0){
msg='<p style="color:#ef4444;font-weight:bold;margin:10px 0;font-size:1rem;">Звезда даётся только в свой день.</p>';
} else {
msg='<p style="color:#fbbf24;font-weight:bold;margin:10px 0;font-size:1.1rem;"><i class="fa-solid fa-star"></i> Звезда уже собрана.</p>';
}
var res=mk('div');
res.style.pointerEvents='auto';
res.innerHTML=msg;
var b=mk('button','btn green','Закрыть');
b.onclick=closeModal;
res.appendChild(b);
stage.appendChild(res);
updateProgress();
doorEl.classList.remove('locked','opened','starred','missed');
doorEl.classList.add('opened');
doorEl.classList.add(earnedStars.indexOf(day)>=0?'starred':'missed');
if(day===31) doorEl.classList.add('c-special');
doorEl.innerHTML=day;
if(earnedStars.indexOf(day)>=0) doorEl.innerHTML+='<i class="fa-solid fa-star badge"></i>';
else doorEl.innerHTML+='<i class="fa-solid fa-check badge"></i>';
doorEl.setAttribute('aria-label',doorLabel(day));
scheduleFit();
}
function startReplay(day){ isReplay=true; stage.innerHTML=''; launchGame(day,null); }
function openDoor(day,doorEl){
runCleanups();
gameArea.style.pointerEvents='';
lastDoor=doorEl||lastDoor;
currentDay=day;
rulesPanel.classList.remove('on');
setHeader(day);
stage.innerHTML='';
if(openedDays.indexOf(day)>=0){
rulesBtn.style.display='none';
stage.innerHTML='<p style="color:#fbbf24;font-weight:bold;margin-bottom:8px;font-size:1rem">День уже пройден.</p>';
var r=mk('button','btn','Пройти ещё раз');
r.style.background='#3b82f6';
r.onclick=function(){ startReplay(day); };
var c=mk('button','btn ghost','Закрыть');
c.onclick=closeModal;
stage.appendChild(r); stage.appendChild(c);
modalOverlay.classList.add('active');
scheduleFit(); closeModalBtn.focus();
return;
}
launchGame(day,doorEl);
modalOverlay.classList.add('active');
scheduleFit(); closeModalBtn.focus();
}
function launchGame(day,doorEl){
runCleanups();
gameArea.style.pointerEvents='';
currentDay=day;
rulesPanel.classList.remove('on');
rulesBtn.style.display='flex';
setHeader(day);
stage.innerHTML='';
var fn=RUNNERS[daysData[day-1].type];
if(typeof fn!=='function'){ stage.innerHTML='<p class="g-msg bad">Игра недоступна.</p>'; return; }
try{ fn(day,doorEl); }
catch(e){ stage.innerHTML='<p class="g-msg bad">Не удалось запустить игру.</p>'; }
scheduleFit();
}
function closeModal(){
runCleanups();
modalOverlay.classList.remove('active');
rulesPanel.classList.remove('on');
stage.innerHTML='';
stage.style.transform='none';
gameArea.style.pointerEvents='';
isReplay=false;
if(lastDoor&&document.body.contains(lastDoor)) lastDoor.focus();
}
closeModalBtn.addEventListener('click',closeModal);
modalOverlay.addEventListener('click',function(e){ if(e.target===modalOverlay) closeModal(); });
document.addEventListener('keydown',function(e){
if(e.key!=='Escape') return;
if(rulesPanel.classList.contains('on')){ rulesPanel.classList.remove('on'); return; }
if(modalOverlay.classList.contains('active')) closeModal();
});
