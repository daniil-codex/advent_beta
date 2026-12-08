function gMail(day,door){
var rounds=[
{letter:'У меня морковный нос, тело из снега, а вместо волос — шапка.',answer:'Снеговик',options:['Снеговик','Олень','Эльф','Санта'],hint:'Ищи персонажа, которого лепят из снега.'},
{letter:'Я живу в мастерской и помогаю делать игрушки к празднику.',answer:'Эльф',options:['Олень','Эльф','Снеговик','Санта'],hint:'Это маленький помощник Санты.'},
{letter:'Я живу на Северном полюсе и развожу подарки детям в новогоднюю ночь.',answer:'Санта',options:['Санта','Эльф','Снеговик','Северный ветер'],hint:'Главный адресат праздничной почты.'},
{letter:'Я тяну сани, у меня есть рога, а мой нос может быть красным.',answer:'Олень',options:['Снеговик','Олень','Эльф','Санта'],hint:'Ищи животное из упряжки.'},
{letter:'Я круглый, холодный, сделан из снега и часто лежу во дворе после снегопада.',answer:'Снежок',options:['Санта','Эльф','Олень','Снежок'],hint:'Это небольшой ком снега.'}
];
rounds=shuffle(rounds);
var index=0,errors=0,locked=false;
var s=null;
var topHint=null;
function show(){
clearRound();
locked=false;
if(!s){
s=hud([['r','письма','1 / 5','info'],['e','ошибки','0 / 2','warn']]);
}
s.set('r',(index+1)+' / '+rounds.length);
s.set('e',errors+' / 2');
s.tone('e','warn');
if(!topHint){
topHint=mk('div','','Прочитай письмо и выбери адресата.');
topHint.style.marginTop='0';
topHint.style.marginBottom='8px';
topHint.style.fontSize='0.9rem';
topHint.style.color='#94a3b8';
topHint.style.textAlign='center';
stage.appendChild(topHint);
}
var oldMsgs=stage.querySelectorAll('.g-msg');
for(var i=0;i<oldMsgs.length;i++) oldMsgs[i].remove();
var oldBtns=stage.querySelectorAll('.btn.green');
for(var j=0;j<oldBtns.length;j++) oldBtns[j].remove();
var b=board();
var letterBox=mk('div','mail-letter',rounds[index].letter);
b.appendChild(letterBox);
var choices=mk('div','g-row mail-options');
shuffle(rounds[index].options).forEach(function(option){
var c=chip(option);
c.classList.add('mail-choice');
c.onclick=function(){
if(locked)return;
locked=true;
if(option===rounds[index].answer){
c.classList.add('ok');
var oldErr=stage.querySelector('.g-msg.warn');
if(oldErr) oldErr.remove();
if(index===rounds.length-1){
gameTimeout(function(){
finishDay(day,door);
},650);
}else{
var msg=mk('div','g-msg ok','Письмо доставлено!');
msg.style.marginTop='10px';
stage.appendChild(msg);
nextBtn(stage,function(){
index++;
show();
});
}
}else{
c.classList.add('bad');
errors++;
s.set('e',errors+' / 2');
var oldErr=stage.querySelector('.g-msg.warn');
if(oldErr) oldErr.remove();
var err=mk('div','g-msg warn',rounds[index].hint);
err.style.marginTop='10px';
stage.appendChild(err);
if(errors>=2){
gameTimeout(function(){
stage.innerHTML='<h3>Почта перепутана!</h3>';
retryBtn(day,door);
},650);
}else{
gameTimeout(function(){
locked=false;
c.classList.remove('bad');
},850);
}
}
};
choices.appendChild(c);
});
b.appendChild(choices);
scheduleFit();
}
show();
}